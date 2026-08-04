import { describe, expect, it } from 'vitest';
import { DamageManager } from './DamageManager';
import { PrestigeManager } from './PrestigeManager';

describe('DamageManager', () => {
  it('applies reinforced tools bonus to click damage', () => {
    const prestige = new PrestigeManager();
    const dmg = new DamageManager(prestige);
    dmg.clickLevel = 2;
    const base = dmg.clickDamage;
    prestige.purchasedTech.push('reinforced_tools');
    expect(dmg.clickDamage).toBeCloseTo(base * 1.2, 5);
  });

  it('rolls destructive strike as crit multiplier', () => {
    const prestige = new PrestigeManager();
    prestige.purchasedTech.push('destructive_strike');
    const dmg = new DamageManager(prestige);
    dmg.clickLevel = 1;
    const sequence = [0.99, 0.01];
    let i = 0;
    const { dmg: amount, isCrit } = dmg.rollClickDamage(() => sequence[i++] ?? 0.99);
    expect(isCrit).toBe(true);
    expect(amount).toBe(dmg.clickDamage * 8);
  });

  it('applies improved drones to dps', () => {
    const prestige = new PrestigeManager();
    const dmg = new DamageManager(prestige);
    dmg.droneCount = 2;
    dmg.dronePower = 3;
    const base = dmg.droneDamagePerSecond;
    prestige.purchasedTech.push('improved_drones');
    expect(dmg.droneDamagePerSecond).toBeCloseTo(base * 1.25, 5);
  });
});
