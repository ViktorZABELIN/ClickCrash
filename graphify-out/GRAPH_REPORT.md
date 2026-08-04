# Graph Report - ClickCrash  (2026-08-04)

## Corpus Check
- 43 files · ~16,497 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 418 nodes · 790 edges · 20 communities (17 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.5)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b6ae22c6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Game
- package.json
- icons.ts
- UpgradeManager.ts
- ClickCrash — Product Requirements
- Game.ts
- compilerOptions
- BuildingManager
- PrestigeManager
- ClickCrash — Progression & Ads Design
- SaveManager.ts
- ClickCrash Overhaul Design
- ClickCrash Overhaul Implementation Plan
- ClickCrash — Mobile Shell UI Spec (вариант B)
- Feedback
- buildingsSvg.ts
- File map
- AdsService.ts
- BoostManager

## God Nodes (most connected - your core abstractions)
1. `Game` - 52 edges
2. `PrestigeManager` - 29 edges
3. `ClickCrash — Mobile Shell UI Spec (вариант B)` - 17 edges
4. `BuildingManager` - 16 edges
5. `ClickCrash — Product Requirements` - 15 edges
6. `BoostManager` - 14 edges
7. `DamageManager` - 14 edges
8. `UpgradeManager` - 13 edges
9. `BoostId` - 12 edges
10. `Vfx` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Game` --references--> `BuildingManager`  [EXTRACTED]
  src/game/Game.ts → src/game/systems/BuildingManager.ts
- `Game` --references--> `Feedback`  [EXTRACTED]
  src/game/Game.ts → src/game/systems/Feedback.ts
- `Game` --references--> `IdleManager`  [EXTRACTED]
  src/game/Game.ts → src/game/systems/IdleManager.ts
- `Game` --references--> `AbilityId`  [EXTRACTED]
  src/game/Game.ts → src/game/types.ts
- `Game` --references--> `Vfx`  [EXTRACTED]
  src/game/Game.ts → src/game/view/Vfx.ts

## Import Cycles
- None detected.

## Communities (20 total, 3 thin omitted)

### Community 0 - "Game"
Cohesion: 0.11
Nodes (5): Game, formatNumber(), formatScaled(), formatTechPointsLabel(), withTechIcon()

### Community 1 - "package.json"
Cohesion: 0.11
Nodes (18): devDependencies, typescript, vite, vitest, name, packageManager, private, scripts (+10 more)

### Community 2 - "icons.ts"
Cohesion: 0.08
Nodes (24): startApp(), ABILITY_ICONS, abilityIcon(), cardIcon(), getTechIcon(), getUpgradeIcon(), icon(), ICON_DRONE (+16 more)

### Community 3 - "UpgradeManager.ts"
Cohesion: 0.08
Nodes (15): ABILITY_CD_REDUCTION_CAP, ABILITY_CD_REDUCTION_PER_LEVEL, ABILITY_POWER_PER_LEVEL, BASE_CLICK_MONEY, BASE_CRIT_CHANCE, BASE_CRIT_MULTIPLIER, SCRAP_BONUS_PER_LEVEL, BoostSnapshot (+7 more)

### Community 4 - "ClickCrash — Product Requirements"
Cohesion: 0.08
Nodes (24): Abilities, Active, Ads (stub), Branch tips (+1 each), Branding, Buildings, ClickCrash — Product Requirements, Core loop (+16 more)

### Community 5 - "Game.ts"
Cohesion: 0.10
Nodes (35): ABILITIES, AUTOSAVE_MS, BASE_BUILDING_HP, BLOCKS_COUNT, BOOST_CLICK_MULT, BOOST_DRONE_ARMY, BOOST_DURATION_MS, BRANCH_PRESTIGE_GATES (+27 more)

### Community 6 - "compilerOptions"
Cohesion: 0.10
Nodes (19): DOM, DOM.Iterable, ES2022, src, vite/client, vite.config.ts, vitest/globals, compilerOptions (+11 more)

### Community 10 - "ClickCrash — Progression & Ads Design"
Cohesion: 0.10
Nodes (19): 1. Run upgrades (extend), 2.1 Prestige count, 2.2 Extend existing branches (+1 node each), 2.3 Prestige-gated branches, 2. Tech tree, 3.1 `AdsService`, 3.2 Interstitial — after building destroyed, 3.3 Prestige confirm + optional ad (+11 more)

### Community 11 - "SaveManager.ts"
Cohesion: 0.20
Nodes (12): DEFAULT_UPGRADES, isTechId(), migrateToV6(), migrateV4ToV5(), normalizeSave(), parseBoosts(), parseUpgrades(), SAVE_KEY_V4 (+4 more)

### Community 12 - "ClickCrash Overhaul Design"
Cohesion: 0.25
Nodes (7): Acceptance, Architecture, ClickCrash Overhaul Design, Goal, Locked decisions, Out of scope, Phases

### Community 13 - "ClickCrash Overhaul Implementation Plan"
Cohesion: 0.50
Nodes (3): ClickCrash Overhaul Implementation Plan, Global Constraints, Tasks

### Community 14 - "ClickCrash — Mobile Shell UI Spec (вариант B)"
Cohesion: 0.08
Nodes (23): Abilities row, Acceptance criteria, Approval, BottomNav, Building block, ClickCrash — Mobile Shell UI Spec (вариант B), DOM ids (сохранить), Goal (+15 more)

### Community 15 - "Feedback"
Cohesion: 0.18
Nodes (5): Feedback, DEFAULTS, SETTINGS_KEY, SettingsManager, SettingsState

### Community 16 - "buildingsSvg.ts"
Cohesion: 0.47
Nodes (5): BUILDINGS, getBuildingMarkup(), PROC_PALETTES, proceduralStyle(), wrap()

### Community 17 - "File map"
Cohesion: 0.13
Nodes (14): Execution note, File map, Global Constraints, Manual test checklist, Progression & Ads Implementation Plan, Task 1: Save v6 + types for upgrades / prestigeCount / boosts, Task 2: Three new run upgrades, Task 3: prestigeCount + tech tips + gated branches (+6 more)

### Community 18 - "AdsService.ts"
Cohesion: 0.23
Nodes (5): INTERSTITIAL_COOLDOWN_MS, MONEY_REWARD_COOLDOWN_MS, AdInterstitialReason, AdRewardedReason, AdsService

## Knowledge Gaps
- **123 isolated node(s):** `name`, `version`, `private`, `type`, `dev` (+118 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Game` connect `Game` to `BuildingManager`, `icons.ts`, `Game.ts`, `Feedback`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Why does `PrestigeManager` connect `PrestigeManager` to `UpgradeManager.ts`, `Game.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Why does `BuildingManager` connect `BuildingManager` to `Game`, `Game.ts`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _123 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Game` be split into smaller, more focused modules?**
  _Cohesion score 0.11450980392156863 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `icons.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07564102564102564 - nodes in this community are weakly interconnected._