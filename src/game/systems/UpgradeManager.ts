import { BASE_CLICK_MONEY } from '../config/balance';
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

export class UpgradeManager {
  upgrades: UpgradeLevels = {
    clickPower: 0,
    clickMoney: 0,
    drones: 0,
    dronePower: 0,
    critChance: 0,
    critDamage: 0,
  };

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
    this.upgrades = {
      clickPower: 0,
      clickMoney: 0,
      drones: 0,
      dronePower: 0,
      critChance: 0,
      critDamage: 0,
    };
  }

  /** Деньги за один клик с учётом апгрейда. */
  getClickMoney(): number {
    return BASE_CLICK_MONEY + this.upgrades.clickMoney;
  }
}
