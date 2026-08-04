import { describe, expect, it } from 'vitest';
import { migrateV4ToV5, normalizeSave } from './SaveManager';

describe('SaveManager migration', () => {
  it('migrates v4 payload to v5', () => {
    const migrated = migrateV4ToV5({
      money: 100,
      totalEarned: 500,
      currentBuildingIndex: 2,
      currentHp: 50,
      techPoints: 3,
      purchasedTech: ['reinforced_tools'],
      upgrades: { clickPower: 2, drones: 1 },
      lastSeen: 123,
    });

    expect(migrated.version).toBe(5);
    expect(migrated.money).toBe(100);
    expect(migrated.upgrades.clickPower).toBe(2);
    expect(migrated.upgrades.dronePower).toBe(0);
    expect(migrated.purchasedTech).toEqual(['reinforced_tools']);
  });

  it('normalizes v5 and unknown version objects', () => {
    const v5 = normalizeSave({
      version: 5,
      money: 10,
      totalEarned: 10,
      currentBuildingIndex: 0,
      currentHp: 100,
      techPoints: 0,
      purchasedTech: [],
      upgrades: {},
      lastSeen: 1,
    });
    expect(v5?.version).toBe(5);
    expect(normalizeSave(null)).toBeNull();
  });
});
