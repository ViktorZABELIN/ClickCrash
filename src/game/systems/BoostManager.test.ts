import { describe, expect, it } from 'vitest';
import { BOOST_DURATION_MS } from '../config/balance';
import { BoostManager } from './BoostManager';

describe('BoostManager', () => {
  it('activates ×10 without stacking on refresh', () => {
    const b = new BoostManager();
    const t0 = 1_000_000;
    b.activate('boostClickPower', t0);
    expect(b.clickDamageMultiplier(t0 + 1_000)).toBe(10);
    b.activate('boostClickPower', t0 + 30_000);
    expect(b.clickDamageMultiplier(t0 + 31_000)).toBe(10);
    expect(b.remainingMs('boostClickPower', t0 + 30_000)).toBe(BOOST_DURATION_MS);
  });

  it('expires after duration', () => {
    const b = new BoostManager();
    const t0 = 1_000_000;
    b.activate('boostDroneArmy', t0);
    expect(b.bonusDrones(t0 + 1_000)).toBe(100);
    expect(b.bonusDrones(t0 + BOOST_DURATION_MS + 1)).toBe(0);
  });
});
