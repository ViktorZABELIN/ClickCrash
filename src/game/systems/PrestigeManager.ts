import {
  OFFLINE_EFFICIENCY,
  PRESTIGE_BUILDING_INDEX,
  PRESTIGE_DIVISOR,
  PRESTIGE_EARNED_THRESHOLD,
} from '../config/balance';
import { TECH_TREE } from '../config/techTree';
import type { TechId } from '../types';

export class PrestigeManager {
  techPoints = 0;
  purchasedTech: TechId[] = [];

  canPrestige(currentBuildingIndex: number, totalEarned: number): boolean {
    return (
      currentBuildingIndex >= PRESTIGE_BUILDING_INDEX ||
      totalEarned >= PRESTIGE_EARNED_THRESHOLD
    );
  }

  /** Каждые PRESTIGE_DIVISOR заработанных = 1 очко (линейно). */
  calculateTech(totalEarned: number): number {
    return Math.floor(totalEarned / PRESTIGE_DIVISOR);
  }

  applyPrestige(totalEarned: number): number {
    const gained = this.calculateTech(totalEarned);
    if (gained <= 0) return 0;
    this.techPoints += gained;
    return gained;
  }

  canBuyTech(id: TechId): boolean {
    const node = TECH_TREE.find((n) => n.id === id);
    if (!node || this.purchasedTech.includes(id) || this.techPoints < node.cost) return false;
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
    return this.has('reinforced_tools') ? 0.2 : 0;
  }

  get incomeBonus(): number {
    return this.has('scrap_recycling') ? 0.2 : 0;
  }

  get droneDamageBonus(): number {
    return this.has('improved_drones') ? 0.25 : 0;
  }

  get offlineEfficiency(): number {
    return this.has('offline_core') ? OFFLINE_EFFICIENCY : 0;
  }

  get purchasedCount(): number {
    return this.purchasedTech.length;
  }

  nextThresholdEarned(totalEarned: number): number {
    const currentPoints = this.calculateTech(totalEarned);
    return (currentPoints + 1) * PRESTIGE_DIVISOR;
  }
}
