export interface GameDom {
  root: HTMLElement;
  moneyValue: HTMLElement;
  moneyDisplay: HTMLElement;
  techValue: HTMLElement;
  totalEarned: HTMLElement;
  buildingName: HTMLElement;
  buildingIndex: HTMLElement;
  hpText: HTMLElement;
  hpBar: HTMLElement;
  buildingArea: HTMLElement;
  buildingBlocks: HTMLElement;
  debrisLayer: HTMLElement;
  floatingTexts: HTMLElement;
  rocketBtn: HTMLButtonElement;
  quakeBtn: HTMLButtonElement;
  laserBtn: HTMLButtonElement;
  prestigeBtn: HTMLButtonElement;
  prestigeEarnedCounter: HTMLElement;
  upgradesList: HTMLElement;
  techTreeList: HTMLElement;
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
    <div id="app-shell">
      <header class="top-bar">
        <div id="moneyDisplay" class="money-display">
          Деньги: <span id="moneyValue">0</span>
        </div>
        <div class="prestige-display">
          Технологии: <span id="techValue">0</span>
        </div>
      </header>

      <main class="main-layout">
        <aside class="abilities-panel">
          <h2>Способности</h2>
          <button class="ability-btn" id="rocketBtn" type="button">
            Ракета
            <br />
            <span class="ability-desc">−10% ОЗ</span>
            <br />
            <span class="cooldown">Готово</span>
          </button>
          <button class="ability-btn" id="quakeBtn" type="button">
            Землетрясение
            <br />
            <span class="ability-desc">×2 урон на 5 с</span>
            <br />
            <span class="cooldown">Готово</span>
          </button>
          <button class="ability-btn" id="laserBtn" type="button">
            Лазер
            <br />
            <span class="ability-desc">−15% ОЗ</span>
            <br />
            <span class="cooldown">Готово</span>
          </button>
        </aside>

        <section class="center-area">
          <div class="building-header">
            <h1 id="buildingName">Сарай</h1>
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
          <div id="buildingArea" class="building-area">
            <div id="buildingBlocks" class="building-blocks"></div>
            <div id="debrisLayer" class="debris-layer" aria-hidden="true"></div>
          </div>
          <div id="floatingTexts" class="floating-text-layer"></div>
        </section>

        <aside class="progress-panel">
          <h2>Прогресс</h2>
          <div class="progress-row">
            <span>Здание:</span>
            <span id="buildingIndex"></span>
          </div>
          <div class="progress-row">
            <span>Всего заработано:</span>
            <span id="totalEarned">0</span>
          </div>
          <div class="progress-row">
            <span>Заработано:</span>
            <span id="prestigeEarnedCounter">0 / 500K</span>
          </div>
          <button id="prestigeBtn" class="prestige-btn" type="button" disabled>
            Перерождение
          </button>
        </aside>
      </main>

      <section class="tech-section">
        <h2>Дерево технологий</h2>
        <div id="techTreeList" class="tech-tree-list"></div>
      </section>

      <section class="upgrades-section">
        <h2>Апгрейды</h2>
        <div id="upgradesList" class="upgrades-list"></div>
      </section>

      <section id="offlineModal" class="modal hidden">
        <div class="modal-content">
          <h2>Пока вас не было...</h2>
          <p>
            Дроны нанесли
            <strong><span id="offlineDamage">0</span></strong>
            урона и разрушили
            <strong><span id="offlinePercent">0</span>%</strong>
            здания.
          </p>
          <p>
            Награда:
            <strong><span id="offlineReward">0</span></strong>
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
    techValue: requireEl(host, 'techValue'),
    totalEarned: requireEl(host, 'totalEarned'),
    buildingName: requireEl(host, 'buildingName'),
    buildingIndex: requireEl(host, 'buildingIndex'),
    hpText: requireEl(host, 'hpText'),
    hpBar: requireEl(host, 'hpBar'),
    buildingArea: requireEl(host, 'buildingArea'),
    buildingBlocks: requireEl(host, 'buildingBlocks'),
    debrisLayer: requireEl(host, 'debrisLayer'),
    floatingTexts: requireEl(host, 'floatingTexts'),
    rocketBtn: requireEl(host, 'rocketBtn'),
    quakeBtn: requireEl(host, 'quakeBtn'),
    laserBtn: requireEl(host, 'laserBtn'),
    prestigeBtn: requireEl(host, 'prestigeBtn'),
    prestigeEarnedCounter: requireEl(host, 'prestigeEarnedCounter'),
    upgradesList: requireEl(host, 'upgradesList'),
    techTreeList: requireEl(host, 'techTreeList'),
    offlineModal: requireEl(host, 'offlineModal'),
    offlineDamage: requireEl(host, 'offlineDamage'),
    offlinePercent: requireEl(host, 'offlinePercent'),
    offlineReward: requireEl(host, 'offlineReward'),
    offlineOkBtn: requireEl(host, 'offlineOkBtn'),
  };
}
