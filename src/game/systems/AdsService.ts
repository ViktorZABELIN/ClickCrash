import { INTERSTITIAL_COOLDOWN_MS, MONEY_REWARD_COOLDOWN_MS } from '../config/balance';

export type AdInterstitialReason = 'building_destroyed';

export type AdRewardedReason =
  | 'prestige'
  | 'money'
  | 'boostClickPower'
  | 'boostClickMoney'
  | 'boostDronePower'
  | 'boostDroneArmy';

/** Stub ads layer — swap for a real SDK later. */
export class AdsService {
  private lastInterstitialAt = 0;
  private lastMoneyRewardAt = 0;

  canShowInterstitial(now = Date.now()): boolean {
    return now - this.lastInterstitialAt >= INTERSTITIAL_COOLDOWN_MS;
  }

  canShowMoneyReward(now = Date.now()): boolean {
    return now - this.lastMoneyRewardAt >= MONEY_REWARD_COOLDOWN_MS;
  }

  moneyRewardRemainingMs(now = Date.now()): number {
    return Math.max(0, MONEY_REWARD_COOLDOWN_MS - (now - this.lastMoneyRewardAt));
  }

  async showInterstitial(_reason: AdInterstitialReason, now = Date.now()): Promise<boolean> {
    if (!this.canShowInterstitial(now)) return false;
    this.lastInterstitialAt = now;
    // Stub: pretend interstitial shown
    return true;
  }

  async showRewarded(reason: AdRewardedReason, now = Date.now()): Promise<boolean> {
    if (reason === 'money') {
      if (!this.canShowMoneyReward(now)) return false;
      this.lastMoneyRewardAt = now;
    }
    // Stub: always completed
    return true;
  }
}
