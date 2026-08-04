import { describe, expect, it } from 'vitest';
import { BASE_BUILDING_HP, HP_SCALE, REWARD_RATIO } from './balance';
import { getBuilding, NAMED_BUILDING_COUNT } from './buildings';

describe('getBuilding', () => {
  it('returns named buildings for indices 0..8', () => {
    expect(getBuilding(0).name).toBe('Сарай');
    expect(getBuilding(7).name).toBe('Цитадель');
    expect(getBuilding(8).name).toBe('Мегаполис');
    expect(NAMED_BUILDING_COUNT).toBe(9);
  });

  it('returns procedural buildings after named list', () => {
    const b = getBuilding(9);
    expect(b.name).toBe('Здание 10');
    expect(b.maxHp).toBe(Math.round(BASE_BUILDING_HP * HP_SCALE ** 9));
    expect(b.reward).toBe(Math.round(b.maxHp * REWARD_RATIO));
  });

  it('scales hp by HP_SCALE each index', () => {
    const a = getBuilding(0).maxHp;
    const b = getBuilding(1).maxHp;
    expect(b).toBe(Math.round(a * HP_SCALE));
  });
});
