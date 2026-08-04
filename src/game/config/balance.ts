export const HP_SCALE = 3.2;
export const REWARD_RATIO = 0.5;
export const BASE_BUILDING_HP = 1000;

export const OFFLINE_LIMIT_HOURS = 3;
export const OFFLINE_EFFICIENCY = 0.7;

export const PRESTIGE_DIVISOR = 500_000;
export const PRESTIGE_BUILDING_INDEX = 7;
export const PRESTIGE_EARNED_THRESHOLD = 2_000_000;

export const BLOCKS_COUNT = 20;
export const AUTOSAVE_MS = 10_000;

export const ABILITIES = {
  rocket: { baseCd: 60, hpPercent: 0.1 },
  quake: { baseCd: 90, duration: 5, multiplier: 2 },
  laser: { baseCd: 50, hpPercent: 0.15 },
} as const;

export const REWARD_PHASES = [
  { min: 0.8, max: 1, mult: 1.0 },
  { min: 0.6, max: 0.8, mult: 1.1 },
  { min: 0.4, max: 0.6, mult: 1.2 },
  { min: 0.2, max: 0.4, mult: 1.3 },
  { min: 0, max: 0.2, mult: 1.5 },
] as const;

export const THRESHOLDS = [0.75, 0.5, 0.25] as const;

export const BASE_CRIT_CHANCE = 0.02;
export const BASE_CRIT_MULTIPLIER = 5;

/** Базовые деньги за один клик (без апгрейда). */
export const BASE_CLICK_MONEY = 1;
