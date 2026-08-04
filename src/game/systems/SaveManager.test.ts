import { describe, expect, it } from 'vitest';
import { migrateToV6, migrateV4ToV5, normalizeSave } from './SaveManager';

describe('SaveManager migration', () => {
  it('migrates v4 payload to v6', () => {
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

    expect(migrated.version).toBe(6);
    expect(migrated.money).toBe(100);
    expect(migrated.upgrades.clickPower).toBe(2);
    expect(migrated.upgrades.dronePower).toBe(0);
    expect(migrated.upgrades.abilityPower).toBe(0);
    expect(migrated.prestigeCount).toBe(0);
    expect(migrated.purchasedTech).toEqual(['reinforced_tools']);
  });

  it('migrates v5 to v6 with prestigeCount 0 and new upgrades 0', () => {
    const s = normalizeSave({
      version: 5,
      money: 10,
      totalEarned: 10,
      currentBuildingIndex: 0,
      currentHp: 100,
      techPoints: 0,
      purchasedTech: [],
      upgrades: { clickPower: 1 },
      lastSeen: 1,
    });
    expect(s?.version).toBe(6);
    expect(s?.prestigeCount).toBe(0);
    expect(s?.upgrades.abilityPower).toBe(0);
    expect(s?.upgrades.abilityCooldown).toBe(0);
    expect(s?.upgrades.scrapBonus).toBe(0);
    expect(s?.upgrades.clickPower).toBe(1);
  });

  it('keeps prestigeCount and boosts on v6', () => {
    const s = migrateToV6({
      version: 6,
      prestigeCount: 4,
      boosts: { boostClickPower: 999999 },
      upgrades: {},
    });
    expect(s.prestigeCount).toBe(4);
    expect(s.boosts?.boostClickPower).toBe(999999);
  });

  it('returns null for non-objects', () => {
    expect(normalizeSave(null)).toBeNull();
  });
});
