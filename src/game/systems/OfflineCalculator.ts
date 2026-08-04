import { OFFLINE_LIMIT_HOURS } from '../config/balance';
import type { OfflineResult } from '../types';
import type { BuildingManager } from './BuildingManager';
import type { PrestigeManager } from './PrestigeManager';
import { getRewardPhaseMultiplier } from './rewardPhases';

export function calculateOffline(params: {
  prestige: PrestigeManager;
  buildingManager: BuildingManager;
  droneDamagePerSecond: number;
  lastSeen: number;
  now?: number;
}): OfflineResult | null {
  const { prestige, buildingManager, droneDamagePerSecond, lastSeen } = params;
  const now = params.now ?? Date.now();

  if (!prestige.has('offline_core')) return null;

  const offlineMult = prestige.offlineEfficiency;
  if (offlineMult <= 0 || droneDamagePerSecond <= 0) return null;

  const diffMs = now - lastSeen;
  if (diffMs <= 0) return null;

  const limitedHours = Math.min(diffMs / (1000 * 60 * 60), OFFLINE_LIMIT_HOURS);
  const fullSeconds = Math.floor(limitedHours * 3600);
  if (fullSeconds <= 0) return null;

  const damage = droneDamagePerSecond * fullSeconds * offlineMult;
  const b = buildingManager.currentBuilding;
  const fraction = Math.min(damage / b.maxHp, 1);
  const incomeMult = 1 + prestige.incomeBonus;
  const phaseMult = getRewardPhaseMultiplier(Math.max(0, 1 - fraction));
  const reward = b.reward * fraction * phaseMult * incomeMult * offlineMult;

  return { damage, fraction, reward };
}
