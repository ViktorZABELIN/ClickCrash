import { describe, expect, it } from 'vitest';
import { BASE_CLICK_MONEY } from '../config/balance';
import { DamageManager } from './DamageManager';
import { EconomyManager } from './EconomyManager';
import { PrestigeManager } from './PrestigeManager';
import { UpgradeManager } from './UpgradeManager';

describe('UpgradeManager click money', () => {
  it('starts at BASE_CLICK_MONEY and grows with upgrade level', () => {
    const economy = new EconomyManager();
    const prestige = new PrestigeManager();
    const damage = new DamageManager(prestige);
    const upgrades = new UpgradeManager(economy, damage);

    expect(upgrades.getClickMoney()).toBe(BASE_CLICK_MONEY);

    upgrades.upgrades.clickMoney = 3;
    expect(upgrades.getClickMoney()).toBe(BASE_CLICK_MONEY + 3);
  });

  it('buys clickMoney upgrade when affordable', () => {
    const economy = new EconomyManager();
    economy.add(1000);
    const prestige = new PrestigeManager();
    const damage = new DamageManager(prestige);
    const upgrades = new UpgradeManager(economy, damage);

    expect(upgrades.tryBuy('clickMoney')).toBe(true);
    expect(upgrades.upgrades.clickMoney).toBe(1);
    expect(upgrades.getClickMoney()).toBe(BASE_CLICK_MONEY + 1);
  });

  it('caps ability cooldown reduction at 40%', () => {
    const economy = new EconomyManager();
    const prestige = new PrestigeManager();
    const damage = new DamageManager(prestige);
    const upgrades = new UpgradeManager(economy, damage);
    upgrades.upgrades.abilityCooldown = 100;
    expect(upgrades.getAbilityCooldownMultiplier()).toBe(0.6);
  });
});
