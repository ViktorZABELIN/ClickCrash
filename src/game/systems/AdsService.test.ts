import { describe, expect, it } from 'vitest';
import { INTERSTITIAL_COOLDOWN_MS } from '../config/balance';
import { AdsService } from './AdsService';

describe('AdsService', () => {
  it('blocks interstitial within 90s cooldown', async () => {
    const ads = new AdsService();
    const t0 = 1_000_000;
    expect(await ads.showInterstitial('building_destroyed', t0)).toBe(true);
    expect(ads.canShowInterstitial(t0 + 1_000)).toBe(false);
    expect(await ads.showInterstitial('building_destroyed', t0 + 1_000)).toBe(false);
    expect(ads.canShowInterstitial(t0 + INTERSTITIAL_COOLDOWN_MS)).toBe(true);
  });

  it('rewarded prestige always succeeds in stub', async () => {
    const ads = new AdsService();
    expect(await ads.showRewarded('prestige')).toBe(true);
  });
});
