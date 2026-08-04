import type { TechNode } from '../types';

export const TECH_TREE: TechNode[] = [
  {
    id: 'reinforced_tools',
    name: 'Усиленные инструменты',
    desc: '+20% урона за клик',
    cost: 1,
    branch: 'active',
  },
  {
    id: 'destructive_strike',
    name: 'Разрушительный удар',
    desc: '5% шанс нанести 8× урон кликом',
    cost: 3,
    branch: 'active',
    requires: 'reinforced_tools',
  },
  {
    id: 'emergency_drone',
    name: 'Аварийный дрон',
    desc: '5% шанс: дрон поддержки на 20 с (50% DPS)',
    cost: 6,
    branch: 'active',
    requires: 'destructive_strike',
  },
  {
    id: 'improved_drones',
    name: 'Улучшенные дроны',
    desc: '+25% урона дронов',
    cost: 1,
    branch: 'drone',
  },
  {
    id: 'combat_algorithms',
    name: 'Боевые алгоритмы',
    desc: 'У дронов 5% шанс нанести 5× урон',
    cost: 4,
    branch: 'drone',
    requires: 'improved_drones',
  },
  {
    id: 'offline_core',
    name: 'Оффлайн-ядро',
    desc: 'Оффлайн-прогресс с эффективностью 70%',
    cost: 7,
    branch: 'drone',
    requires: 'combat_algorithms',
  },
  {
    id: 'scrap_recycling',
    name: 'Переработка лома',
    desc: '+20% денег за разрушение',
    cost: 2,
    branch: 'economy',
  },
  {
    id: 'demolition_contracts',
    name: 'Контракты на снос',
    desc: 'Новое здание: +10% от его стоимости',
    cost: 5,
    branch: 'economy',
    requires: 'scrap_recycling',
  },
  {
    id: 'golden_debris',
    name: 'Золотой мусор',
    desc: '5% шанс получить 3× деньги за разрушение',
    cost: 8,
    branch: 'economy',
    requires: 'demolition_contracts',
  },
  {
    id: 'auto_clicker',
    name: 'Автокликер',
    desc: '5 автоматических кликов в секунду',
    cost: 3,
    branch: 'qol',
  },
  {
    id: 'auto_abilities',
    name: 'Автоспособности',
    desc: 'Способности срабатывают сами по готовности',
    cost: 6,
    branch: 'qol',
    requires: 'auto_clicker',
  },
  {
    id: 'smart_upgrade',
    name: 'Умные апгрейды',
    desc: 'Покупает самый дешёвый апгрейд каждые 3 с',
    cost: 9,
    branch: 'qol',
    requires: 'auto_abilities',
  },
  {
    id: 'orbital_strike',
    name: 'Орбитальный удар',
    desc: 'Каждые 30 с: 5% ОЗ здания (нужно 6+ технологий)',
    cost: 12,
    branch: 'ultimate',
  },
];

export const BRANCH_ORDER = ['active', 'drone', 'economy', 'qol', 'ultimate'] as const;

export const BRANCH_NAMES: Record<(typeof BRANCH_ORDER)[number], string> = {
  active: 'Клик',
  drone: 'Дроны',
  economy: 'Экономика',
  qol: 'Удобство',
  ultimate: 'Ультимативная',
};

export function getTechName(id: string): string {
  return TECH_TREE.find((n) => n.id === id)?.name ?? id;
}
