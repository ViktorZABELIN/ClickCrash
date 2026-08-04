# ClickCrash — Progression & Ads Design

Date: 2026-08-04  
Status: approved for planning  
Package manager: yarn  
Brand: ClickCrash · creator: The Game Bay

## Goals

1. Enrich **run upgrades** without replacing the existing six.
2. Extend the **tech tree** slightly and unlock **extra branches by prestige count**.
3. Add an **ads + temporary boosts** layer: interstitials at natural pauses, rewarded for money and timed multipliers.

## Non-goals

- Real ad SDK integration in this iteration (stub/`AdsService` only; swap later).
- Removing existing upgrades or tech nodes.
- Rewarded “skip prestige” that breaks economy permanently.
- Ads mid-click / mid-ability animation.

---

## 1. Run upgrades (extend)

Keep: `clickPower`, `clickMoney`, `drones`, `dronePower`, `critChance`, `critDamage`.

Add:

| Id | Name (UI) | Effect | Notes |
|----|-----------|--------|-------|
| `abilityPower` | Сила способностей | +5% per level to rocket/laser HP% and quake multiplier contribution | Soft scale; define caps in balance |
| `abilityCooldown` | Перезарядка способностей | −2% ability CD per level | Hard cap **−40%** total vs base CD |
| `scrapBonus` | Лом | +5% per level to destruction/threshold money (not click money) | Stacks additively with tech income where applicable |

Pricing: same family as mid/late run upgrades (between dronePower and crit curves). Exact formulas in implementation plan / `balance.ts`.

Save: extend `UpgradeLevels` + migrate missing keys to `0` in `SaveManager` (no version bump required if normalize fills defaults; prefer **save v6** if any field is ambiguous).

---

## 2. Tech tree

### 2.1 Prestige count

- Persist `prestigeCount: number` on save (increment on each successful prestige).
- Display optional later; required for unlock gates.

### 2.2 Extend existing branches (+1 node each)

Append one node to: active, drone, economy, qol (linear `requires` last node). Effects should be meaningful but not obsolete new branches:

- Active: further click/support synergy  
- Drone: offline efficiency bump **or** drone damage (not a second offline unlock)  
- Economy: income / destroy money  
- QoL: smarter automation or ability assist  

Exact ids/costs locked in implementation plan; costs higher than current branch tips.

### 2.3 Prestige-gated branches

| Gate | Branch id | Theme |
|------|-----------|--------|
| `prestigeCount >= 3` | `abilities` | Permanent ability power/CD; optional small 4th tool later |
| `prestigeCount >= 7` | `offline_plus` | Longer offline cap and/or higher efficiency; optional auto-claim |
| `prestigeCount >= 15` | `mega` | Prestige-point multiplier; stronger ultimate-style nodes |

UI:

- Locked branches visible, greyed.
- Lock copy: `Откроется после N перерождений` (show remaining).
- `canBuyTech` must also check branch gate.

Ultimate branch (`orbital_strike`) stays; new branches listed after existing in `BRANCH_ORDER`.

---

## 3. Ads & boosts

### 3.1 `AdsService`

```ts
interface AdsService {
  showInterstitial(reason: AdInterstitialReason): Promise<void>;
  showRewarded(reason: AdRewardedReason): Promise<boolean>; // true = completed
}
```

- **Stub**: resolves after short delay / fake modal in dev; always “success” for rewarded unless testing decline paths.
- Production SDK later behind same interface.
- Respect settings later if “ads” toggle added; not required now.

### 3.2 Interstitial — after building destroyed

- Trigger on building destroy (advance to next).
- **Cooldown: 90 seconds** between interstitials of this type (global interstitial cooldown shared with other interstitials unless noted).
- If on cooldown: skip silently (gameplay continues).

### 3.3 Prestige confirm + optional ad

On **Перерождение** click (when prestige allowed):

1. Open modal:  
   **«Пожалуйста, посмотрите рекламу»**  
   Buttons: **Да** | **Отказаться**
2. **Да** → `showRewarded('prestige')` (or interstitial if rewarded unavailable) → then run prestige flow.  
3. **Отказаться** → run prestige flow immediately, no ad reward.  
4. No extra currency for watching unless we later add a small bonus; v1 = courtesy ask only (completion still proceeds to prestige either way).

### 3.4 Rewarded — money button

- Button in **top-bar next to money**.
- On success: grant money scaled to progression, e.g.  
  `max( current cheapest upgrade price, clickMoney * K, building.reward * F )`  
  with sane min/max clamps (exact constants in plan).
- While reward unavailable / cooldown: disable or show short CD (optional 60s between money rewards).

### 3.5 Rewarded — timed boosts (2 minutes)

Buttons (boost bar near play UI or under top-bar; must not block building click target):

| Boost id | Effect for 120s |
|----------|-----------------|
| `boostClickPower` | ×10 click damage |
| `boostClickMoney` | ×10 click money |
| `boostDronePower` | ×10 drone power (in DPS formula) |
| `boostDroneArmy` | +100 drones (count) |

Rules:

- Each requires successful rewarded ad.
- Active boost shows remaining time on its button.
- Re-watch **refreshes** duration to 120s; does **not** stack multipliers (still ×10, not ×100).
- Boosts are run-state; cleared on prestige (and wipe). Persist across refresh optional (nice-to-have); v1 may be session-only if save complexity is high — prefer persist `boostsUntil` map in save if cheap.

### 3.6 Frequency / UX constraints

- Never show interstitial during pointer-down click resolution mid-frame; queue after destroy VFX start is OK.
- Shared interstitial cooldown **90s** (building destroy + any other interstitial).
- Prestige dialog is always shown when pressing prestige (not gated by 90s); the ad inside is optional.
- No ads on ability press or sheet open.

---

## 4. UI / copy

- Money rewarded button: clear affordance (e.g. play/ad icon + «+» or «бонус»).
- Boost buttons: short labels + timer `1:42`.
- Prestige modal copy exactly: request to watch + Да / Отказаться.
- Tech lock: перерождения count.

---

## 5. Testing

- Unit: upgrade apply + CD cap; prestigeCount gate; boost multipliers; interstitial cooldown helper.
- Manual: destroy buildings → ad only every ≥90s; prestige Да/Отказаться; each boost timer; money reward.

## 6. Rollout order

1. Upgrades (+ save fields)  
2. prestigeCount + tech extensions/gates  
3. AdsService stub + interstitial/prestige modal  
4. Money rewarded + boost bar  

---

## Spec self-review

- No TBD placeholders for product decisions; numeric formulas deferred to plan with named constants.
- Interstitial after every building **with 90s cooldown** — explicit.
- Prestige ad is optional via Отказаться.
- Boosts non-stacking refresh — explicit.
- Save migration: new upgrade keys + prestigeCount + optional boosts.
