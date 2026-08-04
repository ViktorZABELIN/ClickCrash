import { withMoneyIcon } from './icons';
import type { GameDom } from './shell';

export class Vfx {
  constructor(private dom: GameDom) {}

  triggerShake(isLight: boolean): void {
    const area = this.dom.buildingArea;
    area.classList.remove('shake', 'shake-light', 'prestige-flash');
    void area.offsetHeight;
    area.classList.add(isLight ? 'shake-light' : 'shake');
    setTimeout(() => area.classList.remove('shake', 'shake-light'), isLight ? 250 : 400);
  }

  prestigeFlash(): void {
    const area = this.dom.buildingArea;
    area.classList.remove('prestige-flash');
    void area.offsetHeight;
    area.classList.add('prestige-flash');
    setTimeout(() => area.classList.remove('prestige-flash'), 700);
  }

  destroyFlash(): void {
    const area = this.dom.buildingArea;
    area.classList.remove('destroy-flash');
    void area.offsetHeight;
    area.classList.add('destroy-flash');
    setTimeout(() => area.classList.remove('destroy-flash'), 500);
  }

  showOrbitalLaser(): void {
    const laser = document.createElement('div');
    laser.className = 'orbital-laser';
    this.dom.buildingArea.appendChild(laser);
    setTimeout(() => laser.remove(), 1200);
  }

  showHitFlash(clientX: number, clientY: number): void {
    const area = this.dom.buildingArea;
    const rect = area.getBoundingClientRect();
    const el = document.createElement('div');
    el.className = 'hit-flash';
    el.style.left = `${clientX - rect.left}px`;
    el.style.top = `${clientY - rect.top}px`;
    area.appendChild(el);
    setTimeout(() => el.remove(), 180);
  }

  showFloatingText(
    amount: number,
    isCrit: boolean,
    clientX: number | null,
    clientY: number | null,
  ): void {
    const el = document.createElement('div');
    el.className = 'floating-text' + (isCrit ? ' floating-text--crit' : '');
    el.textContent = '-' + Math.floor(amount);
    const rect = this.dom.buildingArea.getBoundingClientRect();
    const x =
      clientX != null ? clientX - rect.left : Math.random() * rect.width * 0.6 + rect.width * 0.2;
    const y =
      clientY != null ? clientY - rect.top : Math.random() * rect.height * 0.4 + rect.height * 0.3;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    this.dom.floatingTexts.appendChild(el);
    setTimeout(() => el.remove(), 700);
  }

  showFloatingMoney(amount: number, clientX: number | null, clientY: number | null): void {
    const el = document.createElement('div');
    el.className = 'floating-text floating-text--money';
    el.innerHTML = '+' + withMoneyIcon(String(Math.floor(amount)));
    const rect = this.dom.buildingArea.getBoundingClientRect();
    const x =
      clientX != null
        ? clientX - rect.left + 18
        : Math.random() * rect.width * 0.6 + rect.width * 0.2;
    const y =
      clientY != null
        ? clientY - rect.top - 12
        : Math.random() * rect.height * 0.4 + rect.height * 0.3;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    this.dom.floatingTexts.appendChild(el);
    setTimeout(() => el.remove(), 700);
  }

  spawnDebris(count = 4): void {
    const container = this.dom.debrisLayer;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'debris-particle';
      p.style.left = Math.random() * 100 - 10 + '%';
      p.style.animationDelay = Math.random() * 0.15 + 's';
      container.appendChild(p);
      setTimeout(() => p.remove(), 800);
    }
  }
}
