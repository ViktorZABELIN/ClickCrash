import React, { useEffect } from 'react';
import './style.css';
import { createGame } from './game.js';

export const App = () => {
  useEffect(() => {
    const dom = {
      moneyValue: document.getElementById('moneyValue'),
      moneyDisplay: document.getElementById('moneyDisplay'),
      techValue: document.getElementById('techValue'),
      totalEarned: document.getElementById('totalEarned'),

      buildingName: document.getElementById('buildingName'),
      buildingIndex: document.getElementById('buildingIndex'),
      hpText: document.getElementById('hpText'),
      hpBar: document.getElementById('hpBar'),

      buildingArea: document.getElementById('buildingArea'),
      buildingBlocks: document.getElementById('buildingBlocks'),
      debrisLayer: document.getElementById('debrisLayer'),
      floatingTexts: document.getElementById('floatingTexts'),

      rocketBtn: document.getElementById('rocketBtn'),
      quakeBtn: document.getElementById('quakeBtn'),
      laserBtn: document.getElementById('laserBtn'),

      prestigeBtn: document.getElementById('prestigeBtn'),
      prestigeEarnedCounter: document.getElementById('prestigeEarnedCounter'),

      upgradesList: document.getElementById('upgradesList'),
      techTreeList: document.getElementById('techTreeList'),

      offlineModal: document.getElementById('offlineModal'),
      offlineDamage: document.getElementById('offlineDamage'),
      offlinePercent: document.getElementById('offlinePercent'),
      offlineReward: document.getElementById('offlineReward'),
      offlineOkBtn: document.getElementById('offlineOkBtn'),
    };

    const game = createGame(dom);

    return () => {
      // На данный момент явной очистки нет, оставляем заглушку
      void game;
    };
  }, []);

  return (
    <div id="app">
      <header className="top-bar">
        <div id="moneyDisplay" className="money-display">
          💰 Деньги: <span id="moneyValue">0</span>
        </div>
        <div className="prestige-display">
          💠 Технологии: <span id="techValue">0</span>
        </div>
      </header>

      <main className="main-layout">
        <aside className="abilities-panel">
          <h2>Способности</h2>
          <button className="ability-btn" id="rocketBtn">
            🚀 Ракета
            <br />
            <span className="ability-desc">-10% HP</span>
            <br />
            <span className="cooldown" data-cd="60">
              Готово
            </span>
          </button>
          <button className="ability-btn" id="quakeBtn">
            🌍 Землетрясение
            <br />
            <span className="ability-desc">x2 урон 5с</span>
            <br />
            <span className="cooldown" data-cd="90">
              Готово
            </span>
          </button>
          <button className="ability-btn" id="laserBtn">
            🔥 Лазер
            <br />
            <span className="ability-desc">быстрый урон</span>
            <br />
            <span className="cooldown" data-cd="45">
              Готово
            </span>
          </button>
        </aside>

        <section className="center-area">
          <div className="building-header">
            <h1 id="buildingName">Сарай</h1>
            <div className="hp-display">
              HP:
              <span id="hpText">0 / 0</span>
            </div>
          </div>
          <div className="hp-bar-wrapper">
            <div className="hp-bar-bg">
              <div id="hpBar" className="hp-bar-fill"></div>
            </div>
          </div>
          <div id="buildingArea" className="building-area">
            <div id="buildingBlocks" className="building-blocks"></div>
            <div id="debrisLayer" className="debris-layer" aria-hidden="true"></div>
          </div>
          <div id="floatingTexts" className="floating-text-layer"></div>
        </section>

        <aside className="progress-panel">
          <h2>Прогресс</h2>
          <div className="progress-row">
            <span>Здание:</span>
            <span id="buildingIndex"></span>
          </div>
          <div className="progress-row">
            <span>Всего заработано:</span>
            <span id="totalEarned">0</span>
          </div>
          <div className="progress-row">
            <span>Заработано:</span>
            <span id="prestigeEarnedCounter">0 / 500K</span>
          </div>
          <button id="prestigeBtn" className="prestige-btn" disabled>
            Перерождение
          </button>
        </aside>
      </main>

      <section className="tech-section">
        <h2>Дерево технологий</h2>
        <div id="techTreeList" className="tech-tree-list"></div>
      </section>

      <section className="upgrades-section">
        <h2>Апгрейды</h2>
        <div id="upgradesList" className="upgrades-list"></div>
      </section>

      <section id="offlineModal" className="modal hidden">
        <div className="modal-content">
          <h2>Пока вас не было...</h2>
          <p>
            Дроны нанесли
            <strong>
              <span id="offlineDamage">0</span>
            </strong>{' '}
            урона и разрушили
            <strong>
              <span id="offlinePercent">0</span>%
            </strong>{' '}
            здания.
          </p>
          <p>
            Награда:
            <strong>
              <span id="offlineReward">0</span>
            </strong>
          </p>
          <div className="modal-actions">
            <button id="offlineOkBtn">Забрать</button>
          </div>
        </div>
      </section>
    </div>
  );
};

