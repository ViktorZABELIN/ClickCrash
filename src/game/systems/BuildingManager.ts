import { BLOCKS_COUNT, THRESHOLDS } from '../config/balance';
import { getBuilding } from '../config/buildings';
import type { Building } from '../types';
import { getRewardPhaseMultiplier } from './rewardPhases';

export class BuildingManager {
  currentIndex = 0;
  currentHp = getBuilding(0).maxHp;
  crossedThresholds = new Set<number>();
  damagedBlockIndices = new Set<number>();

  constructor(
    private onBuildingDestroyed: (building: Building, phaseMult: number) => void,
    private onThresholdCrossed: (threshold: number, phaseMult: number) => void,
    private onAdvance: (building: Building) => void,
  ) {}

  get currentBuilding(): Building {
    return getBuilding(this.currentIndex);
  }

  setState(index: number, hp: number): void {
    this.currentIndex = Math.max(0, Math.floor(index));
    const maxHp = this.currentBuilding.maxHp;
    this.currentHp = Math.max(1, Math.min(hp, maxHp));
  }

  resetToStart(): void {
    this.currentIndex = 0;
    this.currentHp = this.currentBuilding.maxHp;
    this.crossedThresholds.clear();
    this.damagedBlockIndices.clear();
  }

  damage(amount: number): void {
    const maxHp = this.currentBuilding.maxHp;
    const prevHp = this.currentHp;
    const prevFrac = prevHp / maxHp;
    this.currentHp = Math.max(0, this.currentHp - amount);
    const newFrac = this.currentHp / maxHp;

    for (const t of THRESHOLDS) {
      if (prevFrac >= t && newFrac < t && !this.crossedThresholds.has(t)) {
        this.crossedThresholds.add(t);
        this.onThresholdCrossed(t, getRewardPhaseMultiplier(newFrac));
      }
    }

    const destroyed = this.currentHp === 0 && prevHp > 0;
    if (destroyed) {
      const phaseMult = getRewardPhaseMultiplier(0);
      this.onBuildingDestroyed(this.currentBuilding, phaseMult);
      this.advance();
    }
  }

  advance(): void {
    this.currentIndex += 1;
    this.currentHp = this.currentBuilding.maxHp;
    this.crossedThresholds.clear();
    this.damagedBlockIndices.clear();
    this.onAdvance(this.currentBuilding);
  }

  getHpFraction(): number {
    return this.currentHp / this.currentBuilding.maxHp;
  }

  getDamageState(): number {
    const f = this.getHpFraction();
    if (f <= 0) return 4;
    if (f < 0.15) return 3;
    if (f < 0.4) return 2;
    if (f < 0.7) return 1;
    return 0;
  }

  markDecileDamaged(destroyedCount: number): void {
    if (destroyedCount >= BLOCKS_COUNT) return;
    const pool: number[] = [];
    for (let i = destroyedCount; i < BLOCKS_COUNT; i++) {
      if (!this.damagedBlockIndices.has(i)) pool.push(i);
    }
    if (pool.length > 0) {
      const idx = pool[Math.floor(Math.random() * pool.length)];
      this.damagedBlockIndices.add(idx);
    }
  }
}
