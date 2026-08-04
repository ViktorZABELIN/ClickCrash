import { describe, expect, it } from 'vitest';
import {
  PRESTIGE_BUILDING_INDEX,
  PRESTIGE_DIVISOR,
  PRESTIGE_EARNED_THRESHOLD,
} from '../config/balance';
import { PrestigeManager } from './PrestigeManager';

describe('PrestigeManager', () => {
  it('unlocks by building index or total earned', () => {
    const p = new PrestigeManager();
    expect(p.canPrestige(PRESTIGE_BUILDING_INDEX - 1, 0)).toBe(false);
    expect(p.canPrestige(PRESTIGE_BUILDING_INDEX, 0)).toBe(true);
    expect(p.canPrestige(0, PRESTIGE_EARNED_THRESHOLD)).toBe(true);
  });

  it('calculates tech points linearly from total earned', () => {
    const p = new PrestigeManager();
    expect(p.calculateTech(PRESTIGE_DIVISOR)).toBe(1);
    expect(p.calculateTech(PRESTIGE_DIVISOR * 3)).toBe(3);
    expect(p.applyPrestige(1_500_000)).toBe(3);
    expect(p.techPoints).toBe(3);
    expect(p.nextThresholdEarned(1_200_000)).toBe(1_500_000);
  });

  it('enforces linear tech prerequisites', () => {
    const p = new PrestigeManager();
    p.techPoints = 20;
    expect(p.canBuyTech('destructive_strike')).toBe(false);
    expect(p.buyTech('reinforced_tools')).toBe(true);
    expect(p.canBuyTech('destructive_strike')).toBe(true);
  });

  it('requires 6 purchased techs for orbital strike', () => {
    const p = new PrestigeManager();
    p.techPoints = 100;
    p.purchasedTech = [
      'reinforced_tools',
      'destructive_strike',
      'emergency_drone',
      'improved_drones',
      'combat_algorithms',
    ];
    expect(p.canBuyTech('orbital_strike')).toBe(false);
    p.purchasedTech.push('offline_core');
    expect(p.canBuyTech('orbital_strike')).toBe(true);
  });

  it('gates abilities branch by prestigeCount', () => {
    const p = new PrestigeManager();
    p.techPoints = 50;
    expect(p.canBuyTech('ability_core')).toBe(false);
    p.prestigeCount = 3;
    expect(p.canBuyTech('ability_core')).toBe(true);
  });

  it('increments prestigeCount on applyPrestige', () => {
    const p = new PrestigeManager();
    p.applyPrestige(0);
    expect(p.prestigeCount).toBe(1);
  });

  it('reports progress within the 500K segment', () => {
    const p = new PrestigeManager();
    expect(p.progressTowardNextPoint(1_400_000)).toEqual({
      current: 400_000,
      target: PRESTIGE_DIVISOR,
    });
    expect(p.calculateTech(1_400_000)).toBe(2);
  });
});
