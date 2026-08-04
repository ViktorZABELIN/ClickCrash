import type { Building } from '../types';
import { BASE_BUILDING_HP, HP_SCALE, REWARD_RATIO } from './balance';

export const NAMED_BUILDING_NAMES = [
  'Сарай',
  'Дом',
  'Башня',
  'Небоскрёб',
  'Дворец',
  'Завод',
  'Крепость',
  'Цитадель',
  'Мегаполис',
] as const;

export const NAMED_BUILDING_COUNT = NAMED_BUILDING_NAMES.length;

function slugify(name: string): string {
  return name.toLowerCase().replace('ё', 'е').replace(/\s+/g, '-');
}

export function getBuilding(index: number): Building {
  const safeIndex = Math.max(0, Math.floor(index));
  const maxHp = Math.round(BASE_BUILDING_HP * HP_SCALE ** safeIndex);
  const reward = Math.round(maxHp * REWARD_RATIO);

  if (safeIndex < NAMED_BUILDING_COUNT) {
    const name = NAMED_BUILDING_NAMES[safeIndex];
    return {
      id: slugify(name),
      name,
      maxHp,
      reward,
      index: safeIndex,
    };
  }

  return {
    id: `building-${safeIndex + 1}`,
    name: `Здание ${safeIndex + 1}`,
    maxHp,
    reward,
    index: safeIndex,
  };
}

export function formatBuildingProgress(index: number): string {
  if (index < NAMED_BUILDING_COUNT) {
    return `${index + 1} / ${NAMED_BUILDING_COUNT}+`;
  }
  return `${index + 1} (∞)`;
}
