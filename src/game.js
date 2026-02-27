// Масштаб HP между зданиями ×3–×3.5 (плавная прогрессия)
const HP_SCALE = 3.2;
const REWARD_RATIO = 0.5; // награда = maxHp * ratio

export const BUILDINGS = (() => {
  let maxHp = 1000;
  const list = [];
  const names = ['Сарай', 'Дом', 'Башня', 'Небоскрёб', 'Дворец'];
  for (let i = 0; i < 5; i++) {
    list.push({
      id: names[i].toLowerCase().replace('ё', 'e'),
      name: names[i],
      maxHp: Math.round(maxHp),
      reward: Math.round(maxHp * REWARD_RATIO),
    });
    maxHp *= HP_SCALE;
  }
  return list;
})();

const SAVE_KEY = 'demolition-clicker-save-v4';
const OFFLINE_LIMIT_HOURS = 3;
const BLOCKS_COUNT = 20;

// PrestigePoints = sqrt(totalMoneyEarned / 1_000_000). Для первого престижа за 10–15 мин используем 500k.
const PRESTIGE_DIVISOR = 500_000;

// Фазы награды по оставшемуся HP (80–100% x1.0 … 0–20% x1.5)
const REWARD_PHASES = [
  { min: 0.8, max: 1, mult: 1.0 },
  { min: 0.6, max: 0.8, mult: 1.1 },
  { min: 0.4, max: 0.6, mult: 1.2 },
  { min: 0.2, max: 0.4, mult: 1.3 },
  { min: 0, max: 0.2, mult: 1.5 },
];

function getRewardPhaseMultiplier(hpFraction) {
  for (const p of REWARD_PHASES) {
    if (hpFraction >= p.min && hpFraction < p.max) return p.mult;
  }
  return REWARD_PHASES[REWARD_PHASES.length - 1].mult;
}

function formatNumber(value) {
  if (value >= 1_000_000_000) return (value / 1_000_000_000).toFixed(1) + 'B';
  if (value >= 1_000_000) return (value / 1_000_000).toFixed(1) + 'M';
  if (value >= 1_000) return (value / 1_000).toFixed(1) + 'K';
  return Math.floor(value).toString();
}

class EconomyManager {
  constructor() {
    this.money = 0;
    this.totalEarned = 0;
  }

  canAfford(cost) {
    return this.money >= cost;
  }

  add(amount) {
    this.money += amount;
    this.totalEarned += amount;
  }

  spend(amount) {
    if (!this.canAfford(amount)) return false;
    this.money -= amount;
    return true;
  }
}

// Prestige upgrade tree: Active, Drone, Economy, QoL, Ultimate
const TECH_TREE = [
  { id: 'reinforced_tools', name: 'Reinforced Tools', desc: '+20% click damage', cost: 1, branch: 'active' },
  { id: 'destructive_strike', name: 'Destructive Strike', desc: '5% chance for 8x click damage', cost: 3, branch: 'active' },
  { id: 'emergency_drone', name: 'Emergency Drone', desc: '5% chance: support drone 20s (50% DPS)', cost: 6, branch: 'active' },
  { id: 'improved_drones', name: 'Improved Drones', desc: '+25% drone damage', cost: 1, branch: 'drone' },
  { id: 'combat_algorithms', name: 'Combat Algorithms', desc: 'Drones 5% chance for 5x damage', cost: 4, branch: 'drone' },
  { id: 'offline_core', name: 'Offline Core', desc: 'Offline progress at 70% efficiency', cost: 7, branch: 'drone' },
  { id: 'scrap_recycling', name: 'Scrap Recycling', desc: '+20% money from destruction', cost: 2, branch: 'economy' },
  { id: 'demolition_contracts', name: 'Demolition Contracts', desc: 'New building: +10% of its value', cost: 5, branch: 'economy' },
  { id: 'golden_debris', name: 'Golden Debris', desc: '5% chance 3x money from destruction', cost: 8, branch: 'economy' },
  { id: 'auto_clicker', name: 'Auto-Clicker', desc: '5 automatic clicks per second', cost: 3, branch: 'qol' },
  { id: 'auto_abilities', name: 'Auto-Abilities', desc: 'Abilities trigger when off cooldown', cost: 6, branch: 'qol' },
  { id: 'smart_upgrade', name: 'Smart Upgrade System', desc: 'Buys cheapest upgrade every 3s', cost: 9, branch: 'qol' },
  { id: 'orbital_strike', name: 'Orbital Strike', desc: 'Every 30s: 5% building HP (need 6+ upgrades)', cost: 12, branch: 'ultimate' },
];

class PrestigeManager {
  constructor() {
    this.techPoints = 0;
    this.purchasedTech = [];
  }

  canPrestige(currentBuildingIndex) {
    return currentBuildingIndex >= 4;
  }

  calculateTech(totalEarned) {
    return Math.floor(Math.sqrt(totalEarned / PRESTIGE_DIVISOR));
  }

  applyPrestige(totalEarned) {
    const gained = this.calculateTech(totalEarned);
    if (gained <= 0) return 0;
    this.techPoints += gained;
    return gained;
  }

  canBuyTech(id) {
    const node = TECH_TREE.find((n) => n.id === id);
    if (!node || this.purchasedTech.includes(id) || this.techPoints < node.cost) return false;
    if (id === 'orbital_strike' && this.purchasedTech.length < 6) return false;
    return true;
  }

  buyTech(id) {
    if (!this.canBuyTech(id)) return false;
    const node = TECH_TREE.find((n) => n.id === id);
    this.techPoints -= node.cost;
    this.purchasedTech.push(id);
    return true;
  }

  has(id) {
    return this.purchasedTech.includes(id);
  }

  get damageBonus() {
    return this.has('reinforced_tools') ? 0.2 : 0;
  }

  get incomeBonus() {
    return this.has('scrap_recycling') ? 0.2 : 0;
  }

  get critBonus() {
    return 0;
  }

  get critMultiplierBonus() {
    return 0;
  }

  get abilityCdMultiplier() {
    return 1;
  }

  get startingDrones() {
    return 0;
  }

  get extraDronePower() {
    return 0;
  }

  get droneDamageBonus() {
    return this.has('improved_drones') ? 0.25 : 0;
  }

  get offlineEfficiency() {
    return this.has('offline_core') ? 0.7 : 0;
  }

  get purchasedCount() {
    return this.purchasedTech.length;
  }
}

const THRESHOLDS = [0.75, 0.5, 0.25];

class BuildingManager {
  constructor(onBuildingDestroyed, onThresholdCrossed, onAdvance) {
    this.onBuildingDestroyed = onBuildingDestroyed;
    this.onThresholdCrossed = onThresholdCrossed;
    this.onAdvance = onAdvance;
    this.currentIndex = 0;
    this.currentHp = BUILDINGS[0].maxHp;
    this.crossedThresholds = new Set();
    this.damagedBlockIndices = new Set();
  }

  get currentBuilding() {
    return BUILDINGS[this.currentIndex];
  }

  setState(index, hp) {
    this.currentIndex = Math.min(index, BUILDINGS.length - 1);
    this.currentHp = Math.max(1, Math.min(hp, this.currentBuilding.maxHp));
  }

  damage(amount) {
    const maxHp = this.currentBuilding.maxHp;
    const prevHp = this.currentHp;
    const prevFrac = prevHp / maxHp;
    this.currentHp = Math.max(0, this.currentHp - amount);
    const newFrac = this.currentHp / maxHp;

    for (const t of THRESHOLDS) {
      if (prevFrac >= t && newFrac < t && !this.crossedThresholds.has(t)) {
        this.crossedThresholds.add(t);
        if (typeof this.onThresholdCrossed === 'function') {
          this.onThresholdCrossed(t, getRewardPhaseMultiplier(newFrac));
        }
      }
    }

    const destroyed = this.currentHp === 0 && prevHp > 0;
    if (destroyed && typeof this.onBuildingDestroyed === 'function') {
      const phaseMult = getRewardPhaseMultiplier(0);
      this.onBuildingDestroyed(this.currentBuilding, phaseMult);
      this.advance();
    }
  }

  advance() {
    if (this.currentIndex < BUILDINGS.length - 1) {
      this.currentIndex += 1;
    }
    this.currentHp = this.currentBuilding.maxHp;
    this.crossedThresholds.clear();
    this.damagedBlockIndices.clear();
    if (typeof this.onAdvance === 'function') this.onAdvance(this.currentBuilding);
  }

  getHpFraction() {
    return this.currentHp / this.currentBuilding.maxHp;
  }

  getDamageState() {
    const f = this.getHpFraction();
    if (f <= 0) return 4;
    if (f < 0.15) return 3;
    if (f < 0.4) return 2;
    if (f < 0.7) return 1;
    return 0;
  }

  markDecileDamaged(destroyedCount) {
    if (destroyedCount >= BLOCKS_COUNT) return;
    const pool = [];
    for (let i = destroyedCount; i < BLOCKS_COUNT; i++) {
      if (!this.damagedBlockIndices.has(i)) pool.push(i);
    }
    if (pool.length > 0) {
      const idx = pool[Math.floor(Math.random() * pool.length)];
      this.damagedBlockIndices.add(idx);
    }
  }
}

class DamageManager {
  constructor(prestigeManager) {
    this.prestigeManager = prestigeManager;

    this.baseClick = 1;
    this.clickLevel = 1;

    this.droneCount = 0;
    this.dronePower = 1;

    this.critChance = 0.02;
    this.critMultiplier = 5;

    this.abilityMultiplier = 1;
  }

  get clickDamage() {
    const levelMult = this.clickLevel;
    const prestigeMult = 1 + (this.prestigeManager?.damageBonus ?? 0);
    return this.baseClick * levelMult * prestigeMult * this.abilityMultiplier;
  }

  /** Урон, который дроны наносят раз в секунду (суммарно). */
  get droneDamagePerSecond() {
    const prestigeMult = 1 + (this.prestigeManager?.damageBonus ?? 0);
    const droneMult = 1 + (this.prestigeManager?.droneDamageBonus ?? 0);
    return this.droneCount * this.dronePower * prestigeMult * droneMult * this.abilityMultiplier;
  }

  rollClickDamage() {
    let dmg = this.clickDamage;
    const critBonus = this.prestigeManager?.critBonus ?? 0;
    const totalCritChance = this.critChance + critBonus;
    let isCrit = Math.random() < totalCritChance;
    if (isCrit) {
      const multBonus = this.prestigeManager?.critMultiplierBonus ?? 0;
      dmg *= this.critMultiplier * (1 + multBonus);
    }
    if (this.prestigeManager?.has('destructive_strike') && Math.random() < 0.05) {
      dmg *= 8;
      isCrit = true;
    }
    return { dmg, isCrit };
  }
}

class UpgradeManager {
  constructor(economy, damageManager) {
    this.economy = economy;
    this.damageManager = damageManager;
    this.upgrades = {
      clickPower: 0,
      drones: 0,
      dronePower: 0,
      critChance: 0,
      critDamage: 0,
    };
  }

  getUpgradeConfig() {
    return [
      {
        id: 'clickPower',
        name: 'Сила клика',
        desc: '+1 к урону за клик',
        level: this.upgrades.clickPower,
        price: 10 * Math.pow(1.6, this.upgrades.clickPower),
        apply: () => {
          this.damageManager.clickLevel += 1;
        },
      },
      {
        id: 'drones',
        name: 'Дроны',
        desc: '+1 авто-дрон',
        level: this.upgrades.drones,
        price: 50 * Math.pow(1.7, this.upgrades.drones),
        apply: () => {
          this.damageManager.droneCount += 1;
        },
      },
      {
        id: 'dronePower',
        name: 'Мощность дронов',
        desc: '+1 урона дрону (раз в сек)',
        level: this.upgrades.dronePower,
        price: 100 * Math.pow(1.8, this.upgrades.dronePower),
        apply: () => {
          this.damageManager.dronePower += 1;
        },
      },
      {
        id: 'critChance',
        name: 'Крит. шанс',
        desc: '+1% шанс крита',
        level: this.upgrades.critChance,
        price: 500 * Math.pow(2, this.upgrades.critChance),
        apply: () => {
          this.damageManager.critChance += 0.01;
        },
      },
      {
        id: 'critDamage',
        name: 'Крит. урон',
        desc: '+0.5x множитель крита',
        level: this.upgrades.critDamage,
        price: 800 * Math.pow(2, this.upgrades.critDamage),
        apply: () => {
          this.damageManager.critMultiplier += 0.5;
        },
      },
    ];
  }

  tryBuy(id) {
    const config = this.getUpgradeConfig().find((u) => u.id === id);
    if (!config) return false;
    if (!this.economy.spend(config.price)) return false;
    config.apply();
    this.upgrades[id] += 1;
    return true;
  }
}

class IdleManager {
  constructor(damageManager, buildingManager, getDroneDamageForTick) {
    this.damageManager = damageManager;
    this.buildingManager = buildingManager;
    this.getDroneDamageForTick = getDroneDamageForTick || (() => this.damageManager.droneDamagePerSecond);
    this.lastTick = performance.now();
    this.accumulator = 0;
  }

  tick() {
    const now = performance.now();
    const dt = (now - this.lastTick) / 1000;
    this.lastTick = now;

    const baseDps = this.damageManager.droneDamagePerSecond;
    if (baseDps <= 0 && !this.getDroneDamageForTick) return 0;
    if (dt <= 0) return 0;

    this.accumulator += dt;
    let totalDamage = 0;
    while (this.accumulator >= 1) {
      this.accumulator -= 1;
      const dmg = this.getDroneDamageForTick();
      if (dmg > 0) {
        this.buildingManager.damage(dmg);
        totalDamage += dmg;
      }
    }
    return totalDamage;
  }
}

class SaveManager {
  save(state) {
    try {
      const withTime = { ...state, lastSeen: Date.now() };
      localStorage.setItem(SAVE_KEY, JSON.stringify(withTime));
    } catch {
      // ignore
    }
  }

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }
}

export function createGame(dom) {
  const economy = new EconomyManager();
  const prestige = new PrestigeManager();

  let supportDroneUntil = 0;
  let lastAutoClick = 0;
  let lastAutoAbility = 0;
  let lastSmartUpgrade = 0;
  let lastOrbitalStrike = 0;

  function onBuildingAdvance(building) {
    if (prestige.has('demolition_contracts')) economy.add(building.reward * 0.1);
  }

  const buildingManager = new BuildingManager(onBuildingDestroyed, onThresholdCrossed, onBuildingAdvance);
  const damageManager = new DamageManager(prestige);

  function getDroneDamageForTick() {
    let dmg = damageManager.droneDamagePerSecond;
    if (prestige.has('combat_algorithms') && Math.random() < 0.05) dmg *= 5;
    const now = performance.now() / 1000;
    if (supportDroneUntil > now) dmg += damageManager.droneDamagePerSecond * 0.5;
    return dmg;
  }

  const upgradeManager = new UpgradeManager(economy, damageManager);
  const idleManager = new IdleManager(damageManager, buildingManager, getDroneDamageForTick);
  const saveManager = new SaveManager();

  let lastSaveTime = 0;
  let totalOfflineReward = 0;
  let lastDecile = 10;
  let lastDisplayedMoney = 0;
  let abilities = {
    rocket: { baseCd: 60, remaining: 0 },
    quake: { baseCd: 90, remaining: 0, activeUntil: 0 },
    laser: { baseCd: 45, remaining: 0, activeUntil: 0 },
  };

  function triggerShake(isLight) {
    const area = dom.buildingArea;
    area.classList.remove('shake', 'shake-light');
    area.offsetHeight;
    area.classList.add(isLight ? 'shake-light' : 'shake');
    setTimeout(() => area.classList.remove('shake', 'shake-light'), isLight ? 250 : 400);
  }

  function doOneAutoClick() {
    const rect = dom.buildingArea.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    if (prestige.has('emergency_drone') && Math.random() < 0.05) supportDroneUntil = performance.now() / 1000 + 20;
    const { dmg, isCrit } = damageManager.rollClickDamage();
    buildingManager.damage(dmg);
    showFloatingText(dmg, isCrit, x, y);
    if (isCrit) triggerShake(true);
  }

  function tryAutoAbility() {
    const now = performance.now() / 1000;
    const order = ['rocket', 'laser', 'quake'];
    for (const key of order) {
      const data = abilities[key];
      if (data.remaining <= now) {
        triggerAbility(key);
        return;
      }
    }
  }

  function trySmartUpgrade() {
    const configs = upgradeManager.getUpgradeConfig().filter((c) => economy.canAfford(c.price));
    if (configs.length === 0) return;
    configs.sort((a, b) => a.price - b.price);
    const cheapest = configs[0];
    if (upgradeManager.tryBuy(cheapest.id)) {
      renderUpgrades();
      updateTopBar();
    }
  }

  function showOrbitalLaser() {
    const container = dom.buildingArea;
    const laser = document.createElement('div');
    laser.className = 'orbital-laser';
    container.appendChild(laser);
    setTimeout(() => laser.remove(), 1200);
  }

  function triggerOrbitalStrike() {
    if (prestige.purchasedCount < 6 || !prestige.has('orbital_strike')) return;
    const b = buildingManager.currentBuilding;
    const dmg = b.maxHp * 0.05;
    buildingManager.damage(dmg);
    showOrbitalLaser();
    triggerShake(false);
    showFloatingText(dmg, true, null, null);
  }

  function showHitFlash(clientX, clientY) {
    const area = dom.buildingArea;
    const rect = area.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const el = document.createElement('div');
    el.className = 'hit-flash';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    area.appendChild(el);
    setTimeout(() => el.remove(), 180);
  }

  function showFloatingText(amount, isCrit, clientX, clientY) {
    const el = document.createElement('div');
    el.className = 'floating-text' + (isCrit ? ' floating-text--crit' : '');
    el.textContent = '-' + Math.floor(amount);
    const rect = dom.buildingArea.getBoundingClientRect();
    const x = clientX != null ? clientX - rect.left : Math.random() * rect.width * 0.6 + rect.width * 0.2;
    const y = clientY != null ? clientY - rect.top : Math.random() * rect.height * 0.4 + rect.height * 0.3;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    dom.floatingTexts.appendChild(el);
    setTimeout(() => el.remove(), 700);
  }

  function spawnDebris(count = 4) {
    const container = dom.debrisLayer;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'debris-particle';
      p.style.left = Math.random() * 100 - 10 + '%';
      p.style.animationDelay = Math.random() * 0.15 + 's';
      container.appendChild(p);
      setTimeout(() => p.remove(), 800);
    }
  }

  function onThresholdCrossed(threshold, phaseMult) {
    const b = buildingManager.currentBuilding;
    const bonusTypes = ['money', 'damage', 'ability'];
    const type = bonusTypes[Math.floor(Math.random() * bonusTypes.length)];
    if (type === 'money') {
      const drop = Math.floor(b.reward * 0.05 * phaseMult) * (1 + prestige.incomeBonus);
      economy.add(drop);
      if (dom.moneyDisplay) {
        dom.moneyDisplay.classList.add('money-up');
        setTimeout(() => dom.moneyDisplay.classList.remove('money-up'), 400);
      }
    } else if (type === 'damage') {
      damageManager.abilityMultiplier = 2;
      abilities.quake.activeUntil = performance.now() / 1000 + 10;
    } else if (type === 'ability') {
      const keys = ['rocket', 'quake', 'laser'];
      const key = keys[Math.floor(Math.random() * keys.length)];
      abilities[key].remaining = 0;
    }
    updateTopBar();
    updateAbilitiesUI();
  }

  // --- ИНИЦИАЛИЗАЦИЯ UI ---

  function initBlocks() {
    const container = dom.buildingBlocks;
    container.innerHTML = '';
    for (let i = 0; i < BLOCKS_COUNT; i++) {
      const div = document.createElement('div');
      div.className = 'building-block';
      container.appendChild(div);
    }
  }

  function updateBlocks() {
    const fraction = buildingManager.getHpFraction();
    const destroyedBlocks = Math.round((1 - fraction) * BLOCKS_COUNT);
    const decile = Math.min(10, Math.floor(fraction * 10));
    if (decile < lastDecile) {
      for (let d = lastDecile - 1; d >= decile; d--) {
        buildingManager.markDecileDamaged(destroyedBlocks);
        spawnDebris(3);
      }
      lastDecile = decile;
    }
    if (buildingManager.currentHp >= buildingManager.currentBuilding.maxHp) lastDecile = 10;

    const state = buildingManager.getDamageState();
    dom.buildingArea.classList.remove('state-0', 'state-1', 'state-2', 'state-3', 'state-4');
    dom.buildingArea.classList.add('state-' + state);

    const children = dom.buildingBlocks.children;
    for (let i = 0; i < children.length; i++) {
      const block = children[i];
      block.classList.toggle('broken', i < destroyedBlocks);
      block.classList.toggle('damaged', !(i < destroyedBlocks) && buildingManager.damagedBlockIndices.has(i));
    }
  }

  function updateTopBar(isBigReward = false) {
    const incomeMult = 1 + prestige.incomeBonus;
    const displayMoney = economy.money;
    dom.moneyValue.textContent = formatNumber(displayMoney * incomeMult);
    dom.techValue.textContent = prestige.techPoints;
    dom.totalEarned.textContent = formatNumber(economy.totalEarned);

    if (dom.moneyDisplay) {
      if (displayMoney > lastDisplayedMoney) {
        dom.moneyDisplay.classList.add('money-up');
        if (isBigReward) dom.moneyDisplay.classList.add('gold-flash');
        setTimeout(() => {
          dom.moneyDisplay.classList.remove('money-up', 'gold-flash');
        }, isBigReward ? 600 : 400);
      }
      lastDisplayedMoney = displayMoney;
    }

    const configs = upgradeManager.getUpgradeConfig();
    configs.forEach((cfg) => {
      const btn = dom.upgradesList?.querySelector(
        `.upgrade-btn[data-id="${cfg.id}"]`,
      );
      if (!btn) return;
      btn.disabled = !economy.canAfford(cfg.price);
    });

    updatePrestigeUI();
  }

  function updateBuildingUI() {
    const b = buildingManager.currentBuilding;
    dom.buildingName.textContent = b.name;
    dom.buildingIndex.textContent = `${buildingManager.currentIndex + 1} / ${BUILDINGS.length}`;
    dom.hpText.textContent = `${Math.floor(buildingManager.currentHp)} / ${b.maxHp}`;
    dom.hpBar.style.width = `${100 * buildingManager.getHpFraction()}%`;
    updateBlocks();
  }

  function updatePrestigeUI() {
    const can = prestige.canPrestige(buildingManager.currentIndex);
    dom.prestigeBtn.disabled = !can;
    const currentPoints = prestige.calculateTech(economy.totalEarned);
    const nextThreshold = (currentPoints + 1) ** 2 * PRESTIGE_DIVISOR;
    if (dom.prestigeEarnedCounter) {
      dom.prestigeEarnedCounter.textContent =
        formatNumber(Math.floor(economy.totalEarned)) + ' / ' + formatNumber(nextThreshold);
    }
  }

  function renderTechTree() {
    if (!dom.techTreeList) return;
    dom.techTreeList.innerHTML = '';
    const branchOrder = ['active', 'drone', 'economy', 'qol', 'ultimate'];
    branchOrder.forEach((branch) => {
      const nodes = TECH_TREE.filter((n) => n.branch === branch);
      if (nodes.length === 0) return;
      const section = document.createElement('div');
      section.className = 'tech-branch';
      const branchNames = { active: 'Active (Click)', drone: 'Drone (Idle)', economy: 'Economy', qol: 'Quality of Life', ultimate: 'Ultimate' };
      section.innerHTML = '<h3 class="tech-branch-title">' + (branchNames[branch] || branch) + '</h3>';
      const list = document.createElement('div');
      list.className = 'tech-branch-list';
      nodes.forEach((node) => {
        const bought = prestige.purchasedTech.includes(node.id);
        const canBuy = prestige.canBuyTech(node.id);
        const card = document.createElement('div');
        card.className = 'tech-card tech-card--' + node.branch + (bought ? ' tech-card--bought' : '');
      card.innerHTML = `
        <div class="tech-card-header">
          <span class="tech-name">${node.name}</span>
          <span class="tech-cost">${bought ? '✓' : `💠 ${node.cost}`}</span>
        </div>
        <div class="tech-desc">${node.desc}</div>
        ${bought ? '' : `<button class="tech-btn" data-id="${node.id}" ${canBuy ? '' : 'disabled'}>Купить</button>`}
      `;
        if (!bought) {
          const btn = card.querySelector('.tech-btn');
          btn.addEventListener('click', () => {
            if (prestige.buyTech(node.id)) {
              applyTechEffects();
              renderTechTree();
              updateTopBar();
              updatePrestigeUI();
              save();
            }
          });
        }
        list.appendChild(card);
      });
      section.appendChild(list);
      dom.techTreeList.appendChild(section);
    });
  }

  function applyTechEffects() {
    damageManager.droneCount = prestige.startingDrones + upgradeManager.upgrades.drones;
    damageManager.dronePower = 1 + prestige.extraDronePower + upgradeManager.upgrades.dronePower;
  }

  function renderUpgrades() {
    const configs = upgradeManager.getUpgradeConfig();
    dom.upgradesList.innerHTML = '';
    configs.forEach((cfg) => {
      const card = document.createElement('div');
      card.className = 'upgrade-card';
      card.innerHTML = `
        <div class="upgrade-header">
          <div class="upgrade-name">${cfg.name}</div>
          <div class="upgrade-level">Ур. ${cfg.level}</div>
        </div>
        <div class="upgrade-desc">${cfg.desc}</div>
        <div class="upgrade-footer">
          <div class="upgrade-price">💰 ${formatNumber(cfg.price)}</div>
          <button class="upgrade-btn" data-id="${cfg.id}">Купить</button>
        </div>
      `;
      const btn = card.querySelector('.upgrade-btn');
      btn.disabled = !economy.canAfford(cfg.price);
      btn.addEventListener('click', () => {
        if (upgradeManager.tryBuy(cfg.id)) {
          card.classList.add('upgrade-glow');
          setTimeout(() => card.classList.remove('upgrade-glow'), 500);
          renderUpgrades();
          updateTopBar();
        }
      });
      dom.upgradesList.appendChild(card);
    });
  }

  function updateAbilitiesUI() {
    const now = performance.now() / 1000;
    const items = [
      { key: 'rocket', btn: dom.rocketBtn },
      { key: 'quake', btn: dom.quakeBtn },
      { key: 'laser', btn: dom.laserBtn },
    ];
    items.forEach(({ key, btn }) => {
      const data = abilities[key];
      const cdSpan = btn.querySelector('.cooldown');
      const remaining = Math.max(0, data.remaining - now);
      if (remaining <= 0) {
        cdSpan.textContent = 'Готово';
        btn.disabled = false;
      } else {
        cdSpan.textContent = `${Math.ceil(remaining)}с`;
        btn.disabled = true;
      }
    });
  }

  function triggerAbility(name) {
    const now = performance.now() / 1000;
    const data = abilities[name];
    if (!data) return;
    if (data.remaining > now) return;

    const b = buildingManager.currentBuilding;
    if (!b) return;

    triggerShake(false);

    if (name === 'rocket') {
      const dmg = b.maxHp * 0.1;
      buildingManager.damage(dmg);
      showFloatingText(dmg, false, null, null);
    } else if (name === 'quake') {
      damageManager.abilityMultiplier = 2;
      data.activeUntil = now + 5;
    } else if (name === 'laser') {
      const dmg = b.maxHp * 0.2;
      buildingManager.damage(dmg);
      showFloatingText(dmg, false, null, null);
    }

    const cdMult = prestige.abilityCdMultiplier;
    data.remaining = now + data.baseCd * cdMult;
    updateBuildingUI();
    updateAbilitiesUI();
  }

  function onBuildingDestroyed(building, phaseMult) {
    let incomeMult = 1 + prestige.incomeBonus;
    let reward = building.reward * phaseMult * incomeMult;
    if (prestige.has('golden_debris') && Math.random() < 0.05) reward *= 3;
    economy.add(reward);
    updateTopBar(true);
    triggerShake(false);
  }

  // --- ВВОД ---

  dom.buildingArea.addEventListener('click', (e) => {
    if (prestige.has('emergency_drone') && Math.random() < 0.05) {
      supportDroneUntil = performance.now() / 1000 + 20;
    }
    const { dmg, isCrit } = damageManager.rollClickDamage();
    showHitFlash(e.clientX, e.clientY);
    buildingManager.damage(dmg);
    showFloatingText(dmg, isCrit, e.clientX, e.clientY);
    if (isCrit) triggerShake(true);
    updateBuildingUI();
    updateTopBar();
  });

  dom.rocketBtn.addEventListener('click', () => triggerAbility('rocket'));
  dom.quakeBtn.addEventListener('click', () => triggerAbility('quake'));
  dom.laserBtn.addEventListener('click', () => triggerAbility('laser'));

  dom.prestigeBtn.addEventListener('click', () => {
    if (!prestige.canPrestige(buildingManager.currentIndex)) return;

    const earnedThisRun = economy.totalEarned;

    // Сначала сбрасываем забег: деньги, здание, апгрейды
    economy.money = 0;
    economy.totalEarned = 0;

    buildingManager.currentIndex = 0;
    buildingManager.currentHp = buildingManager.currentBuilding.maxHp;

    damageManager.baseClick = 1;
    damageManager.clickLevel = 1;
    damageManager.droneCount = prestige.startingDrones;
    damageManager.dronePower = 1 + prestige.extraDronePower;
    damageManager.critChance = 0.02;
    damageManager.critMultiplier = 5;
    upgradeManager.upgrades = {
      clickPower: 0,
      drones: 0,
      dronePower: 0,
      critChance: 0,
      critDamage: 0,
    };

    applyTechEffects();
    // Потом начисляем очки за прошлый забег (тратить можно когда угодно)
    prestige.applyPrestige(earnedThisRun);

    renderUpgrades();
    renderTechTree();
    updateBuildingUI();
    updateTopBar();
    updatePrestigeUI();
    save();
  });

  dom.offlineOkBtn.addEventListener('click', () => {
    if (totalOfflineReward > 0) {
      economy.add(totalOfflineReward);
      totalOfflineReward = 0;
      updateTopBar();
    }
    dom.offlineModal.classList.add('hidden');
  });

  // --- СОХРАНЕНИЕ / ЗАГРУЗКА ---

  function save() {
    const state = {
      money: economy.money,
      totalEarned: economy.totalEarned,
      currentBuildingIndex: buildingManager.currentIndex,
      currentHp: buildingManager.currentHp,
      techPoints: prestige.techPoints,
      purchasedTech: prestige.purchasedTech,
      upgrades: upgradeManager.upgrades,
    };
    saveManager.save(state);
    lastSaveTime = Date.now();
  }

  function load() {
    const state = saveManager.load();
    if (!state) return;

    economy.money = state.money ?? 0;
    economy.totalEarned = state.totalEarned ?? 0;
    prestige.techPoints = state.techPoints ?? 0;
    prestige.purchasedTech = Array.isArray(state.purchasedTech) ? state.purchasedTech : [];

    upgradeManager.upgrades = {
      clickPower: state.upgrades?.clickPower ?? 0,
      drones: state.upgrades?.drones ?? 0,
      dronePower: state.upgrades?.dronePower ?? 0,
      critChance: state.upgrades?.critChance ?? 0,
      critDamage: state.upgrades?.critDamage ?? 0,
    };

    // Применяем эффекты апгрейдов и технологий
    damageManager.clickLevel = 1 + upgradeManager.upgrades.clickPower;
    damageManager.droneCount = prestige.startingDrones + upgradeManager.upgrades.drones;
    damageManager.dronePower = 1 + prestige.extraDronePower + upgradeManager.upgrades.dronePower;
    damageManager.critChance = 0.02 + 0.01 * upgradeManager.upgrades.critChance;
    damageManager.critMultiplier = 5 + 0.5 * upgradeManager.upgrades.critDamage;
    applyTechEffects();

    buildingManager.setState(
      state.currentBuildingIndex ?? 0,
      state.currentHp ?? BUILDINGS[0].maxHp,
    );
    lastDecile = Math.min(10, Math.floor(buildingManager.getHpFraction() * 10));

    // Оффлайн-прогресс
    const lastSeen = state.lastSeen ?? Date.now();
    const now = Date.now();
    const diffMs = now - lastSeen;
    const diffHours = diffMs / (1000 * 60 * 60);
    if (diffMs > 0) {
      const limitedHours = Math.min(diffHours, OFFLINE_LIMIT_HOURS);
      const seconds = limitedHours * 3600;
      const damagePerSecond = damageManager.droneDamagePerSecond;
      const fullSeconds = Math.floor(seconds);
      if (damagePerSecond > 0 && fullSeconds > 0) {
        const offlineMult = 1 + prestige.offlineEfficiency;
        const damage = damagePerSecond * fullSeconds * offlineMult;
        const b = buildingManager.currentBuilding;
        const maxHp = b.maxHp;
        const fraction = Math.min(damage / maxHp, 1);

        buildingManager.damage(damage);

        const incomeMult = 1 + prestige.incomeBonus;
        const phaseMult = getRewardPhaseMultiplier(Math.max(0, 1 - fraction));
        totalOfflineReward = b.reward * fraction * phaseMult * incomeMult * offlineMult;

        dom.offlineDamage.textContent = formatNumber(damage);
        dom.offlinePercent.textContent = Math.round(fraction * 100);
        dom.offlineReward.textContent = formatNumber(totalOfflineReward);
        if (totalOfflineReward > 0) {
          dom.offlineModal.classList.remove('hidden');
        }
      }
    }
  }

  // --- ЦИКЛ ОБНОВЛЕНИЯ ---

  function gameLoop() {
    const now = performance.now() / 1000;

    idleManager.tick();

    if (abilities.quake.activeUntil && abilities.quake.activeUntil < now) {
      damageManager.abilityMultiplier = 1;
      abilities.quake.activeUntil = 0;
    }

    if (prestige.has('auto_clicker') && now - lastAutoClick >= 0.2) {
      lastAutoClick = now;
      doOneAutoClick();
    }
    if (prestige.has('auto_abilities') && now - lastAutoAbility >= 0.5) {
      lastAutoAbility = now;
      tryAutoAbility();
    }
    if (prestige.has('smart_upgrade') && now - lastSmartUpgrade >= 3) {
      lastSmartUpgrade = now;
      trySmartUpgrade();
    }
    if (prestige.has('orbital_strike') && prestige.purchasedCount >= 6 && now - lastOrbitalStrike >= 30) {
      lastOrbitalStrike = now;
      triggerOrbitalStrike();
    }

    updateBuildingUI();
    updateAbilitiesUI();

    if (!lastSaveTime || Date.now() - lastSaveTime > 10_000) save();

    requestAnimationFrame(gameLoop);
  }

  // --- СТАРТ ---

  initBlocks();
  load();
  // Для тестов: раскомментируй и укажи нужную сумму (сохранится при следующем автосейве)
  // economy.money = 999999;
  // economy.totalEarned = 500000;
  renderUpgrades();
  renderTechTree();
  updateTopBar();
  updateBuildingUI();
  updatePrestigeUI();
  updateAbilitiesUI();
  lastSaveTime = Date.now();

  requestAnimationFrame(gameLoop);

  return {
    economy,
    prestige,
    buildingManager,
    damageManager,
    upgradeManager,
  };
}

