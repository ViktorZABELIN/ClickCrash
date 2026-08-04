import {
  OFFLINE_EFFICIENCY,
  OFFLINE_LIMIT_HOURS,
  PRESTIGE_BUILDING_INDEX,
  PRESTIGE_DIVISOR,
  PRESTIGE_EARNED_THRESHOLD,
} from '../config/balance';
import { TECH_TREE, getBranchPrestigeGate } from '../config/techTree';
import type { TechBranch, TechId } from '../types';

export class PrestigeManager {
  techPoints = 0;
  prestigeCount = 0;
  purchasedTech: TechId[] = [];

  canPrestige(currentBuildingIndex: number, totalEarned: number): boolean {
    return (
      currentBuildingIndex >= PRESTIGE_BUILDING_INDEX ||
      totalEarned >= PRESTIGE_EARNED_THRESHOLD
    );
  }

  /** Каждые PRESTIGE_DIVISOR заработанных = 1 очко (линейно). */
  calculateTech(totalEarned: number): number {
    let points = Math.floor(totalEarned / PRESTIGE_DIVISOR);
    if (this.has('prestige_amplifier')) {
      points = Math.floor(points * 1.25);
    }
    return points;
  }

  applyPrestige(totalEarned: number): number {
    const gained = this.calculateTech(totalEarned);
    this.prestigeCount += 1;
    if (gained <= 0) return 0;
    this.techPoints += gained;
    return gained;
  }

  isBranchUnlocked(branch: TechBranch): boolean {
    return this.prestigeCount >= getBranchPrestigeGate(branch);
  }

  canBuyTech(id: TechId): boolean {
    const node = TECH_TREE.find((n) => n.id === id);
    if (!node || this.purchasedTech.includes(id) || this.techPoints < node.cost) return false;
    if (!this.isBranchUnlocked(node.branch)) return false;
    if (node.requiresPrestige != null && this.prestigeCount < node.requiresPrestige) return false;
    if (node.requires && !this.purchasedTech.includes(node.requires)) return false;
    if (id === 'orbital_strike' && this.purchasedTech.length < 6) return false;
    return true;
  }

  buyTech(id: TechId): boolean {
    if (!this.canBuyTech(id)) return false;
    const node = TECH_TREE.find((n) => n.id === id);
    if (!node) return false;
    this.techPoints -= node.cost;
    this.purchasedTech.push(id);
    return true;
  }

  has(id: TechId): boolean {
    return this.purchasedTech.includes(id);
  }

  get damageBonus(): number {
    let bonus = 0;
    if (this.has('reinforced_tools')) bonus += 0.2;
    if (this.has('precision_demolition')) bonus += 0.15;
    return bonus;
  }

  get incomeBonus(): number {
    let bonus = 0;
    if (this.has('scrap_recycling')) bonus += 0.2;
    if (this.has('bulk_contracts')) bonus += 0.15;
    return bonus;
  }

  get droneDamageBonus(): number {
    let bonus = 0;
    if (this.has('improved_drones')) bonus += 0.25;
    if (this.has('swarm_protocol')) bonus += 0.2;
    return bonus;
  }

  get abilityPowerBonus(): number {
    return this.has('ability_core') ? 0.1 : 0;
  }

  get abilityCooldownBonus(): number {
    return this.has('rapid_reload') ? 0.1 : 0;
  }

  get offlineEfficiency(): number {
    if (this.has('efficient_idle')) return 0.85;
    if (this.has('offline_core')) return OFFLINE_EFFICIENCY;
    return 0;
  }

  get offlineLimitHours(): number {
    if (this.has('deep_cache')) return 4;
    return OFFLINE_LIMIT_HOURS;
  }

  get orbitalIntervalSec(): number {
    return this.has('orbital_barrage') ? 20 : 30;
  }

  get smartUpgradeIntervalSec(): number {
    return this.has('overclock') ? 2 : 3;
  }

  get purchasedCount(): number {
    return this.purchasedTech.length;
  }

  nextThresholdEarned(totalEarned: number): number {
    const currentPoints = Math.floor(totalEarned / PRESTIGE_DIVISOR);
    return (currentPoints + 1) * PRESTIGE_DIVISOR;
  }

  /** Progress inside the current PRESTIGE_DIVISOR segment toward the next tech point. */
  progressTowardNextPoint(totalEarned: number): { current: number; target: number } {
    const earned = Math.max(0, Math.floor(totalEarned));
    return {
      current: earned % PRESTIGE_DIVISOR,
      target: PRESTIGE_DIVISOR,
    };
  }
}
