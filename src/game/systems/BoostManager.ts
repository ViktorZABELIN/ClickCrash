import {
  BOOST_CLICK_MULT,
  BOOST_DRONE_ARMY,
  BOOST_DURATION_MS,
} from '../config/balance';
import type { BoostId } from '../types';

export class BoostManager {
  /** expiry timestamp ms per boost */
  private until: Partial<Record<BoostId, number>> = {};

  activate(id: BoostId, now = Date.now()): void {
    this.until[id] = now + BOOST_DURATION_MS;
  }

  clear(): void {
    this.until = {};
  }

  isActive(id: BoostId, now = Date.now()): boolean {
    const t = this.until[id];
    return typeof t === 'number' && t > now;
  }

  remainingMs(id: BoostId, now = Date.now()): number {
    const t = this.until[id];
    if (typeof t !== 'number') return 0;
    return Math.max(0, t - now);
  }

  clickDamageMultiplier(now = Date.now()): number {
    return this.isActive('boostClickPower', now) ? BOOST_CLICK_MULT : 1;
  }

  clickMoneyMultiplier(now = Date.now()): number {
    return this.isActive('boostClickMoney', now) ? BOOST_CLICK_MULT : 1;
  }

  dronePowerMultiplier(now = Date.now()): number {
    return this.isActive('boostDronePower', now) ? BOOST_CLICK_MULT : 1;
  }

  bonusDrones(now = Date.now()): number {
    return this.isActive('boostDroneArmy', now) ? BOOST_DRONE_ARMY : 0;
  }

  toSave(now = Date.now()): Partial<Record<BoostId, number>> {
    const out: Partial<Record<BoostId, number>> = {};
    for (const [id, expiry] of Object.entries(this.until) as Array<[BoostId, number]>) {
      if (expiry > now) out[id] = expiry;
    }
    return out;
  }

  fromSave(data: Partial<Record<BoostId, number>> | undefined, now = Date.now()): void {
    this.until = {};
    if (!data) return;
    for (const [id, expiry] of Object.entries(data) as Array<[BoostId, number]>) {
      if (typeof expiry === 'number' && expiry > now) this.until[id] = expiry;
    }
  }
}
