# ClickCrash Overhaul Implementation Plan

> **For agentic workers:** Use task-by-task execution with verification after each phase.

**Goal:** Ship ClickCrash as Vite + TypeScript + vanilla DOM with fixed economy/offline, hybrid buildings, tech prereqs, Vitest, and medium VFX.

**Architecture:** `systems/*` pure logic, `view/*` DOM, `Game.ts` orchestrator with `dispose()`.

**Tech Stack:** Vite 7, TypeScript 5, Vitest 3, yarn.

## Global Constraints

- Brand name: ClickCrash
- No React
- Offline only with `offline_core` at 0.7 efficiency, 3h cap
- Prestige unlock: index >= 7 OR totalEarned >= 2_000_000
- Save key: `clickcrash-save-v5` with v4 migration
- Tests: Vitest unit tests on core only

## Tasks

- [x] Design spec + PRD
- [x] P1 bugfixes (money/offline/dispose) on legacy path (superseded by rewrite)
- [x] P2 vanilla + TS modules
- [x] P3 content/balance/tech/save v5
- [x] P4 VFX/mobile + Vitest + graphify update
