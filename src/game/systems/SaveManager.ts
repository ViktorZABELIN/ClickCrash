import type { SaveState, TechId, UpgradeLevels } from '../types';

export const SAVE_KEY_V5 = 'clickcrash-save-v5';
export const SAVE_KEY_V4 = 'demolition-clicker-save-v4';

const DEFAULT_UPGRADES: UpgradeLevels = {
  clickPower: 0,
  clickMoney: 0,
  drones: 0,
  dronePower: 0,
  critChance: 0,
  critDamage: 0,
};

function isTechId(value: unknown): value is TechId {
  return typeof value === 'string';
}

export function migrateV4ToV5(raw: Record<string, unknown>): SaveState {
  const upgradesRaw = (raw.upgrades ?? {}) as Partial<UpgradeLevels>;
  const purchased = Array.isArray(raw.purchasedTech)
    ? (raw.purchasedTech.filter(isTechId) as TechId[])
    : [];

  return {
    version: 5,
    money: Number(raw.money) || 0,
    totalEarned: Number(raw.totalEarned) || 0,
    currentBuildingIndex: Number(raw.currentBuildingIndex) || 0,
    currentHp: Number(raw.currentHp) || 0,
    techPoints: Number(raw.techPoints) || 0,
    purchasedTech: purchased,
    upgrades: {
      clickPower: Number(upgradesRaw.clickPower) || 0,
      clickMoney: Number(upgradesRaw.clickMoney) || 0,
      drones: Number(upgradesRaw.drones) || 0,
      dronePower: Number(upgradesRaw.dronePower) || 0,
      critChance: Number(upgradesRaw.critChance) || 0,
      critDamage: Number(upgradesRaw.critDamage) || 0,
    },
    lastSeen: Number(raw.lastSeen) || Date.now(),
  };
}

export function normalizeSave(raw: unknown): SaveState | null {
  if (!raw || typeof raw !== 'object') return null;
  const data = raw as Record<string, unknown>;
  if (data.version === 5) {
    return migrateV4ToV5(data);
  }
  return migrateV4ToV5(data);
}

export class SaveManager {
  save(state: Omit<SaveState, 'version' | 'lastSeen'> & { lastSeen?: number }): void {
    try {
      const payload: SaveState = {
        version: 5,
        ...state,
        lastSeen: state.lastSeen ?? Date.now(),
      };
      localStorage.setItem(SAVE_KEY_V5, JSON.stringify(payload));
    } catch {
      // ignore quota / private mode
    }
  }

  load(): SaveState | null {
    try {
      const v5 = localStorage.getItem(SAVE_KEY_V5);
      if (v5) {
        const parsed = normalizeSave(JSON.parse(v5));
        if (parsed) return parsed;
      }

      const v4 = localStorage.getItem(SAVE_KEY_V4);
      if (v4) {
        const parsed = normalizeSave(JSON.parse(v4));
        if (parsed) {
          this.save(parsed);
          return parsed;
        }
      }
      return null;
    } catch (err) {
      console.warn('ClickCrash: corrupt save, starting fresh', err);
      return null;
    }
  }

  emptyState(): SaveState {
    return {
      version: 5,
      money: 0,
      totalEarned: 0,
      currentBuildingIndex: 0,
      currentHp: 0,
      techPoints: 0,
      purchasedTech: [],
      upgrades: { ...DEFAULT_UPGRADES },
      lastSeen: Date.now(),
    };
  }

  clear(): void {
    try {
      localStorage.removeItem(SAVE_KEY_V5);
      localStorage.removeItem(SAVE_KEY_V4);
    } catch {
      // ignore
    }
  }
}
