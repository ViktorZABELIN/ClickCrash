import {
  ABILITY_CD_REDUCTION_CAP,
  ABILITY_CD_REDUCTION_PER_LEVEL,
  ABILITY_POWER_PER_LEVEL,
  BASE_CLICK_MONEY,
  SCRAP_BONUS_PER_LEVEL,
} from '../config/balance';
import type { UpgradeId, UpgradeLevels } from '../types';
import type { DamageManager } from './DamageManager';
import type { EconomyManager } from './EconomyManager';

export interface UpgradeConfig {
  id: UpgradeId;
  name: string;
  desc: string;
  level: number;
  price: number;
  apply: () => void;
}

const EMPTY_UPGRADES = (): UpgradeLevels => ({
  clickPower: 0,
  clickMoney: 0,
  drones: 0,
  dronePower: 0,
  critChance: 0,
  critDamage: 0,
  abilityPower: 0,
  abilityCooldown: 0,
  scrapBonus: 0,
});

export class UpgradeManager {
  upgrades: UpgradeLevels = EMPTY_UPGRADES();

  constructor(
    private economy: EconomyManager,
    private damageManager: DamageManager,
  ) {}

  getUpgradeConfig(): UpgradeConfig[] {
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
        id: 'clickMoney',
        name: 'Деньги за клик',
        desc: '+1 к деньгам за клик',
        level: this.upgrades.clickMoney,
        price: 15 * Math.pow(1.65, this.upgrades.clickMoney),
        apply: () => {
          // уровень читается из upgrades.clickMoney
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
        id: 'abilityPower',
        name: 'Сила способностей',
        desc: '+5% силы ракеты, лазера и землетрясения',
        level: this.upgrades.abilityPower,
        price: 200 * Math.pow(1.85, this.upgrades.abilityPower),
        apply: () => {
          // читается из upgrades
        },
      },
      {
        id: 'abilityCooldown',
        name: 'Перезарядка способностей',
        desc: '−2% КД способностей (макс. −40%)',
        level: this.upgrades.abilityCooldown,
        price: 250 * Math.pow(1.9, this.upgrades.abilityCooldown),
        apply: () => {
          // читается из upgrades
        },
      },
      {
        id: 'scrapBonus',
        name: 'Лом',
        desc: '+5% денег за разрушение и пороги',
        level: this.upgrades.scrapBonus,
        price: 180 * Math.pow(1.8, this.upgrades.scrapBonus),
        apply: () => {
          // читается из upgrades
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
        desc: '+0.5× к множителю крита',
        level: this.upgrades.critDamage,
        price: 800 * Math.pow(2, this.upgrades.critDamage),
        apply: () => {
          this.damageManager.critMultiplier += 0.5;
        },
      },
    ];
  }

  tryBuy(id: UpgradeId): boolean {
    const config = this.getUpgradeConfig().find((u) => u.id === id);
    if (!config) return false;
    if (!this.economy.spend(config.price)) return false;
    config.apply();
    this.upgrades[id] += 1;
    return true;
  }

  reset(): void {
    this.upgrades = EMPTY_UPGRADES();
  }

  getClickMoney(boostMult = 1): number {
    return (BASE_CLICK_MONEY + this.upgrades.clickMoney) * boostMult;
  }

  getAbilityCooldownMultiplier(): number {
    const reduction = Math.min(
      ABILITY_CD_REDUCTION_CAP,
      ABILITY_CD_REDUCTION_PER_LEVEL * this.upgrades.abilityCooldown,
    );
    return 1 - reduction;
  }

  getAbilityPowerMultiplier(): number {
    return 1 + ABILITY_POWER_PER_LEVEL * this.upgrades.abilityPower;
  }

  getScrapBonusMultiplier(): number {
    return 1 + SCRAP_BONUS_PER_LEVEL * this.upgrades.scrapBonus;
  }

  cheapestUpgradePrice(): number {
    const prices = this.getUpgradeConfig().map((u) => u.price);
    return prices.length ? Math.min(...prices) : 50;
  }
}
