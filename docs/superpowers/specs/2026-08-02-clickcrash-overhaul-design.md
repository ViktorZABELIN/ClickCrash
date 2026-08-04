# ClickCrash Overhaul Design

Date: 2026-08-02  
Status: Approved

## Goal

Stabilize and expand ClickCrash: fix economy/offline/lifecycle bugs, replace React with Vite + TypeScript + vanilla DOM, add hybrid building progression, working tech prerequisites, medium VFX, and Vitest coverage for core systems.

## Locked decisions

| Topic | Choice |
|---|---|
| Scope | Fixes + architecture + content/balance |
| Stack | Remove React; Vite + TypeScript + vanilla DOM |
| Buildings | 9 named + infinite procedural tail |
| Offline Core | No tech → no offline; with tech → 70% efficiency, 3h cap |
| Prestige unlock | `buildingIndex >= 7` OR `totalEarned >= 2_000_000` |
| Tech tree | ~13 nodes, real effects, linear `requires` per branch; Ultimate also needs ≥6 purchased |
| Visual | Medium juice (VFX/CSS/mobile); no audio; no building sprites |
| Tests | Vitest on core |
| Save | `clickcrash-save-v5`, migrate from `demolition-clicker-save-v4` |
| Delivery | Layered Approach 2 (P1→P4) |
| Brand | ClickCrash |

## Architecture

```
src/
  main.ts
  app.ts
  game/
    Game.ts
    config/          # buildings, techTree, balance
    systems/         # Economy, Building, Damage, Upgrade, Idle, Prestige, Abilities, Offline, Save
    view/            # TopBar, BuildingView, Upgrades, TechTree, Abilities, Modal, Vfx
  styles/main.css
```

Rules:
- `systems/*` have no `document` access (unit-testable).
- `view/*` owns DOM only.
- `Game.dispose()` stops rAF and removes listeners.
- Input flows only through Game methods.

## Phases

1. **P1** — Money UI, offline gate/0.7, dispose lifecycle on current code.
2. **P2** — Vanilla + TS + module split, behavior parity with P1.
3. **P3** — 9 buildings + procedural, prestige OR unlock, tech prereqs, save v5, PRD numbers.
4. **P4** — Mobile/VFX polish, Vitest suite, graphify update.

## Out of scope

Audio, building sprites, Playwright E2E, backend/leaderboards, analytics.

## Acceptance

- No React dependency; TS vanilla game runs.
- Money/offline/double-loop bugs fixed.
- Named+procedural progression; prestige OR rule.
- Tech prereqs and real effects.
- Vitest green; `yarn build` ok; mobile playable.
- This design doc and PRD present in repo.
