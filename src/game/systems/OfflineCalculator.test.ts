import { describe, expect, it } from 'vitest';
import { OFFLINE_EFFICIENCY, OFFLINE_LIMIT_HOURS } from '../config/balance';
import { BuildingManager } from './BuildingManager';
import { calculateOffline } from './OfflineCalculator';
import { PrestigeManager } from './PrestigeManager';

function makeBuilding() {
  return new BuildingManager(
    () => undefined,
    () => undefined,
    () => undefined,
  );
}

describe('calculateOffline', () => {
  it('returns null without offline_core', () => {
    const prestige = new PrestigeManager();
    const result = calculateOffline({
      prestige,
      buildingManager: makeBuilding(),
      droneDamagePerSecond: 10,
      lastSeen: Date.now() - 60_000,
    });
    expect(result).toBeNull();
  });

  it('applies 70% efficiency and time cap with offline_core', () => {
    const prestige = new PrestigeManager();
    prestige.purchasedTech = ['offline_core'];
    const now = 1_000_000_000_000;
    const hours = OFFLINE_LIMIT_HOURS + 5;
    const lastSeen = now - hours * 3600 * 1000;
    const dps = 10;

    const result = calculateOffline({
      prestige,
      buildingManager: makeBuilding(),
      droneDamagePerSecond: dps,
      lastSeen,
      now,
    });

    expect(result).not.toBeNull();
    const expectedDamage = dps * OFFLINE_LIMIT_HOURS * 3600 * OFFLINE_EFFICIENCY;
    expect(result!.damage).toBeCloseTo(expectedDamage, 5);
    expect(prestige.offlineEfficiency).toBe(OFFLINE_EFFICIENCY);
  });
});
