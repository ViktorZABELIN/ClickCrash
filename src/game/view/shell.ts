import { ABILITY_ICONS, ICON_DRONE, ICON_MONEY, ICON_TECH } from './icons';

export interface GameDom {
  root: HTMLElement;
  moneyValue: HTMLElement;
  moneyDisplay: HTMLElement;
  moneyAdBtn: HTMLButtonElement;
  techValue: HTMLElement;
  boostClickPowerBtn: HTMLButtonElement;
  boostClickMoneyBtn: HTMLButtonElement;
  boostDronePowerBtn: HTMLButtonElement;
  boostDroneArmyBtn: HTMLButtonElement;
  prestigeAdModal: HTMLElement;
  prestigeAdYesBtn: HTMLButtonElement;
  prestigeAdNoBtn: HTMLButtonElement;
  sheetMoneyValue: HTMLElement;
  sheetTechValue: HTMLElement;
  totalEarned: HTMLElement;
  buildingName: HTMLElement;
  buildingIndex: HTMLElement;
  hpText: HTMLElement;
  hpBar: HTMLElement;
  buildingArea: HTMLElement;
  buildingVisual: HTMLElement;
  debrisLayer: HTMLElement;
  floatingTexts: HTMLElement;
  rocketBtn: HTMLButtonElement;
  quakeBtn: HTMLButtonElement;
  laserBtn: HTMLButtonElement;
  prestigeBtn: HTMLButtonElement;
  prestigeEarnedCounter: HTMLElement;
  progressBuildingIndex: HTMLElement;
  droneStatsValue: HTMLElement;
  upgradesDroneSummary: HTMLElement;
  upgradesList: HTMLElement;
  techTreeList: HTMLElement;
  toggleSound: HTMLButtonElement;
  toggleVibration: HTMLButtonElement;
  wipeProgressBtn: HTMLButtonElement;
  offlineModal: HTMLElement;
  offlineDamage: HTMLElement;
  offlinePercent: HTMLElement;
  offlineReward: HTMLElement;
  offlineOkBtn: HTMLButtonElement;
}

function requireEl<T extends HTMLElement>(root: ParentNode, id: string): T {
  const el = root.querySelector<T>(`#${id}`);
  if (!el) throw new Error(`Missing #${id}`);
  return el;
}

export function mountShell(host: HTMLElement): GameDom {
  host.innerHTML = `
    <div id="app-shell" class="app-shell">
      <header class="top-bar">
        <div class="top-bar__money">
          <div id="moneyDisplay" class="money-display" title="Деньги">
            ${ICON_MONEY}
            <span id="moneyValue" class="stat-value">0</span>
            <span class="visually-hidden">Деньги</span>
          </div>
          <button id="moneyAdBtn" class="money-ad-btn" type="button" title="Деньги за рекламу" aria-label="Деньги за рекламу">
            ▶+
          </button>
        </div>
        <div class="top-bar__right">
          <div class="prestige-display" title="Очки технологий">
            ${ICON_TECH}
            <span id="techValue" class="stat-value">0</span>
            <span class="visually-hidden">Очки технологий</span>
          </div>
          <button id="openHelp" class="help-btn" type="button" title="Помощь и правила" aria-label="Помощь и правила">
            ?
          </button>
          <button id="openSettings" class="help-btn settings-btn" type="button" title="Настройки" aria-label="Настройки">
            <svg class="settings-btn__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" fill="none" stroke="currentColor" stroke-width="1.7"/>
              <path d="M12 3.2v2.1M12 18.7v2.1M3.2 12h2.1M18.7 12h2.1M5.8 5.8l1.5 1.5M16.7 16.7l1.5 1.5M5.8 18.2l1.5-1.5M16.7 7.3l1.5-1.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      </header>

      <div class="boost-bar" aria-label="Бусты за рекламу">
        <button id="boostClickPowerBtn" class="boost-btn" type="button" data-boost="boostClickPower">
          ×10 клик
        </button>
        <button id="boostClickMoneyBtn" class="boost-btn" type="button" data-boost="boostClickMoney">
          ×10 $ клик
        </button>
        <button id="boostDronePowerBtn" class="boost-btn" type="button" data-boost="boostDronePower">
          ×10 дроны
        </button>
        <button id="boostDroneArmyBtn" class="boost-btn" type="button" data-boost="boostDroneArmy">
          +100 дронов
        </button>
      </div>

      <section class="play-screen">
        <div class="building-header">
          <div class="building-title-row">
            <h1 id="buildingName">Сарай</h1>
            <span id="buildingIndex" class="building-index">1 / 9+</span>
          </div>
          <div class="hp-display">
            ОЗ:
            <span id="hpText">0 / 0</span>
          </div>
        </div>
        <div class="hp-bar-wrapper">
          <div class="hp-bar-bg">
            <div id="hpBar" class="hp-bar-fill"></div>
          </div>
        </div>
        <div class="play-stage">
          <div id="buildingArea" class="building-area">
            <div id="buildingVisual" class="building-visual-host"></div>
            <div id="debrisLayer" class="debris-layer" aria-hidden="true"></div>
          </div>
          <div id="floatingTexts" class="floating-text-layer"></div>
        </div>
      </section>

      <aside class="abilities-panel" aria-label="Способности">
        <button class="ability-btn ability-btn--ready" id="rocketBtn" type="button" title="−10% ОЗ">
          ${ABILITY_ICONS.rocket}
          <span class="ability-text">
            <span class="ability-name">Ракета</span>
            <span class="cooldown">Готово</span>
          </span>
        </button>
        <button class="ability-btn ability-btn--ready" id="quakeBtn" type="button" title="×2 урон на 5 с">
          ${ABILITY_ICONS.quake}
          <span class="ability-text">
            <span class="ability-name">Землетрясение</span>
            <span class="cooldown">Готово</span>
          </span>
        </button>
        <button class="ability-btn ability-btn--ready" id="laserBtn" type="button" title="−15% ОЗ">
          ${ABILITY_ICONS.laser}
          <span class="ability-text">
            <span class="ability-name">Лазер</span>
            <span class="cooldown">Готово</span>
          </span>
        </button>
      </aside>

      <section class="progress-panel" aria-label="Прогресс">
        <div class="progress-row">
          <span>Здание</span>
          <span id="progressBuildingIndex">1 / 9+</span>
        </div>
        <div class="progress-row">
          <span class="progress-label-with-icon">${ICON_DRONE}<span>Дроны</span></span>
          <span id="droneStatsValue">0 × сила 1 · 0/с</span>
        </div>
        <div class="progress-row">
          <span>Всего заработано</span>
          <span class="amount-with-icon">${ICON_MONEY}<span id="totalEarned" class="amount-value">0</span></span>
        </div>
        <div class="progress-row">
          <span>Перерождение</span>
          <span id="prestigeEarnedCounter" class="amount-range">0 / 500K</span>
        </div>
        <button id="prestigeBtn" class="prestige-btn" type="button" disabled>
          Перерождение
        </button>
      </section>

      <nav class="bottom-nav" aria-label="Магазины">
        <button id="openUpgrades" class="bottom-nav__btn" type="button">
          ${ICON_MONEY}
          <span>Апгрейды</span>
        </button>
        <button id="openTech" class="bottom-nav__btn" type="button">
          ${ICON_TECH}
          <span>Тех</span>
        </button>
      </nav>

      <section id="sheetUpgrades" class="sheet hidden" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="sheetUpgradesTitle">
        <div class="sheet__header">
          <h2 id="sheetUpgradesTitle">Апгрейды</h2>
          <div class="sheet__balance amount-with-icon" title="Деньги">
            ${ICON_MONEY}
            <span id="sheetMoneyValue" class="amount-value">0</span>
          </div>
          <button id="closeUpgrades" class="sheet__close" type="button">Закрыть</button>
        </div>
        <div class="sheet__body">
          <div id="upgradesDroneSummary" class="drone-summary" aria-live="polite">
            <span class="drone-summary__label">${ICON_DRONE}<span>Дроны</span></span>
            <span class="drone-summary__value">0 × сила 1 · 0/с</span>
          </div>
          <div id="upgradesList" class="upgrades-list"></div>
        </div>
      </section>

      <section id="sheetTech" class="sheet hidden" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="sheetTechTitle">
        <div class="sheet__header">
          <h2 id="sheetTechTitle">Технологии</h2>
          <div class="sheet__balance amount-with-icon" title="Очки технологий">
            ${ICON_TECH}
            <span id="sheetTechValue" class="amount-value">0</span>
          </div>
          <button id="closeTech" class="sheet__close" type="button">Закрыть</button>
        </div>
        <div class="sheet__body">
          <p class="sheet-help">
            ${ICON_TECH}
            <span>Очки технологий даёт <strong>Перерождение</strong>. Тратьте их здесь на постоянные улучшения.</span>
          </p>
          <div id="techTreeList" class="tech-tree-list"></div>
        </div>
      </section>

      <section id="sheetSettings" class="sheet hidden" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="sheetSettingsTitle">
        <div class="sheet__header">
          <h2 id="sheetSettingsTitle">Настройки</h2>
          <button id="closeSettings" class="sheet__close" type="button">Закрыть</button>
        </div>
        <div class="sheet__body settings-body">
          <div class="settings-brand">
            <div class="settings-brand__title">ClickCrash</div>
            <div class="settings-brand__creator">The Game Bay</div>
          </div>

          <div class="settings-row">
            <span class="settings-row__label">Звук</span>
            <button id="toggleSound" class="settings-toggle" type="button" aria-pressed="true">Вкл</button>
          </div>
          <div class="settings-row">
            <span class="settings-row__label">Вибрация</span>
            <button id="toggleVibration" class="settings-toggle" type="button" aria-pressed="true">Вкл</button>
          </div>

          <div class="settings-danger">
            <button id="wipeProgressBtn" class="settings-danger-btn" type="button">
              Удалить весь прогресс
            </button>
            <p class="settings-danger__hint">Сбросит сохранение игры. Настройки звука и вибрации останутся.</p>
          </div>
        </div>
      </section>

      <section id="sheetHelp" class="sheet hidden" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="sheetHelpTitle">
        <div class="sheet__header">
          <h2 id="sheetHelpTitle">Помощь и правила</h2>
          <button id="closeHelp" class="sheet__close" type="button">Закрыть</button>
        </div>
        <div class="sheet__body help-body">
          <article class="help-block">
            <h3>Цель</h3>
            <p>Разрушайте здания кликами и дронами, зарабатывайте деньги, качайте апгрейды и открывайте постоянные технологии через перерождение.</p>
          </article>
          <article class="help-block">
            <h3>Клик и деньги</h3>
            <p>Каждый клик наносит урон и даёт деньги. Апгрейд «Деньги за клик» усиливает доход с клика. За полное разрушение здания тоже дают крупную награду.</p>
          </article>
          <article class="help-block">
            <h3>Способности</h3>
            <p><strong>Ракета</strong> — −10% ОЗ. <strong>Землетрясение</strong> — ×2 урон на 5 с. <strong>Лазер</strong> — −15% ОЗ. После использования идёт перезарядка.</p>
          </article>
          <article class="help-block">
            <h3>Апгрейды</h3>
            <p>Покупаются за деньги и действуют только в текущем забеге: сила клика, деньги за клик, дроны, криты. После перерождения сбрасываются.</p>
          </article>
          <article class="help-block">
            <h3>Дроны</h3>
            <p>Автоматически бьют здание раз в секунду. Чем больше дронов и их мощности — тем быстрее idle-прогресс.</p>
          </article>
          <article class="help-block">
            <h3>Перерождение</h3>
            <p>Доступно с <strong>Цитадели</strong> или при <strong>2M</strong> заработанного. Сбрасывает деньги, апгрейды и здание, но даёт очки технологий: каждые <strong>500K</strong> заработанного = <strong>1 очко</strong> (1.5M → 3 очка).</p>
          </article>
          <article class="help-block">
            <h3>Технологии</h3>
            <p>Покупаются за очки технологий и сохраняются между забегами. В ветках есть требования — сначала предыдущая технология.</p>
          </article>
          <article class="help-block">
            <h3>Оффлайн</h3>
            <p>Без технологии «Оффлайн-ядро» прогресса вне игры нет. С ней дроны работают оффлайн с эффективностью 70%, максимум 3 часа. Награду нужно забрать в окне.</p>
          </article>
        </div>
      </section>

      <section id="prestigeAdModal" class="modal hidden" aria-modal="true" role="dialog" aria-labelledby="prestigeAdTitle">
        <div class="modal-content">
          <h2 id="prestigeAdTitle">Пожалуйста, посмотрите рекламу</h2>
          <p>Это поможет развитию игры. Можно отказаться — перерождение всё равно произойдёт.</p>
          <div class="modal-actions">
            <button id="prestigeAdYesBtn" type="button">Да</button>
            <button id="prestigeAdNoBtn" class="modal-btn-secondary" type="button">Отказаться</button>
          </div>
        </div>
      </section>

      <section id="offlineModal" class="modal hidden" aria-modal="true" role="dialog">
        <div class="modal-content">
          <h2>Пока вас не было...</h2>
          <p>
            Дроны нанесли
            <strong><span id="offlineDamage">0</span></strong>
            урона и разрушили
            <strong><span id="offlinePercent">0</span>%</strong>
            здания.
          </p>
          <p class="offline-reward-line">
            Награда:
            <strong class="amount-with-icon">${ICON_MONEY}<span id="offlineReward" class="amount-value">0</span></strong>
          </p>
          <div class="modal-actions">
            <button id="offlineOkBtn" type="button">Забрать</button>
          </div>
        </div>
      </section>
    </div>
  `;

  const root = requireEl<HTMLElement>(host, 'app-shell');
  return {
    root,
    moneyValue: requireEl(host, 'moneyValue'),
    moneyDisplay: requireEl(host, 'moneyDisplay'),
    moneyAdBtn: requireEl(host, 'moneyAdBtn'),
    techValue: requireEl(host, 'techValue'),
    boostClickPowerBtn: requireEl(host, 'boostClickPowerBtn'),
    boostClickMoneyBtn: requireEl(host, 'boostClickMoneyBtn'),
    boostDronePowerBtn: requireEl(host, 'boostDronePowerBtn'),
    boostDroneArmyBtn: requireEl(host, 'boostDroneArmyBtn'),
    prestigeAdModal: requireEl(host, 'prestigeAdModal'),
    prestigeAdYesBtn: requireEl(host, 'prestigeAdYesBtn'),
    prestigeAdNoBtn: requireEl(host, 'prestigeAdNoBtn'),
    sheetMoneyValue: requireEl(host, 'sheetMoneyValue'),
    sheetTechValue: requireEl(host, 'sheetTechValue'),
    totalEarned: requireEl(host, 'totalEarned'),
    buildingName: requireEl(host, 'buildingName'),
    buildingIndex: requireEl(host, 'buildingIndex'),
    hpText: requireEl(host, 'hpText'),
    hpBar: requireEl(host, 'hpBar'),
    buildingArea: requireEl(host, 'buildingArea'),
    buildingVisual: requireEl(host, 'buildingVisual'),
    debrisLayer: requireEl(host, 'debrisLayer'),
    floatingTexts: requireEl(host, 'floatingTexts'),
    rocketBtn: requireEl(host, 'rocketBtn'),
    quakeBtn: requireEl(host, 'quakeBtn'),
    laserBtn: requireEl(host, 'laserBtn'),
    prestigeBtn: requireEl(host, 'prestigeBtn'),
    prestigeEarnedCounter: requireEl(host, 'prestigeEarnedCounter'),
    progressBuildingIndex: requireEl(host, 'progressBuildingIndex'),
    droneStatsValue: requireEl(host, 'droneStatsValue'),
    upgradesDroneSummary: requireEl(host, 'upgradesDroneSummary'),
    upgradesList: requireEl(host, 'upgradesList'),
    techTreeList: requireEl(host, 'techTreeList'),
    toggleSound: requireEl(host, 'toggleSound'),
    toggleVibration: requireEl(host, 'toggleVibration'),
    wipeProgressBtn: requireEl(host, 'wipeProgressBtn'),
    offlineModal: requireEl(host, 'offlineModal'),
    offlineDamage: requireEl(host, 'offlineDamage'),
    offlinePercent: requireEl(host, 'offlinePercent'),
    offlineReward: requireEl(host, 'offlineReward'),
    offlineOkBtn: requireEl(host, 'offlineOkBtn'),
  };
}
