import { ABILITIES, AUTOSAVE_MS, BLOCKS_COUNT, PRESTIGE_DIVISOR } from './config/balance';
import { formatBuildingProgress } from './config/buildings';
import {
  BRANCH_NAMES,
  BRANCH_ORDER,
  TECH_TREE,
  getBranchPrestigeGate,
  getTechName,
} from './config/techTree';
import { AdsService } from './systems/AdsService';
import { BoostManager } from './systems/BoostManager';
import { BuildingManager } from './systems/BuildingManager';
import { DamageManager } from './systems/DamageManager';
import { EconomyManager } from './systems/EconomyManager';
import { Feedback } from './systems/Feedback';
import { formatNumber, formatTechPointsLabel } from './systems/format';
import { IdleManager } from './systems/IdleManager';
import { calculateOffline } from './systems/OfflineCalculator';
import { PrestigeManager } from './systems/PrestigeManager';
import { SaveManager } from './systems/SaveManager';
import { SettingsManager } from './systems/SettingsManager';
import { UpgradeManager } from './systems/UpgradeManager';
import type { AbilityId, BoostId, Building, UpgradeId } from './types';
import { getBuildingMarkup } from './view/buildingsSvg';
import { getTechIcon, getUpgradeIcon, withMoneyIcon, withTechIcon } from './view/icons';
import type { GameDom } from './view/shell';
import { Vfx } from './view/Vfx';

interface AbilityState {
  baseCd: number;
  remaining: number;
  activeUntil: number;
}

export class Game {
  private economy = new EconomyManager();
  private prestige = new PrestigeManager();
  private damageManager = new DamageManager(this.prestige);
  private upgradeManager = new UpgradeManager(this.economy, this.damageManager);
  private buildingManager: BuildingManager;
  private idleManager: IdleManager;
  private saveManager = new SaveManager();
  private settings = new SettingsManager();
  private ads = new AdsService();
  private boosts = new BoostManager();
  private feedback: Feedback;
  private vfx: Vfx;

  private supportDroneUntil = 0;
  private lastAutoClick = 0;
  private lastAutoAbility = 0;
  private lastSmartUpgrade = 0;
  private lastOrbitalStrike = 0;
  private lastSaveTime = 0;
  private totalOfflineReward = 0;
  private lastDecile = 10;
  private lastBuildingIndex = -1;
  private lastDroneStatsText = '';
  private lastDisplayedMoney = 0;
  private rafId = 0;
  private disposed = false;
  private cleanups: Array<() => void> = [];

  private abilities: Record<AbilityId, AbilityState> = {
    rocket: { baseCd: ABILITIES.rocket.baseCd, remaining: 0, activeUntil: 0 },
    quake: { baseCd: ABILITIES.quake.baseCd, remaining: 0, activeUntil: 0 },
    laser: { baseCd: ABILITIES.laser.baseCd, remaining: 0, activeUntil: 0 },
  };

  constructor(private dom: GameDom) {
    this.settings.load();
    this.feedback = new Feedback(this.settings);
    this.vfx = new Vfx(dom);
    this.buildingManager = new BuildingManager(
      (b, m) => this.onBuildingDestroyed(b, m),
      (_t, m) => this.onThresholdCrossed(m),
      (b) => this.onBuildingAdvance(b),
    );
    this.idleManager = new IdleManager(
      this.damageManager,
      this.buildingManager,
      () => this.getDroneDamageForTick(),
    );

    this.bindInput();
    this.bindSettingsUi();
    this.bindAdsUi();
    this.syncSettingsUi();
    this.load();
    this.syncBoostSnapshot();
    this.renderUpgrades();
    this.renderTechTree();
    this.updateTopBar();
    this.updateBuildingUI();
    this.updatePrestigeUI();
    this.updateAbilitiesUI();
    this.updateBoostButtons();
    this.lastSaveTime = Date.now();
    this.rafId = requestAnimationFrame((t) => this.gameLoop(t));
  }

  private syncBoostSnapshot(): void {
    this.damageManager.setBoostSnapshot({
      clickDamageMult: this.boosts.clickDamageMultiplier(),
      dronePowerMult: this.boosts.dronePowerMultiplier(),
      bonusDrones: this.boosts.bonusDrones(),
    });
  }

  private abilityPowerMult(): number {
    return (
      this.upgradeManager.getAbilityPowerMultiplier() * (1 + this.prestige.abilityPowerBonus)
    );
  }

  private abilityCdMult(): number {
    return Math.max(
      0.6,
      this.upgradeManager.getAbilityCooldownMultiplier() * (1 - this.prestige.abilityCooldownBonus),
    );
  }

  private scrapMult(): number {
    return this.upgradeManager.getScrapBonusMultiplier();
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    for (const fn of this.cleanups) fn();
    this.cleanups = [];
    this.save();
  }

  private on(el: EventTarget, type: string, handler: EventListener): void {
    el.addEventListener(type, handler);
    this.cleanups.push(() => el.removeEventListener(type, handler));
  }

  private getDroneDamageForTick(): number {
    let dmg = this.damageManager.droneDamagePerSecond;
    if (this.prestige.has('combat_algorithms') && Math.random() < 0.05) dmg *= 5;
    const now = performance.now() / 1000;
    if (this.supportDroneUntil > now) dmg += this.damageManager.droneDamagePerSecond * 0.5;
    return dmg;
  }

  private onBuildingAdvance(building: Building): void {
    if (this.prestige.has('demolition_contracts')) {
      this.economy.add(building.reward * 0.1 * this.scrapMult());
    }
  }

  private onBuildingDestroyed(building: Building, phaseMult: number): void {
    let reward = building.reward * phaseMult * (1 + this.prestige.incomeBonus) * this.scrapMult();
    if (this.prestige.has('golden_debris') && Math.random() < 0.05) reward *= 3;
    this.economy.add(reward);
    this.updateTopBar(true);
    this.vfx.triggerShake(false);
    this.vfx.destroyFlash();
    void this.ads.showInterstitial('building_destroyed');
  }

  private onThresholdCrossed(phaseMult: number): void {
    const b = this.buildingManager.currentBuilding;
    const bonusTypes = ['money', 'damage', 'ability'] as const;
    const type = bonusTypes[Math.floor(Math.random() * bonusTypes.length)];
    if (type === 'money') {
      const drop =
        Math.floor(b.reward * 0.05 * phaseMult) *
        (1 + this.prestige.incomeBonus) *
        this.scrapMult();
      this.economy.add(drop);
      this.dom.moneyDisplay.classList.add('money-up');
      setTimeout(() => this.dom.moneyDisplay.classList.remove('money-up'), 400);
    } else if (type === 'damage') {
      this.damageManager.abilityMultiplier = ABILITIES.quake.multiplier;
      this.abilities.quake.activeUntil = performance.now() / 1000 + 10;
    } else {
      const keys: AbilityId[] = ['rocket', 'quake', 'laser'];
      const key = keys[Math.floor(Math.random() * keys.length)];
      this.abilities[key].remaining = 0;
    }
    this.updateTopBar();
    this.updateAbilitiesUI();
  }

  private updateBuildingVisual(): void {
    const index = this.buildingManager.currentIndex;
    if (index !== this.lastBuildingIndex) {
      this.lastBuildingIndex = index;
      this.dom.buildingVisual.innerHTML = getBuildingMarkup(index);
      this.lastDecile = 10;
    }

    const fraction = this.buildingManager.getHpFraction();
    const destroyedBlocks = Math.round((1 - fraction) * BLOCKS_COUNT);
    const decile = Math.min(10, Math.floor(fraction * 10));
    if (decile < this.lastDecile) {
      for (let d = this.lastDecile - 1; d >= decile; d--) {
        this.buildingManager.markDecileDamaged(destroyedBlocks);
        this.vfx.spawnDebris(3);
      }
      this.lastDecile = decile;
    }
    if (this.buildingManager.currentHp >= this.buildingManager.currentBuilding.maxHp) {
      this.lastDecile = 10;
    }

    const state = this.buildingManager.getDamageState();
    this.dom.buildingArea.classList.remove('state-0', 'state-1', 'state-2', 'state-3', 'state-4');
    this.dom.buildingArea.classList.add('state-' + state);
  }

  private updateTopBar(isBigReward = false): void {
    const displayMoney = this.economy.money;
    this.dom.moneyValue.textContent = formatNumber(displayMoney);
    this.dom.sheetMoneyValue.textContent = formatNumber(displayMoney);
    this.dom.techValue.textContent = String(this.prestige.techPoints);
    this.dom.sheetTechValue.textContent = String(this.prestige.techPoints);
    this.dom.totalEarned.textContent = formatNumber(this.economy.totalEarned);

    if (displayMoney > this.lastDisplayedMoney) {
      this.dom.moneyDisplay.classList.add('money-up');
      if (isBigReward) this.dom.moneyDisplay.classList.add('gold-flash');
      setTimeout(() => {
        this.dom.moneyDisplay.classList.remove('money-up', 'gold-flash');
      }, isBigReward ? 600 : 400);
    }
    this.lastDisplayedMoney = displayMoney;

    this.dom.upgradesList.querySelectorAll<HTMLButtonElement>('.upgrade-btn').forEach((btn) => {
      const id = btn.dataset.id as UpgradeId | undefined;
      if (!id) return;
      const cfg = this.upgradeManager.getUpgradeConfig().find((c) => c.id === id);
      if (cfg) btn.disabled = !this.economy.canAfford(cfg.price);
    });

    this.updatePrestigeUI();
    this.updateDroneStatsUI();
  }

  private formatDroneStatsText(): string {
    const count = this.damageManager.droneCount;
    const power = this.damageManager.dronePower;
    const dps = this.damageManager.droneDamagePerSecond;
    return `${count} × сила ${formatNumber(power)} · ${formatNumber(dps)}/с`;
  }

  private updateDroneStatsUI(): void {
    const text = this.formatDroneStatsText();
    if (text === this.lastDroneStatsText) return;
    this.lastDroneStatsText = text;
    this.dom.droneStatsValue.textContent = text;
    const summaryValue = this.dom.upgradesDroneSummary.querySelector('.drone-summary__value');
    if (summaryValue) summaryValue.textContent = text;
  }

  private updateBuildingUI(): void {
    const b = this.buildingManager.currentBuilding;
    this.dom.buildingName.textContent = b.name;
    const progress = formatBuildingProgress(this.buildingManager.currentIndex);
    this.dom.buildingIndex.textContent = progress;
    this.dom.progressBuildingIndex.textContent = progress;
    this.dom.hpText.textContent = `${Math.floor(this.buildingManager.currentHp)} / ${b.maxHp}`;
    this.dom.hpBar.style.width = `${100 * this.buildingManager.getHpFraction()}%`;
    this.updateBuildingVisual();
    this.updateDroneStatsUI();
  }

  private updatePrestigeUI(): void {
    const can = this.prestige.canPrestige(
      this.buildingManager.currentIndex,
      this.economy.totalEarned,
    );
    this.dom.prestigeBtn.disabled = !can;
    const earned = Math.floor(this.economy.totalEarned);
    const points = this.prestige.calculateTech(earned);
    const pointsHtml = withTechIcon(
      points > 0 ? `+${formatTechPointsLabel(points)}` : formatTechPointsLabel(0),
    );
    this.dom.prestigeEarnedCounter.innerHTML =
      withMoneyIcon(formatNumber(earned)) +
      `<span class="prestige-points-preview">(${pointsHtml})</span>` +
      '<span class="amount-sep">/</span>' +
      withMoneyIcon(formatNumber(PRESTIGE_DIVISOR));
  }

  private renderTechTree(): void {
    this.dom.techTreeList.innerHTML = '';
    for (const branch of BRANCH_ORDER) {
      const nodes = TECH_TREE.filter((n) => n.branch === branch);
      const section = document.createElement('div');
      const gate = getBranchPrestigeGate(branch);
      const branchUnlocked = this.prestige.isBranchUnlocked(branch);
      section.className = 'tech-branch' + (branchUnlocked ? '' : ' tech-branch--locked');
      const gateNote =
        gate > 0 && !branchUnlocked
          ? `<p class="tech-branch-lock">Откроется после ${gate} перерождений (сейчас ${this.prestige.prestigeCount})</p>`
          : '';
      section.innerHTML = `<h3 class="tech-branch-title">${BRANCH_NAMES[branch]}</h3>${gateNote}`;
      const list = document.createElement('div');
      list.className = 'tech-branch-list';

      for (const node of nodes) {
        const bought = this.prestige.purchasedTech.includes(node.id);
        const canBuy = this.prestige.canBuyTech(node.id);
        const card = document.createElement('div');
        card.className =
          'tech-card tech-card--' + node.branch + (bought ? ' tech-card--bought' : '');

        let lockNote = '';
        if (!bought && !canBuy) {
          if (!branchUnlocked) {
            lockNote = `<div class="tech-req">Откроется после ${gate} перерождений</div>`;
          } else if (node.requires && !this.prestige.has(node.requires)) {
            lockNote = `<div class="tech-req">Требования: ${getTechName(node.requires)}</div>`;
          } else if (node.id === 'orbital_strike' && this.prestige.purchasedCount < 6) {
            lockNote = `<div class="tech-req">Требования: ещё ${6 - this.prestige.purchasedCount} купленных технологий</div>`;
          } else if (this.prestige.techPoints < node.cost) {
            lockNote = `<div class="tech-req">Требования: ${withTechIcon(String(node.cost))} (есть ${withTechIcon(String(this.prestige.techPoints))})</div>`;
          }
        }

        const techIcon = getTechIcon(node.id);
        card.innerHTML = `
          ${techIcon}
          <div class="shop-card__body">
            <div class="tech-card-header">
              <span class="tech-name">${node.name}</span>
              <span class="tech-status">${bought ? 'Куплено' : ''}</span>
            </div>
            <div class="tech-desc">${node.desc}</div>
            ${lockNote}
            <div class="tech-footer">
              <div class="tech-cost">${withTechIcon(String(node.cost))}</div>
              ${
                bought
                  ? '<span class="tech-bought-mark">✓</span>'
                  : `<button class="tech-btn" data-id="${node.id}" ${canBuy ? '' : 'disabled'} type="button">Купить</button>`
              }
            </div>
          </div>
        `;
        if (!bought) {
          const btn = card.querySelector('.tech-btn');
          btn?.addEventListener('click', () => {
            if (this.prestige.buyTech(node.id)) {
              this.renderTechTree();
              this.updateTopBar();
              this.updatePrestigeUI();
              this.save();
            }
          });
        }
        list.appendChild(card);
      }
      section.appendChild(list);
      this.dom.techTreeList.appendChild(section);
    }
  }

  private upgradeDescWithStats(cfg: { id: UpgradeId; desc: string }): string {
    const count = this.damageManager.droneCount;
    const power = this.damageManager.dronePower;
    const dps = formatNumber(this.damageManager.droneDamagePerSecond);
    if (cfg.id === 'drones') {
      return `${cfg.desc}. Сейчас: ${count} дронов · ${dps}/с`;
    }
    if (cfg.id === 'dronePower') {
      return `${cfg.desc}. Сейчас: сила ${formatNumber(power)} · ${dps}/с`;
    }
    return cfg.desc;
  }

  private renderUpgrades(): void {
    const configs = this.upgradeManager.getUpgradeConfig();
    this.dom.upgradesList.innerHTML = '';
    this.updateDroneStatsUI();
    for (const cfg of configs) {
      const card = document.createElement('div');
      card.className = 'upgrade-card';
      card.innerHTML = `
        ${getUpgradeIcon(cfg.id)}
        <div class="shop-card__body">
          <div class="upgrade-header">
            <div class="upgrade-name">${cfg.name}</div>
            <div class="upgrade-level">Ур. ${cfg.level}</div>
          </div>
          <div class="upgrade-desc">${this.upgradeDescWithStats(cfg)}</div>
          <div class="upgrade-footer">
            <div class="upgrade-price">${withMoneyIcon(formatNumber(cfg.price))}</div>
            <button class="upgrade-btn" data-id="${cfg.id}" type="button">Купить</button>
          </div>
        </div>
      `;
      const btn = card.querySelector<HTMLButtonElement>('.upgrade-btn');
      if (btn) {
        btn.disabled = !this.economy.canAfford(cfg.price);
        btn.addEventListener('click', () => {
          if (this.upgradeManager.tryBuy(cfg.id)) {
            card.classList.add('upgrade-glow');
            setTimeout(() => card.classList.remove('upgrade-glow'), 500);
            this.renderUpgrades();
            this.updateTopBar();
          }
        });
      }
      this.dom.upgradesList.appendChild(card);
    }
  }

  private updateAbilitiesUI(): void {
    const now = performance.now() / 1000;
    const items: Array<{ key: AbilityId; btn: HTMLButtonElement }> = [
      { key: 'rocket', btn: this.dom.rocketBtn },
      { key: 'quake', btn: this.dom.quakeBtn },
      { key: 'laser', btn: this.dom.laserBtn },
    ];
    for (const { key, btn } of items) {
      const data = this.abilities[key];
      const cdSpan = btn.querySelector('.cooldown');
      const remaining = Math.max(0, data.remaining - now);
      if (cdSpan) {
        if (remaining <= 0) {
          cdSpan.textContent = 'Готово';
          btn.disabled = false;
          btn.classList.add('ability-btn--ready');
        } else {
          cdSpan.textContent = `${Math.ceil(remaining)}с`;
          btn.disabled = true;
          btn.classList.remove('ability-btn--ready');
        }
      }
    }
  }

  private triggerAbility(name: AbilityId): void {
    const now = performance.now() / 1000;
    const data = this.abilities[name];
    if (data.remaining > now) return;

    const b = this.buildingManager.currentBuilding;
    const power = this.abilityPowerMult();
    this.vfx.triggerShake(false);

    if (name === 'rocket') {
      const dmg = b.maxHp * ABILITIES.rocket.hpPercent * power;
      this.buildingManager.damage(dmg);
      this.vfx.showFloatingText(dmg, false, null, null);
    } else if (name === 'quake') {
      this.damageManager.abilityMultiplier = ABILITIES.quake.multiplier * power;
      data.activeUntil = now + ABILITIES.quake.duration;
      if (this.prestige.has('shockwave')) {
        const wave = b.maxHp * 0.03 * power;
        this.buildingManager.damage(wave);
        this.vfx.showFloatingText(wave, false, null, null);
      }
    } else if (name === 'laser') {
      const dmg = b.maxHp * ABILITIES.laser.hpPercent * power;
      this.buildingManager.damage(dmg);
      this.vfx.showFloatingText(dmg, false, null, null);
    } else {
      const _exhaustive: never = name;
      void _exhaustive;
    }

    data.remaining = now + data.baseCd * this.abilityCdMult();
    this.feedback.ability();
    this.updateBuildingUI();
    this.updateAbilitiesUI();
  }

  private grantClickMoney(clientX: number | null, clientY: number | null): void {
    const money = this.upgradeManager.getClickMoney(this.boosts.clickMoneyMultiplier());
    if (money <= 0) return;
    this.economy.add(money);
    this.vfx.showFloatingMoney(money, clientX, clientY);
  }

  private doOneAutoClick(): void {
    const rect = this.dom.buildingArea.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    if (this.prestige.has('emergency_drone') && Math.random() < 0.05) {
      this.supportDroneUntil = performance.now() / 1000 + 20;
    }
    const { dmg, isCrit } = this.damageManager.rollClickDamage();
    this.buildingManager.damage(dmg);
    this.grantClickMoney(x, y);
    this.vfx.showFloatingText(dmg, isCrit, x, y);
    if (isCrit) this.vfx.triggerShake(true);
    this.updateTopBar();
  }

  private tryAutoAbility(): void {
    const now = performance.now() / 1000;
    for (const key of ['rocket', 'laser', 'quake'] as AbilityId[]) {
      if (this.abilities[key].remaining <= now) {
        this.triggerAbility(key);
        return;
      }
    }
  }

  private trySmartUpgrade(): void {
    const configs = this.upgradeManager
      .getUpgradeConfig()
      .filter((c) => this.economy.canAfford(c.price))
      .sort((a, b) => a.price - b.price);
    if (configs.length === 0) return;
    if (this.upgradeManager.tryBuy(configs[0].id)) {
      this.renderUpgrades();
      this.updateTopBar();
    }
  }

  private triggerOrbitalStrike(): void {
    if (this.prestige.purchasedCount < 6 || !this.prestige.has('orbital_strike')) return;
    const dmg = this.buildingManager.currentBuilding.maxHp * 0.05;
    this.buildingManager.damage(dmg);
    this.vfx.showOrbitalLaser();
    this.vfx.triggerShake(false);
    this.vfx.showFloatingText(dmg, true, null, null);
  }

  private bindInput(): void {
    this.on(this.dom.buildingArea, 'click', ((e: MouseEvent) => {
      if (this.prestige.has('emergency_drone') && Math.random() < 0.05) {
        this.supportDroneUntil = performance.now() / 1000 + 20;
      }
      const { dmg, isCrit } = this.damageManager.rollClickDamage();
      this.feedback.click();
      this.vfx.showHitFlash(e.clientX, e.clientY);
      this.buildingManager.damage(dmg);
      this.grantClickMoney(e.clientX, e.clientY);
      this.vfx.showFloatingText(dmg, isCrit, e.clientX, e.clientY);
      if (isCrit) this.vfx.triggerShake(true);
      this.updateBuildingUI();
      this.updateTopBar();
    }) as EventListener);

    this.on(this.dom.rocketBtn, 'click', () => this.triggerAbility('rocket'));
    this.on(this.dom.quakeBtn, 'click', () => this.triggerAbility('quake'));
    this.on(this.dom.laserBtn, 'click', () => this.triggerAbility('laser'));
    this.on(this.dom.prestigeBtn, 'click', () => this.openPrestigeAdModal());
    this.on(this.dom.offlineOkBtn, 'click', () => this.claimOffline());
  }

  private bindAdsUi(): void {
    this.on(this.dom.moneyAdBtn, 'click', () => {
      void this.claimMoneyAd();
    });
    this.on(this.dom.boostClickPowerBtn, 'click', () => {
      void this.activateBoostFromAd('boostClickPower');
    });
    this.on(this.dom.boostClickMoneyBtn, 'click', () => {
      void this.activateBoostFromAd('boostClickMoney');
    });
    this.on(this.dom.boostDronePowerBtn, 'click', () => {
      void this.activateBoostFromAd('boostDronePower');
    });
    this.on(this.dom.boostDroneArmyBtn, 'click', () => {
      void this.activateBoostFromAd('boostDroneArmy');
    });
    this.on(this.dom.prestigeAdYesBtn, 'click', () => {
      void this.confirmPrestigeWithAd(true);
    });
    this.on(this.dom.prestigeAdNoBtn, 'click', () => {
      void this.confirmPrestigeWithAd(false);
    });
  }

  private openPrestigeAdModal(): void {
    if (
      !this.prestige.canPrestige(this.buildingManager.currentIndex, this.economy.totalEarned)
    ) {
      return;
    }
    this.dom.prestigeAdModal.classList.remove('hidden');
  }

  private async confirmPrestigeWithAd(watch: boolean): Promise<void> {
    this.dom.prestigeAdModal.classList.add('hidden');
    if (watch) {
      await this.ads.showRewarded('prestige');
    }
    this.doPrestige();
  }

  private rewardedMoneyAmount(): number {
    const cheapest = this.upgradeManager.cheapestUpgradePrice();
    const click = this.upgradeManager.getClickMoney();
    const reward = this.buildingManager.currentBuilding.reward;
    return Math.max(50, Math.floor(Math.max(cheapest, click * 25, reward * 0.15)));
  }

  private async claimMoneyAd(): Promise<void> {
    if (!this.ads.canShowMoneyReward()) return;
    const ok = await this.ads.showRewarded('money');
    if (!ok) return;
    const amount = this.rewardedMoneyAmount();
    this.economy.add(amount);
    this.feedback.uiToggle();
    this.updateTopBar(true);
    this.updateBoostButtons();
  }

  private async activateBoostFromAd(id: BoostId): Promise<void> {
    const ok = await this.ads.showRewarded(id);
    if (!ok) return;
    this.boosts.activate(id);
    this.syncBoostSnapshot();
    this.feedback.uiToggle();
    this.updateBoostButtons();
    this.updateDroneStatsUI();
  }

  private formatBoostLabel(base: string, id: BoostId): string {
    const ms = this.boosts.remainingMs(id);
    if (ms <= 0) return base;
    const sec = Math.ceil(ms / 1000);
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${base} ${m}:${String(s).padStart(2, '0')}`;
  }

  private updateBoostButtons(): void {
    this.dom.boostClickPowerBtn.textContent = this.formatBoostLabel(
      '×10 клик',
      'boostClickPower',
    );
    this.dom.boostClickMoneyBtn.textContent = this.formatBoostLabel(
      '×10 $ клик',
      'boostClickMoney',
    );
    this.dom.boostDronePowerBtn.textContent = this.formatBoostLabel(
      '×10 дроны',
      'boostDronePower',
    );
    this.dom.boostDroneArmyBtn.textContent = this.formatBoostLabel(
      '+100 дронов',
      'boostDroneArmy',
    );

    const moneyCd = this.ads.moneyRewardRemainingMs();
    this.dom.moneyAdBtn.disabled = moneyCd > 0;
    this.dom.moneyAdBtn.textContent = moneyCd > 0 ? `${Math.ceil(moneyCd / 1000)}с` : '▶+';
  }

  private syncSettingsUi(): void {
    this.applyToggleButton(this.dom.toggleSound, this.settings.sound);
    this.applyToggleButton(this.dom.toggleVibration, this.settings.vibration);
  }

  private applyToggleButton(btn: HTMLButtonElement, enabled: boolean): void {
    btn.textContent = enabled ? 'Вкл' : 'Выкл';
    btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    btn.classList.toggle('settings-toggle--on', enabled);
    btn.classList.toggle('settings-toggle--off', !enabled);
  }

  private bindSettingsUi(): void {
    this.on(this.dom.toggleSound, 'click', () => {
      this.settings.setSound(!this.settings.sound);
      this.syncSettingsUi();
      this.feedback.uiToggle();
    });
    this.on(this.dom.toggleVibration, 'click', () => {
      this.settings.setVibration(!this.settings.vibration);
      this.syncSettingsUi();
      this.feedback.uiToggle();
    });
    this.on(this.dom.wipeProgressBtn, 'click', () => this.wipeProgress());
  }

  private wipeProgress(): void {
    const ok = window.confirm(
      'Удалить весь прогресс? Деньги, здания, апгрейды и технологии будут сброшены. Это нельзя отменить.',
    );
    if (!ok) return;
    this.feedback.danger();
    this.saveManager.clear();
    window.location.reload();
  }

  private doPrestige(): void {
    if (
      !this.prestige.canPrestige(this.buildingManager.currentIndex, this.economy.totalEarned)
    ) {
      return;
    }

    const earnedThisRun = this.economy.totalEarned;
    this.economy.resetRun();
    this.buildingManager.resetToStart();
    this.upgradeManager.reset();
    this.boosts.clear();
    this.syncBoostSnapshot();
    this.damageManager.resetRunStats(this.upgradeManager.upgrades);
    this.prestige.applyPrestige(earnedThisRun);
    this.vfx.prestigeFlash();

    this.renderUpgrades();
    this.renderTechTree();
    this.updateBuildingUI();
    this.updateTopBar();
    this.updatePrestigeUI();
    this.updateBoostButtons();
    this.save();
  }

  private claimOffline(): void {
    if (this.totalOfflineReward > 0) {
      this.economy.add(this.totalOfflineReward);
      this.totalOfflineReward = 0;
      this.updateTopBar();
    }
    this.dom.offlineModal.classList.add('hidden');
  }

  private save(): void {
    this.saveManager.save({
      money: this.economy.money,
      totalEarned: this.economy.totalEarned,
      currentBuildingIndex: this.buildingManager.currentIndex,
      currentHp: this.buildingManager.currentHp,
      techPoints: this.prestige.techPoints,
      prestigeCount: this.prestige.prestigeCount,
      purchasedTech: this.prestige.purchasedTech,
      upgrades: this.upgradeManager.upgrades,
      boosts: this.boosts.toSave(),
    });
    this.lastSaveTime = Date.now();
  }

  private load(): void {
    const state = this.saveManager.load();
    if (!state) return;

    this.economy.money = state.money;
    this.economy.totalEarned = state.totalEarned;
    this.prestige.techPoints = state.techPoints;
    this.prestige.prestigeCount = state.prestigeCount;
    this.prestige.purchasedTech = state.purchasedTech;

    this.upgradeManager.upgrades = { ...state.upgrades };
    this.boosts.fromSave(state.boosts);
    this.syncBoostSnapshot();
    this.damageManager.resetRunStats(this.upgradeManager.upgrades);

    const hp = state.currentHp || this.buildingManager.currentBuilding.maxHp;
    this.buildingManager.setState(state.currentBuildingIndex, hp);
    this.lastDecile = Math.min(10, Math.floor(this.buildingManager.getHpFraction() * 10));

    const offline = calculateOffline({
      prestige: this.prestige,
      buildingManager: this.buildingManager,
      droneDamagePerSecond: this.damageManager.droneDamagePerSecond,
      lastSeen: state.lastSeen,
    });

    if (offline && offline.reward > 0) {
      this.buildingManager.damage(offline.damage);
      this.totalOfflineReward = offline.reward;
      this.dom.offlineDamage.textContent = formatNumber(offline.damage);
      this.dom.offlinePercent.textContent = String(Math.round(offline.fraction * 100));
      this.dom.offlineReward.textContent = formatNumber(offline.reward);
      if (this.prestige.has('auto_claim')) {
        this.claimOffline();
      } else {
        this.dom.offlineModal.classList.remove('hidden');
      }
    }
  }

  private gameLoop = (_time: number): void => {
    if (this.disposed) return;
    const now = performance.now() / 1000;

    this.syncBoostSnapshot();
    this.idleManager.tick();

    if (this.abilities.quake.activeUntil && this.abilities.quake.activeUntil < now) {
      this.damageManager.abilityMultiplier = 1;
      this.abilities.quake.activeUntil = 0;
    }

    if (this.prestige.has('auto_clicker') && now - this.lastAutoClick >= 0.2) {
      this.lastAutoClick = now;
      this.doOneAutoClick();
    }
    if (this.prestige.has('auto_abilities') && now - this.lastAutoAbility >= 0.5) {
      this.lastAutoAbility = now;
      this.tryAutoAbility();
    }
    const smartInterval = this.prestige.smartUpgradeIntervalSec;
    if (this.prestige.has('smart_upgrade') && now - this.lastSmartUpgrade >= smartInterval) {
      this.lastSmartUpgrade = now;
      this.trySmartUpgrade();
    }
    const orbitalInterval = this.prestige.orbitalIntervalSec;
    if (
      this.prestige.has('orbital_strike') &&
      this.prestige.purchasedCount >= 6 &&
      now - this.lastOrbitalStrike >= orbitalInterval
    ) {
      this.lastOrbitalStrike = now;
      this.triggerOrbitalStrike();
    }

    this.updateBuildingUI();
    this.updateAbilitiesUI();
    this.updateBoostButtons();

    if (!this.lastSaveTime || Date.now() - this.lastSaveTime > AUTOSAVE_MS) this.save();

    this.rafId = requestAnimationFrame(this.gameLoop);
  };
}
