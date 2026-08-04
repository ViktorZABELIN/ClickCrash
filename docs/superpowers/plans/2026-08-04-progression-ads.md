# Progression & Ads Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add three run upgrades, prestige-gated tech expansion, and a stubbed ads layer (interstitial after destroys with 90s CD, prestige watch dialog, rewarded money + four 2-minute boosts).

**Architecture:** Keep game systems pure where possible: `UpgradeManager` / `PrestigeManager` / new `BoostManager` own numbers; `AdsService` is an injectable stub; `Game` orchestrates UI modals and when to call ads. Save migrates to **v6** with `prestigeCount`, new upgrade keys, and optional boost expiry map.

**Tech Stack:** Vite + TypeScript vanilla DOM, Vitest, yarn, existing sheet/modal patterns in `shell.ts` / `Game.ts`.

## Global Constraints

- Spec: `docs/superpowers/specs/2026-08-04-progression-ads-design.md`
- Package manager: **yarn** only
- Brand: ClickCrash; creator string already in settings
- Interstitial after building destroy: **90s cooldown**
- Prestige modal copy: «Пожалуйста, посмотрите рекламу» + **Да** / **Отказаться**
- Boosts: **120s**, ×10 or +100 drones; re-watch refreshes, no stack
- No real ad SDK yet — stub only
- Exhaustive `switch` on new unions; no inline imports
- After `src/` changes: `graphify update .`
- Commit only when user asks (do not auto-commit unless requested)

## File map

| File | Role |
|------|------|
| `src/game/types.ts` | UpgradeId, TechId, SaveState v6, boost ids |
| `src/game/config/balance.ts` | CD cap, boost duration, ad CD, money reward constants |
| `src/game/config/techTree.ts` | +4 tip nodes, 3 gated branches, BRANCH_* |
| `src/game/systems/UpgradeManager.ts` | 3 new upgrades |
| `src/game/systems/DamageManager.ts` | Apply ability/scrap/boost multipliers |
| `src/game/systems/PrestigeManager.ts` | prestigeCount, branch gates |
| `src/game/systems/BoostManager.ts` | Timed boosts state |
| `src/game/systems/AdsService.ts` | Stub interstitial/rewarded |
| `src/game/systems/SaveManager.ts` | v6 migrate |
| `src/game/view/shell.ts` | Money ad btn, boost bar, prestige-ad modal |
| `src/game/view/icons.ts` | Icons for new upgrades/tech/boosts as needed |
| `src/game/Game.ts` | Wire ads, boosts, prestige dialog, destroy interstitial |
| `src/styles/main.css` | Boost bar + modal styles |
| `*.test.ts` | Cooldown, gates, boosts, upgrades |

---

### Task 1: Save v6 + types for upgrades / prestigeCount / boosts

**Files:**
- Modify: `src/game/types.ts`
- Modify: `src/game/systems/SaveManager.ts`
- Modify: `src/game/systems/SaveManager.test.ts`

**Interfaces:**
- Produces: `SaveState.version === 6`, fields `prestigeCount`, upgrades include `abilityPower|abilityCooldown|scrapBonus`, optional `boosts?: Partial<Record<BoostId, number>>` (expiry epoch ms)

- [ ] **Step 1: Extend types**

Add to `UpgradeId` / `UpgradeLevels`: `abilityPower`, `abilityCooldown`, `scrapBonus`.  
Add `BoostId = 'boostClickPower' | 'boostClickMoney' | 'boostDronePower' | 'boostDroneArmy'`.  
Extend `SaveState` with `prestigeCount: number`, `boosts?: Partial<Record<BoostId, number>>`, `version: 6`.

- [ ] **Step 2: Migrate in SaveManager**

- Add `SAVE_KEY_V6` or keep single key and bump `version` inside payload (prefer same key `clickcrash-save-v5` **or** new `clickcrash-save-v6` — use **`clickcrash-save-v6`** and read v5 as fallback).
- `normalizeSave`: v5→v6 fills `prestigeCount: 0`, new upgrades `0`, `boosts: {}`.
- Defaults in `emptyState()`.

- [ ] **Step 3: Tests**

```ts
it('migrates v5 to v6 with prestigeCount 0 and new upgrades 0', () => {
  const s = normalizeSave({ version: 5, money: 10, upgrades: { clickPower: 1 }, /* minimal */ });
  expect(s?.version).toBe(6);
  expect(s?.prestigeCount).toBe(0);
  expect(s?.upgrades.abilityPower).toBe(0);
});
```

- [ ] **Step 4: Run** `yarn test src/game/systems/SaveManager.test.ts`

---

### Task 2: Three new run upgrades

**Files:**
- Modify: `src/game/config/balance.ts` — `ABILITY_CD_REDUCTION_CAP = 0.4`, per-level amounts
- Modify: `src/game/systems/UpgradeManager.ts`
- Modify: `src/game/systems/DamageManager.ts` (or Game ability CD calc)
- Modify: `src/game/systems/UpgradeManager.test.ts` / `DamageManager.test.ts`
- Modify: `src/game/view/icons.ts` — icons for 3 ids
- Modify: `src/game/Game.ts` — ensure `resetRunStats` / load apply new fields; scrap on destroy rewards

**Interfaces:**
- Consumes: new UpgradeIds from Task 1
- Produces: `getAbilityCooldownMultiplier(): number` (≥ 0.6), ability power mult, scrap bonus mult

- [ ] **Step 1: Failing tests** for CD cap and scrap bonus application
- [ ] **Step 2: Implement upgrades + wire money rewards** (`onBuildingDestroyed` / threshold) with `(1 + scrapBonus)`
- [ ] **Step 3: Ability CD** = `baseCd * (1 - min(0.4, 0.02 * abilityCooldownLevel))`; rocket/laser % and quake mult scale with `abilityPower`
- [ ] **Step 4: `yarn test` + UI icons in cards (existing render path)**

---

### Task 3: prestigeCount + tech tips + gated branches

**Files:**
- Modify: `src/game/config/techTree.ts`
- Modify: `src/game/types.ts` — TechId, TechBranch
- Modify: `src/game/systems/PrestigeManager.ts`
- Modify: `src/game/systems/PrestigeManager.test.ts`
- Modify: `src/game/Game.ts` — increment prestigeCount on prestige; render lock copy; save/load
- Modify: `src/game/view/icons.ts` — icons for new tech ids

**Interfaces:**
- Produces: `PrestigeManager.prestigeCount`, `branchUnlocked(branch)`, `canBuyTech` checks `requiresPrestige?: number` on node **or** branch-level gate map

Suggested node field:

```ts
requiresPrestige?: number; // min prestigeCount to buy / show unlocked
```

Branch gates: abilities≥3, offline_plus≥7, mega≥15.

- [ ] **Step 1: Add +1 tip tech per existing linear branch** (4 nodes) with `requires` pointing at current tips
- [ ] **Step 2: Add three branches** with 2–3 nodes each (keep lean); costs mid/high
- [ ] **Step 3: Tests** — cannot buy gated tech when `prestigeCount` low; can after
- [ ] **Step 4: UI** — grey branch + «Откроется после N перерождений»
- [ ] **Step 5: On `doPrestige` success** — `prestigeCount += 1` (before or after applyPrestige; always once per confirm)

---

### Task 4: AdsService stub + interstitial cooldown helper

**Files:**
- Create: `src/game/systems/AdsService.ts`
- Create: `src/game/systems/AdsService.test.ts` (cooldown helper pure fn)
- Modify: `src/game/config/balance.ts` — `INTERSTITIAL_COOLDOWN_MS = 90_000`

**Interfaces:**

```ts
export type AdInterstitialReason = 'building_destroyed';
export type AdRewardedReason =
  | 'prestige'
  | 'money'
  | 'boostClickPower'
  | 'boostClickMoney'
  | 'boostDronePower'
  | 'boostDroneArmy';

export class AdsService {
  private lastInterstitialAt = 0;
  canShowInterstitial(now = Date.now()): boolean;
  showInterstitial(reason: AdInterstitialReason): Promise<void>;
  showRewarded(reason: AdRewardedReason): Promise<boolean>;
}
```

Stub: `showInterstitial` no-ops visually (or console.debug) after CD check; `showRewarded` resolves `true` after `await` microtask (tests can inject mock).

- [ ] **Step 1: Test cooldown** — second interstitial within 90s skipped (`canShowInterstitial` false)
- [ ] **Step 2: Implement stub**
- [ ] **Step 3: `yarn test` AdsService tests**

---

### Task 5: Prestige «посмотрите рекламу» modal

**Files:**
- Modify: `src/game/view/shell.ts` — modal markup ids
- Modify: `src/game/Game.ts` — intercept prestige button
- Modify: `src/styles/main.css`

**Interfaces:**
- Consumes: `AdsService.showRewarded('prestige')`
- Flow: prestige click → if `canPrestige` → open modal → Да: await rewarded then `doPrestige()`; Отказаться: `doPrestige()` immediately

- [ ] **Step 1: Add modal** with exact copy and two buttons
- [ ] **Step 2: Wire Game** — do not call `doPrestige` directly from button
- [ ] **Step 3: Manual smoke** — both paths reset run and increment prestigeCount

---

### Task 6: Interstitial after building destroy

**Files:**
- Modify: `src/game/Game.ts` — `onBuildingDestroyed`

- [ ] **Step 1: After destroy reward/VFX**, `if (ads.canShowInterstitial()) await ads.showInterstitial('building_destroyed')` (fire-and-forget OK: `void ads.showInterstitial(...)` so gameplay not blocked if stub is sync)
- [ ] **Step 2: Verify** cooldown prevents spam when destroying quickly (unit-test AdsService; manual for Game)

---

### Task 7: BoostManager + damage/economy integration

**Files:**
- Create: `src/game/systems/BoostManager.ts`
- Create: `src/game/systems/BoostManager.test.ts`
- Modify: `src/game/systems/DamageManager.ts` — read boost multipliers via injected getter or Game passes mults
- Modify: `src/game/systems/UpgradeManager.ts` — click money ×10 when boost active
- Modify: `src/game/Game.ts` — tick boosts in gameLoop; save/load boosts

**Interfaces:**

```ts
class BoostManager {
  activate(id: BoostId, now = Date.now()): void; // sets now+120_000
  isActive(id: BoostId, now = Date.now()): boolean;
  remainingMs(id: BoostId, now = Date.now()): number;
  clickDamageMultiplier(now?: number): number; // 10 or 1
  clickMoneyMultiplier(now?: number): number;
  dronePowerMultiplier(now?: number): number;
  bonusDrones(now?: number): number; // 0 or 100
  toSave(): Partial<Record<BoostId, number>>;
  fromSave(data: Partial<Record<BoostId, number>> | undefined): void;
}
```

DPS uses `(droneCount + bonusDrones) * dronePower * dronePowerMultiplier * ...`.

- [ ] **Step 1: Tests** — activate, expiry, refresh does not stack ×10×10
- [ ] **Step 2: Implement + wire Game/Damage/UpgradeManager**
- [ ] **Step 3: Clear boosts on prestige**

---

### Task 8: UI — money rewarded + boost buttons

**Files:**
- Modify: `src/game/view/shell.ts`
- Modify: `src/game/view/icons.ts`
- Modify: `src/styles/main.css`
- Modify: `src/game/Game.ts`
- Modify: `src/game/config/balance.ts` — money reward formula constants

Money grant suggestion:

```ts
function rewardedMoneyAmount(game: { cheapestUpgrade; clickMoney; buildingReward }): number {
  return Math.max(
    50,
    Math.floor(Math.max(cheapestUpgrade, clickMoney * 25, buildingReward * 0.15)),
  );
}
```

Optional **60s** cooldown between money rewards (separate from interstitial).

Boost bar: four buttons; on click → `showRewarded` → `boostManager.activate`; label shows `mm:ss` while active.

- [ ] **Step 1: Place money bonus button beside money in top-bar**
- [ ] **Step 2: Place boost bar** (above abilities or under top-bar; not over `building-area`)
- [ ] **Step 3: Wire + update timers in `gameLoop` / `updateTopBar`
- [ ] **Step 4: `yarn build` && `yarn test`**

---

### Task 9: Polish, PRD, graphify

**Files:**
- Modify: `PRD.md` — upgrades, tech gates, ads summary
- Run: `graphify update .`

- [ ] **Step 1: Update PRD sections** Upgrades / Tech / new Ads
- [ ] **Step 2: `graphify update .`**
- [ ] **Step 3: Full `yarn build` && `yarn test`**
- [ ] **Step 4: Stop for user commit/push**

---

## Manual test checklist

- [ ] Buy new upgrades; ability CD never below 60% of base
- [ ] prestigeCount unlocks branches at 3 / 7 / 15
- [ ] Destroy many buildings → interstitial at most once / 90s
- [ ] Prestige → modal → Отказаться still prestiges; Да still prestiges
- [ ] Money ad grants scaled cash
- [ ] Each boost lasts 2:00, refresh resets timer, multipliers stay ×10 / +100
- [ ] Prestige clears boosts
- [ ] Wipe progress clears save v6 fields

## Execution note

Prefer implementing **Task 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9** in order. Ads stub (4) can start in parallel after types exist, but Game wiring needs BoostManager (7) before boost UI (8).
