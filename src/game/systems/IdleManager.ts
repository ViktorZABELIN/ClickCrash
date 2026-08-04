import type { BuildingManager } from './BuildingManager';
import type { DamageManager } from './DamageManager';

export class IdleManager {
  lastTick = performance.now();
  accumulator = 0;

  constructor(
    private damageManager: DamageManager,
    private buildingManager: BuildingManager,
    private getDroneDamageForTick: () => number,
  ) {}

  tick(nowMs: number = performance.now()): number {
    const dt = (nowMs - this.lastTick) / 1000;
    this.lastTick = nowMs;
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
