import { BASE_CRIT_CHANCE, BASE_CRIT_MULTIPLIER } from '../config/balance';
import type { PrestigeManager } from './PrestigeManager';

export class DamageManager {
  baseClick = 1;
  clickLevel = 1;
  droneCount = 0;
  dronePower = 1;
  critChance = BASE_CRIT_CHANCE;
  critMultiplier = BASE_CRIT_MULTIPLIER;
  abilityMultiplier = 1;

  constructor(private prestigeManager: PrestigeManager) {}

  get clickDamage(): number {
    const prestigeMult = 1 + this.prestigeManager.damageBonus;
    return this.baseClick * this.clickLevel * prestigeMult * this.abilityMultiplier;
  }

  get droneDamagePerSecond(): number {
    const prestigeMult = 1 + this.prestigeManager.damageBonus;
    const droneMult = 1 + this.prestigeManager.droneDamageBonus;
    return (
      this.droneCount * this.dronePower * prestigeMult * droneMult * this.abilityMultiplier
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

  resetRunStats(upgrades: {
    clickPower: number;
    drones: number;
    dronePower: number;
    critChance: number;
    critDamage: number;
  }): void {
    this.baseClick = 1;
    this.clickLevel = 1 + upgrades.clickPower;
    this.droneCount = upgrades.drones;
    this.dronePower = 1 + upgrades.dronePower;
    this.critChance = BASE_CRIT_CHANCE + 0.01 * upgrades.critChance;
    this.critMultiplier = BASE_CRIT_MULTIPLIER + 0.5 * upgrades.critDamage;
    this.abilityMultiplier = 1;
  }
}
