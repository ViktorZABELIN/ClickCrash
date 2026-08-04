import { BASE_CRIT_CHANCE, BASE_CRIT_MULTIPLIER } from '../config/balance';
import type { UpgradeLevels } from '../types';
import type { PrestigeManager } from './PrestigeManager';

export type BoostSnapshot = {
  clickDamageMult: number;
  dronePowerMult: number;
  bonusDrones: number;
};

export class DamageManager {
  baseClick = 1;
  clickLevel = 1;
  droneCount = 0;
  dronePower = 1;
  critChance = BASE_CRIT_CHANCE;
  critMultiplier = BASE_CRIT_MULTIPLIER;
  abilityMultiplier = 1;

  private boosts: BoostSnapshot = {
    clickDamageMult: 1,
    dronePowerMult: 1,
    bonusDrones: 0,
  };

  constructor(private prestigeManager: PrestigeManager) {}

  setBoostSnapshot(boosts: BoostSnapshot): void {
    this.boosts = boosts;
  }

  get clickDamage(): number {
    const prestigeMult = 1 + this.prestigeManager.damageBonus;
    return (
      this.baseClick *
      this.clickLevel *
      prestigeMult *
      this.abilityMultiplier *
      this.boosts.clickDamageMult
    );
  }

  get droneDamagePerSecond(): number {
    const prestigeMult = 1 + this.prestigeManager.damageBonus;
    const droneMult = 1 + this.prestigeManager.droneDamageBonus;
    const count = this.droneCount + this.boosts.bonusDrones;
    return (
      count *
      this.dronePower *
      this.boosts.dronePowerMult *
      prestigeMult *
      droneMult *
      this.abilityMultiplier
    );
  }

  rollClickDamage(rng: () => number = Math.random): { dmg: number; isCrit: boolean } {
    let dmg = this.clickDamage;
    let isCrit = rng() < this.critChance;
    if (isCrit) {
      dmg *= this.critMultiplier;
    }
    if (this.prestigeManager.has('destructive_strike') && rng() < 0.05) {
      dmg *= 8;
      isCrit = true;
    }
    return { dmg, isCrit };
  }

  resetRunStats(upgrades: UpgradeLevels): void {
    this.baseClick = 1;
    this.clickLevel = 1 + upgrades.clickPower;
    this.droneCount = upgrades.drones;
    this.dronePower = 1 + upgrades.dronePower;
    this.critChance = BASE_CRIT_CHANCE + 0.01 * upgrades.critChance;
    this.critMultiplier = BASE_CRIT_MULTIPLIER + 0.5 * upgrades.critDamage;
    this.abilityMultiplier = 1;
  }
}
