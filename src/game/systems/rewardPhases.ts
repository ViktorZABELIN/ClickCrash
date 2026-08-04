import { REWARD_PHASES } from '../config/balance';

export function getRewardPhaseMultiplier(hpFraction: number): number {
  for (const p of REWARD_PHASES) {
    if (hpFraction >= p.min && hpFraction < p.max) return p.mult;
  }
  if (hpFraction >= 1) return REWARD_PHASES[0].mult;
  return REWARD_PHASES[REWARD_PHASES.length - 1].mult;
}
