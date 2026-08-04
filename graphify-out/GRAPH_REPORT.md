# Graph Report - ClickCrash  (2026-08-04)

## Corpus Check
- 31 files · ~6,912 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 235 nodes · 461 edges · 14 communities (12 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.5)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6eb44473`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Game
- package.json
- Vfx
- DamageManager
- ClickCrash — Product Requirements
- Game.ts
- compilerOptions
- BuildingManager
- PrestigeManager
- buildings.ts
- SaveManager.ts
- ClickCrash Overhaul Design
- ClickCrash Overhaul Implementation Plan

## God Nodes (most connected - your core abstractions)
1. `Game` - 33 edges
2. `PrestigeManager` - 22 edges
3. `BuildingManager` - 16 edges
4. `ClickCrash — Product Requirements` - 14 edges
5. `DamageManager` - 13 edges
6. `Vfx` - 12 edges
7. `compilerOptions` - 11 edges
8. `EconomyManager` - 9 edges
9. `UpgradeManager` - 9 edges
10. `Building` - 8 edges

## Surprising Connections (you probably didn't know these)
- `Game` --references--> `BuildingManager`  [EXTRACTED]
  src/game/Game.ts → src/game/systems/BuildingManager.ts
- `Game` --references--> `IdleManager`  [EXTRACTED]
  src/game/Game.ts → src/game/systems/IdleManager.ts
- `Game` --references--> `Vfx`  [EXTRACTED]
  src/game/Game.ts → src/game/view/Vfx.ts
- `UpgradeConfig` --references--> `UpgradeId`  [EXTRACTED]
  src/game/systems/UpgradeManager.ts → src/game/types.ts
- `startApp()` --calls--> `mountShell()`  [EXTRACTED]
  src/app.ts → src/game/view/shell.ts

## Import Cycles
- None detected.

## Communities (14 total, 2 thin omitted)

### Community 0 - "Game"
Cohesion: 0.20
Nodes (3): Game, formatNumber(), AbilityId

### Community 1 - "package.json"
Cohesion: 0.11
Nodes (18): devDependencies, typescript, vite, vitest, name, packageManager, private, scripts (+10 more)

### Community 2 - "Vfx"
Cohesion: 0.14
Nodes (6): startApp(), GameDom, mountShell(), requireEl(), Vfx, host

### Community 3 - "DamageManager"
Cohesion: 0.12
Nodes (9): BASE_CLICK_MONEY, BASE_CRIT_CHANCE, BASE_CRIT_MULTIPLIER, DamageManager, EconomyManager, UpgradeConfig, UpgradeManager, UpgradeId (+1 more)

### Community 4 - "ClickCrash — Product Requirements"
Cohesion: 0.09
Nodes (21): Abilities, Active, Branding, Buildings, ClickCrash — Product Requirements, Core loop, Drone, Economy (+13 more)

### Community 5 - "Game.ts"
Cohesion: 0.15
Nodes (20): ABILITIES, AUTOSAVE_MS, BLOCKS_COUNT, OFFLINE_EFFICIENCY, OFFLINE_LIMIT_HOURS, PRESTIGE_BUILDING_INDEX, PRESTIGE_DIVISOR, PRESTIGE_EARNED_THRESHOLD (+12 more)

### Community 6 - "compilerOptions"
Cohesion: 0.10
Nodes (19): DOM, DOM.Iterable, ES2022, src, vite/client, vite.config.ts, vitest/globals, compilerOptions (+11 more)

### Community 10 - "buildings.ts"
Cohesion: 0.24
Nodes (9): BASE_BUILDING_HP, HP_SCALE, REWARD_RATIO, formatBuildingProgress(), getBuilding(), NAMED_BUILDING_COUNT, NAMED_BUILDING_NAMES, slugify() (+1 more)

### Community 11 - "SaveManager.ts"
Cohesion: 0.27
Nodes (8): DEFAULT_UPGRADES, isTechId(), migrateV4ToV5(), normalizeSave(), SAVE_KEY_V4, SAVE_KEY_V5, SaveManager, SaveState

### Community 12 - "ClickCrash Overhaul Design"
Cohesion: 0.25
Nodes (7): Acceptance, Architecture, ClickCrash Overhaul Design, Goal, Locked decisions, Out of scope, Phases

### Community 13 - "ClickCrash Overhaul Implementation Plan"
Cohesion: 0.50
Nodes (3): ClickCrash Overhaul Implementation Plan, Global Constraints, Tasks

## Knowledge Gaps
- **61 isolated node(s):** `name`, `version`, `private`, `type`, `dev` (+56 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Game` connect `Game` to `BuildingManager`, `Vfx`, `Game.ts`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Why does `PrestigeManager` connect `PrestigeManager` to `DamageManager`, `Game.ts`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Why does `BuildingManager` connect `BuildingManager` to `Game`, `buildings.ts`, `Game.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _61 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `Vfx` be split into smaller, more focused modules?**
  _Cohesion score 0.14035087719298245 - nodes in this community are weakly interconnected._
- **Should `DamageManager` be split into smaller, more focused modules?**
  _Cohesion score 0.1225071225071225 - nodes in this community are weakly interconnected._