# Graph Report - ClickCrash  (2026-08-05)

## Corpus Check
- 53 files · ~34,883 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 644 nodes · 1006 edges · 48 communities (45 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.5)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `44d7d75e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Game
- package.json
- icons.ts
- UpgradeManager
- ClickCrash — Product Requirements
- Game.ts
- compilerOptions
- Требования к игре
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
- Оперирование игрой
- SDK для Unity
- Размещение игры
- SDK
- Загрузка игры
- Инап-покупки SDK
- Данные игрока
- Модерация
- Асинхронный мультиплеер
- Инап-покупки (монетизация)
- Сотрудничество с самозанятыми
- Подключение и использование
- Аккаунт разработчика
- Реклама (монетизация)
- Тестирование
- Загрузка игры и разметка геймплея
- Заполнение черновика
- События SDK
- Yandex Games SDK reference
- Browser / HTML5 games (vanilla JS, Phaser, PixiJS, Construct 3)
- Yandex Games — rules & requirements (read the LIVE pages first)
- yandex-games-dev — an AI skill for building Yandex Games
- Godot 4 — Web export + Yandex Games SDK
- Publishing on Yandex Games — console, localization, monetization
- Unity — WebGL build + Yandex Games SDK
- Building games for Yandex Games (Я.Игры)
- Пример SDK
- ya-sdk.js

## God Nodes (most connected - your core abstractions)
1. `Game` - 52 edges
2. `PrestigeManager` - 29 edges
3. `SDK` - 19 edges
4. `ClickCrash — Mobile Shell UI Spec (вариант B)` - 17 edges
5. `BuildingManager` - 16 edges
6. `ClickCrash — Product Requirements` - 15 edges
7. `Размещение игры` - 15 edges
8. `BoostManager` - 14 edges
9. `DamageManager` - 14 edges
10. `UpgradeManager` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Game` --references--> `BuildingManager`  [EXTRACTED]
  src/game/Game.ts → src/game/systems/BuildingManager.ts
- `Game` --references--> `Feedback`  [EXTRACTED]
  src/game/Game.ts → src/game/systems/Feedback.ts
- `Game` --references--> `IdleManager`  [EXTRACTED]
  src/game/Game.ts → src/game/systems/IdleManager.ts
- `Game` --references--> `Vfx`  [EXTRACTED]
  src/game/Game.ts → src/game/view/Vfx.ts
- `UpgradeConfig` --references--> `UpgradeId`  [EXTRACTED]
  src/game/systems/UpgradeManager.ts → src/game/types.ts

## Import Cycles
- None detected.

## Communities (48 total, 3 thin omitted)

### Community 0 - "Game"
Cohesion: 0.11
Nodes (6): Game, formatNumber(), formatScaled(), formatTechPointsLabel(), AbilityId, withTechIcon()

### Community 1 - "package.json"
Cohesion: 0.11
Nodes (18): devDependencies, typescript, vite, vitest, name, packageManager, private, scripts (+10 more)

### Community 2 - "icons.ts"
Cohesion: 0.08
Nodes (24): startApp(), ABILITY_ICONS, abilityIcon(), cardIcon(), getTechIcon(), getUpgradeIcon(), icon(), ICON_DRONE (+16 more)

### Community 3 - "UpgradeManager"
Cohesion: 0.16
Nodes (3): EconomyManager, EMPTY_UPGRADES(), UpgradeManager

### Community 4 - "ClickCrash — Product Requirements"
Cohesion: 0.08
Nodes (24): Abilities, Active, Ads (stub), Branch tips (+1 each), Branding, Buildings, ClickCrash — Product Requirements, Core loop (+16 more)

### Community 5 - "Game.ts"
Cohesion: 0.06
Nodes (48): ABILITIES, ABILITY_CD_REDUCTION_CAP, ABILITY_CD_REDUCTION_PER_LEVEL, ABILITY_POWER_PER_LEVEL, AUTOSAVE_MS, BASE_BUILDING_HP, BASE_CLICK_MONEY, BASE_CRIT_CHANCE (+40 more)

### Community 6 - "compilerOptions"
Cohesion: 0.10
Nodes (19): DOM, DOM.Iterable, ES2022, src, vite/client, vite.config.ts, vitest/globals, compilerOptions (+11 more)

### Community 8 - "Требования к игре"
Cohesion: 0.06
Nodes (31): Быстрый старт, Добавьте SDK и переходите к делу, Документация Яндекс Игр, Дубликаты игр, Задержка перед рекламой, Используйте инструменты для запуска по максимуму, История изменений, Когда можно показывать рекламу (+23 more)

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

### Community 20 - "Оперирование игрой"
Cohesion: 0.08
Nodes (24): AI-описания, Аналитика, Восстановление, Добавление пользователя, Домены, Инструменты аналитики, Командная работа, Наборы языков (+16 more)

### Community 21 - "SDK для Unity"
Cohesion: 0.18
Nodes (11): SDK для Unity, Знакомство и установка (`sdk/unity/install`), Инап-покупки (`sdk/unity/inaps`), Лидерборды (`sdk/unity/leaderboards`), Метрики (`sdk/unity/metrics`), Облачные сохранения и работа с данными (`sdk/unity/progress-saving`), Оптимизация и настройка (`sdk/unity/setting-up`), Переменные окружения, авторизация, локализация (`sdk/unity/env-auth-lang`) (+3 more)

### Community 22 - "Размещение игры"
Cohesion: 0.18
Nodes (11): Debug-панель, Dev-окружение, Performance в DevTools, Prod-окружение, Единая лицензионная схема, Запуск с локального сервера, Монетизация, Размещение игры (+3 more)

### Community 23 - "SDK"
Cohesion: 0.18
Nodes (11): SDK, TypeScript, Другие объекты и параметры SDK, Лидерборды SDK, Оценка игры SDK, Переменные окружения SDK, Реклама SDK, Серверное время (+3 more)

### Community 24 - "Загрузка игры"
Cohesion: 0.20
Nodes (10): Загрузка игры, Частые вопросы, Шаг 1. Ознакомьтесь с требованиями, Шаг 2. Подключите SDK или плагин, Шаг 3. Зарегистрируйтесь в Консоли, Шаг 4. Создайте и заполните черновик, Шаг 5. Проверьте разрешенные хосты, Шаг 6. Настройте страны дистрибуции (+2 more)

### Community 25 - "Инап-покупки SDK"
Cohesion: 0.22
Nodes (9): Активация покупки — `payments.purchase({ id, developerPayload? })`, Защита от накруток, Инап-покупки SDK, Инициализация, Каталог товаров — `payments.getCatalog()`, Обработка покупки — `payments.consumePurchase(purchaseToken)`, Проверка необработанных покупок, Список купленных товаров — `payments.getPurchases()` (+1 more)

### Community 26 - "Данные игрока"
Cohesion: 0.25
Nodes (8): Авторизация пользователя, Внутриигровые данные, Данные игрока, Данные профиля пользователя, Инициализация, Ограничения методов, Потеря прогресса на iOS, Решение проблем

### Community 27 - "Модерация"
Cohesion: 0.29
Nodes (7): Актуализация, Модерация, Ответ модерации, Отказ на модерации, Процесс модерации, Связаться с модерацией, Чек-лист для самопроверки

### Community 28 - "Асинхронный мультиплеер"
Cohesion: 0.40
Nodes (5): Асинхронный мультиплеер, Запись сессии, Инициализация — `ysdk.multiplayer.sessions.init({ count, isEventBased, maxOpponentTurnTime, meta })`, Концепция, Работа с сессиями

### Community 29 - "Инап-покупки (монетизация)"
Cohesion: 0.40
Nodes (5): Выплаты, Инап-покупки (монетизация), Подключение покупок, Портальная валюта, Тестовые покупки

### Community 30 - "Сотрудничество с самозанятыми"
Cohesion: 0.40
Nodes (5): Выплаты и статистика, Налоги и сборы, Переход на самозанятость, Переход с самозанятости на другой режим, Сотрудничество с самозанятыми

### Community 31 - "Подключение и использование"
Cohesion: 0.29
Nodes (7): Использование, Подключение, Подключение и использование, Проверка, Решение проблем, Свой домен — абсолютный путь, Сервер Яндекса (архив через Консоль) — относительный путь

### Community 32 - "Аккаунт разработчика"
Cohesion: 0.50
Nodes (4): Аккаунт разработчика, Настройка профиля, Переключение на другой аккаунт, Создание аккаунта

### Community 33 - "Реклама (монетизация)"
Cohesion: 0.50
Nodes (4): Внешняя монетизация, Внутренняя монетизация, Реклама (монетизация), Рекламные блоки

### Community 34 - "Тестирование"
Cohesion: 0.50
Nodes (4): Инструменты отладки, Способы тестирования, Тестирование, Частые вопросы

### Community 35 - "Загрузка игры и разметка геймплея"
Cohesion: 0.67
Nodes (3): Геймплей, Загрузка игры (Game Ready), Загрузка игры и разметка геймплея

### Community 36 - "Заполнение черновика"
Cohesion: 0.67
Nodes (3): Заполнение черновика, Общее, Описание и продвижение

### Community 37 - "События SDK"
Cohesion: 0.67
Nodes (3): Пауза и возобновление игры, Прочие события, События SDK

### Community 38 - "Yandex Games SDK reference"
Cohesion: 0.20
Nodes (9): 1. Connect & init, 2. Loading & gameplay events — `ready()` is REQUIRED, 3. Player & cloud saves, 4. Leaderboards — use `ysdk.leaderboards` (`getLeaderboards()` is deprecated), 5. Ads, 6. In-game purchases, 7. Environment / locale, 8. Reviews, remote config, time (+1 more)

### Community 39 - "Browser / HTML5 games (vanilla JS, Phaser, PixiJS, Construct 3)"
Cohesion: 0.25
Nodes (7): Browser / HTML5 games (vanilla JS, Phaser, PixiJS, Construct 3), Construct 3, Gotchas, Minimal `index.html`, Packaging & rules, Phaser, PixiJS

### Community 40 - "Yandex Games — rules & requirements (read the LIVE pages first)"
Cohesion: 0.29
Nodes (6): Authoritative pages — open these, Common rejection reasons — pre-empt these, Moderation pipeline, Prohibited / restricted content (this list changes — verify), Technical requirements (verify on the live page), Yandex Games — rules & requirements (read the LIVE pages first)

### Community 41 - "yandex-games-dev — an AI skill for building Yandex Games"
Cohesion: 0.33
Nodes (5): License, Support, Use it with any AI, What's inside, yandex-games-dev — an AI skill for building Yandex Games

### Community 42 - "Godot 4 — Web export + Yandex Games SDK"
Cohesion: 0.33
Nodes (5): Call the SDK from GDScript, Easier: community plugin, Export setup, Godot 4 — Web export + Yandex Games SDK, Gotchas

### Community 43 - "Publishing on Yandex Games — console, localization, monetization"
Cohesion: 0.33
Nodes (5): Developer console flow, Localization (don't skip — partial localization is a top rejection reason), Monetization setup, Pre-submission checklist, Publishing on Yandex Games — console, localization, monetization

### Community 44 - "Unity — WebGL build + Yandex Games SDK"
Cohesion: 0.33
Nodes (5): Build setup, Easier: community plugins, Gotchas, `.jslib` bridge (manual), Unity — WebGL build + Yandex Games SDK

### Community 45 - "Building games for Yandex Games (Я.Игры)"
Cohesion: 0.33
Nodes (5): Building games for Yandex Games (Я.Игры), References, Step 0 — Fetch the CURRENT rules first (do not skip), Universal workflow, When to use this skill

### Community 46 - "Пример SDK"
Cohesion: 0.67
Nodes (3): Асинхронное подключение, Пример SDK, Синхронное подключение

## Knowledge Gaps
- **297 isolated node(s):** `YaSDK`, `name`, `version`, `private`, `type` (+292 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Документация Яндекс Игр` connect `Требования к игре` to `Оперирование игрой`, `Размещение игры`, `SDK`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Why does `Game` connect `Game` to `icons.ts`, `Game.ts`, `Feedback`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Why does `SDK` connect `SDK` to `Загрузка игры и разметка геймплея`, `События SDK`, `Требования к игре`, `Пример SDK`, `SDK для Unity`, `Инап-покупки SDK`, `Данные игрока`, `Асинхронный мультиплеер`, `Подключение и использование`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **What connects `YaSDK`, `name`, `version` to the rest of the system?**
  _297 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Game` be split into smaller, more focused modules?**
  _Cohesion score 0.11161387631975868 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `icons.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07564102564102564 - nodes in this community are weakly interconnected._