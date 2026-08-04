# ClickCrash — Product Requirements

## Pitch

Browser demolition clicker: smash buildings for money, buy upgrades/drones/abilities, prestige into a tech tree, idle with drones (and gated offline progress).

## Session goals

| Milestone | Target |
|---|---|
| First prestige | ~10–15 minutes of active play |
| Feel of progress | New named building every few minutes early; infinite tail after #9 |
| Prestige loop | Reset run power, keep tech points and purchased tech |

## Branding

- Product name: **ClickCrash**
- `package.json` name / HTML title: ClickCrash

## Core loop

1. Click building → deal damage + earn click money → floating numbers / shake.
2. Spend money on click power, click money, drones, crit.
3. Use abilities on cooldown.
4. Destroy building → reward → next building.
5. Unlock prestige → spend tech points on permanent tree.
6. With Offline Core, claim offline damage/reward on return.

## Buildings

### Named (indices 0–8)

| Index | Name | Notes |
|---|---|---|
| 0 | Сарай | Start |
| 1 | Дом | |
| 2 | Башня | |
| 3 | Небоскрёб | |
| 4 | Дворец | |
| 5 | Завод | |
| 6 | Крепость | |
| 7 | Цитадель | Prestige building threshold |
| 8 | Мегаполис | Last named |

### Procedural (index ≥ 9)

- Name: `Здание {index + 1}`
- `maxHp = round(1000 * HP_SCALE^index)` with `HP_SCALE = 3.2`
- `reward = round(maxHp * REWARD_RATIO)` with `REWARD_RATIO = 0.5`

Destroying any building advances to the next (including procedural). No soft-lock on the last named building.

## Economy

- Displayed money = actual `economy.money` (income bonus applies only when earning).
- Click money: `BASE_CLICK_MONEY (1) + clickMoney level` per click (including auto-clicker).
- Income bonus from Scrap Recycling: `+20%` on destruction/threshold money rewards (not on click money).
- Reward phase multipliers by remaining HP fraction:
  - 80–100%: ×1.0
  - 60–80%: ×1.1
  - 40–60%: ×1.2
  - 20–40%: ×1.3
  - 0–20%: ×1.5

## Upgrades (run)

| Id | Effect | Base price curve |
|---|---|---|
| clickPower | +1 click level | `10 * 1.6^level` |
| clickMoney | +1 money per click | `15 * 1.65^level` |
| drones | +1 drone | `50 * 1.7^level` |
| dronePower | +1 drone power | `100 * 1.8^level` |
| abilityPower | +5% ability power | `200 * 1.85^level` |
| abilityCooldown | −2% ability CD (cap −40%) | `250 * 1.9^level` |
| scrapBonus | +5% destroy/threshold money | `180 * 1.8^level` |
| critChance | +1% crit | `500 * 2^level` |
| critDamage | +0.5× crit mult | `800 * 2^level` |

## Abilities

| Id | Effect | Cooldown |
|---|---|---|
| rocket | 10% current building max HP | 60s |
| quake | ×2 damage for 5s | 90s |
| laser | 15% current building max HP | 50s |

Laser is weaker than the old 20%/45s version so rocket stays the burst option and laser is reliable mid burst.

## Prestige

- Unlock if `buildingIndex >= 7` **OR** `totalEarned >= 2_000_000`.
- Tech gained: `floor(totalEarned / 500_000)` (linear: 500K → 1, 1.5M → 3); `prestige_amplifier` tech → ×1.25.
- On prestige: reset money, totalEarned, building, run upgrades, boosts; keep techPoints, purchasedTech, increment `prestigeCount`.
- Prestige button opens optional ad dialog (Да / Отказаться); both paths complete prestige.

## Ads (stub)

- Interstitial after building destroy, **90s** global cooldown.
- Rewarded: money button (top bar), prestige ask, timed boosts (×10 click / click money / drone power, +100 drones for 2 min).
- Save key: `clickcrash-save-v6` (migrates v4/v5).

## Tech tree

Branches are linear via `requires`.

### Active
1. `reinforced_tools` (1) — +20% click damage  
2. `destructive_strike` (3, requires reinforced_tools) — 5% chance 8× click  
3. `emergency_drone` (6, requires destructive_strike) — 5% chance support drone 20s at 50% DPS  

### Drone
1. `improved_drones` (1) — +25% drone damage  
2. `combat_algorithms` (4, requires improved_drones) — drones 5% chance 5×  
3. `offline_core` (7, requires combat_algorithms) — offline at 70% efficiency  

### Economy
1. `scrap_recycling` (2) — +20% money from destruction  
2. `demolition_contracts` (5, requires scrap_recycling) — on advance: +10% of building reward  
3. `golden_debris` (8, requires demolition_contracts) — 5% chance 3× destroy money  

### QoL
1. `auto_clicker` (3) — 5 auto-clicks/sec  
2. `auto_abilities` (6, requires auto_clicker) — fire ready abilities  
3. `smart_upgrade` (9, requires auto_abilities) — buy cheapest upgrade every 3s  

### Ultimate
1. `orbital_strike` (12) — every 30s deal 5% building HP; requires ≥6 purchased techs (no linear prior in branch)

### Branch tips (+1 each)
- active: `precision_demolition` — +15% click  
- drone: `swarm_protocol` — +20% drones  
- economy: `bulk_contracts` — +15% destroy money  
- qol: `overclock` — smart upgrades every 2s  

### Prestige-gated
- `abilities` at ≥3 prestiges  
- `offline_plus` at ≥7  
- `mega` at ≥15

## Offline

- Without `offline_core`: no offline damage/reward modal.
- With `offline_core`: efficiency **0.7**, time capped at **3 hours**.
- Reward claimed only via modal button.

## Save

- Key: `clickcrash-save-v5`
- Migrate readable fields from `demolition-clicker-save-v4`
- Corrupt JSON → fresh run + console warn
- Autosave every 10s

## Non-goals (this iteration)

Audio, sprites, E2E Playwright, multiplayer/leaderboards.
