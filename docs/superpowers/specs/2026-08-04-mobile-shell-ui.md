# ClickCrash — Mobile Shell UI Spec (вариант B)

Date: 2026-08-04  
Status: Approved — implemented (rev: progress always visible; Upgrades/Tech fullscreen sheets)  
Depends on: текущий vanilla TS UI (`shell.ts` + `Game.ts`)

## Goal

Сделать **mobile-first оболочку**: первый экран целиком про клик; апгрейды, технологии и прогресс/престиж — во вкладках снизу. Игровая логика не меняется.

## Non-goals

- Звук, haptics, PWA fullscreen
- Отдельный landscape-режим (допустимо «терпимо», не идеально)
- Смена экономики / баланса (кроме адаптации размеров UI)
- Полный редизайн визуального языка (цвета/тема остаются)

## Targets

- Primary: портрет **360×640**, **390×844**
- Touch targets ≥ 44×44 CSS px (лучше 48)
- `env(safe-area-inset-*)` для вырезов
- `touch-action: manipulation` на клик-зоне и кнопках
- Desktop (≥960px): та же структура вкладок, шире; клик-зона не обязана быть fullscreen-high

---

## Information architecture

```
AppShell
├── TopBar          (всегда)
├── PlayScreen      (всегда: здание + ОЗ)
├── Abilities       (всегда)
├── Progress        (всегда: статы + Перерождение)
├── BottomNav       (кнопки: Апгрейды / Тех)
├── Sheet Upgrades  (fullscreen по кнопке)
└── Sheet Tech      (fullscreen по кнопке)
```

Offline modal и sheets поверх всего.

---

## Screen 1 — Play (всегда виден)

### TopBar
- Слева: `Деньги: {value}`
- Справа: `Технологии: {value}`
- Компактная высота (~48–56px + safe-area top)
- Без лишнего текста

### Building block
- Имя здания + индекс (`1 / 9+` или `N (∞)`) в одну строку
- Полоса ОЗ + текст `ОЗ: cur / max`
- **Клик-зона** `#buildingArea`: ~45–55% высоты viewport (минус top/abilities/nav)
- Floating damage/money — как сейчас, чуть крупнее на узких экранах

### Abilities row
- 3 равные кнопки в ряд под клик-зоной: Ракета / Землетрясение / Лазер
- На кнопке: короткое имя, CD (`Готово` / `Ns`), без длинных описаний на mobile (описание можно `title` или мелкой строкой)
- Ряд **не скроллится** вместе с вкладками — закреплён над BottomNav

### Layout constraint
PlayScreen + TopBar + Abilities + BottomNav = **без скролла страницы**.  
Скролл допускается только внутри активной вкладки.

---

## BottomNav

Три вкладки, одна активна:

| Id | Label | Content |
|---|---|---|
| `upgrades` | Апгрейды | список run-апгрейдов |
| `tech` | Тех | дерево технологий по веткам |
| `progress` | Прогресс | статы + Перерождение |

- Высота nav ~56px + safe-area bottom
- Активная вкладка визуально выделена (цвет accent / underline)
- Переключение: показать одну панель, скрыть остальные (`hidden` / `aria-hidden` / `display`)
- По умолчанию при старте: вкладка **Апгрейды**

Контент вкладок занимает область между Abilities и BottomNav (или overlay sheet от низа до abilities — выбрать при реализации единый вариант ниже).

### Preferred content chrome: **Docked panel**
Область между abilities и nav — панель вкладки фиксированной высоты (~25–30% viewport) со внутренним скроллом.  
Так play+abilities всегда на месте, магазин не перекрывает клик.

Alternative (не брать в v1): full-screen sheet поверх play.

---

## Tab: Апгрейды

Вертикальный список на всю ширину. Строка:

```
[Название          Ур. N]
[Краткое описание      ]
[Цена          ][Купить]
```

- Кнопка «Купить» ≥ 44px высоты, disabled при нехватке денег
- Порядок как в `UpgradeManager.getUpgradeConfig()`
- Glow при покупке — сохранить

---

## Tab: Тех

Секции по веткам (Клик / Дроны / Экономика / Удобство / Ультимативная).

Карточка технологии:
- Название + стоимость / ✓
- Описание
- «Нужно: {русское имя}» если закрыта пререквизитом
- Кнопка «Купить» или состояние «Куплено»

Одна колонка, внутренний скролл. Сетку multi-column на mobile не использовать.

---

## Tab: Прогресс

Строки:
- Здание: `{index}`
- Всего заработано: `{totalEarned}`
- До след. очков престижа: `{earned} / {nextThreshold}` (как сейчас `prestigeEarnedCounter`)

Кнопка **Перерождение**:
- На всю ширину
- Disabled, пока `canPrestige` false
- При доступности — accent/strong state

Краткий hint под кнопкой (опционально v1):  
`Доступно с Цитадели или от 2M заработанного` — можно отложить, если места мало.

---

## Offline modal

- Mobile: bottom sheet на всю ширину, скругление сверху, затемнение фона
- Кнопка «Забрать» — широкая, внизу sheet
- Desktop: допустим текущий centered modal

---

## State & wiring (implementation notes)

Логика `Game.ts` не меняется по смыслу. Меняется оболочка:

1. `shell.ts` — новая разметка: play + tab panels + bottom nav
2. Маленький UI-контроллер вкладок (в `app.ts` или `view/tabs.ts`): переключение class/`hidden`
3. `Game` продолжает брать те же DOM refs (`upgradesList`, `techTreeList`, `prestigeBtn`, …)
4. CSS: mobile-first в `styles/main.css`; desktop — расширение той же схемы

### DOM ids (сохранить)
Все существующие id из `GameDom` остаются, чтобы не ломать `Game.ts`.  
Новые id только для nav/tab wrappers, например:
- `tabUpgrades`, `tabTech`, `tabProgress`
- `navUpgrades`, `navTech`, `navProgress`

---

## Visual rules (mobile)

- Одна композиция play-экрана: бренд не нужен в hero; фокус на здании
- Не добавлять новые карточки/бейджи поверх клик-зоны
- Сохранить текущую палитру CSS variables
- Уменьшить padding/radius на узких экранах, не плодить тени

---

## Acceptance criteria

1. На 390×844 портрет: клик-зона и 3 способности видны без скролла страницы
2. Апгрейды / Тех / Прогресс открываются только через нижние вкладки
3. Покупка апгрейда/tech, клик, способности, престиж, offline — работают как сейчас
4. Safe-area не обрезает nav и top bar
5. `yarn build` и существующие Vitest проходят (логика без регрессий)
6. Desktop ≥960: играбельно в той же tab-модели (не обязательно pixel-perfect old layout)

---

## Implementation order (after approval)

1. Переразметить `shell.ts` + CSS mobile-first shell
2. Добавить переключатель вкладок
3. Стили списков апгрейдов/tech под одну колонку
4. Offline bottom sheet
5. Ручной смоук на узком viewport (+ devtools device mode)

---

## Open questions (defaults chosen)

| Question | Default |
|---|---|
| Стартовая вкладка | Апгрейды |
| Панель вкладок | Docked panel под abilities |
| Landscape | Не оптимизировать в v1 |
| Hint у престижа | Пропустить в v1 |

---

## Approval

После «ок» по этому спеку — внедрение по Implementation order без изменения геймдизайн-формул.
