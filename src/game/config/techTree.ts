import type { TechBranch, TechNode } from '../types';
import { BRANCH_PRESTIGE_GATES } from './balance';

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
    id: 'precision_demolition',
    name: 'Точный снос',
    desc: '+15% урона за клик',
    cost: 10,
    branch: 'active',
    requires: 'emergency_drone',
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
    id: 'swarm_protocol',
    name: 'Протокол роя',
    desc: '+20% урона дронов',
    cost: 11,
    branch: 'drone',
    requires: 'offline_core',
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
    id: 'bulk_contracts',
    name: 'Оптовые контракты',
    desc: '+15% денег за разрушение',
    cost: 12,
    branch: 'economy',
    requires: 'golden_debris',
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
    id: 'overclock',
    name: 'Разгон',
    desc: 'Умные апгрейды срабатывают каждые 2 с',
    cost: 13,
    branch: 'qol',
    requires: 'smart_upgrade',
  },
  {
    id: 'orbital_strike',
    name: 'Орбитальный удар',
    desc: 'Каждые 30 с: 5% ОЗ здания (нужно 6+ технологий)',
    cost: 12,
    branch: 'ultimate',
  },
  {
    id: 'ability_core',
    name: 'Ядро способностей',
    desc: '+10% силы способностей',
    cost: 4,
    branch: 'abilities',
    requiresPrestige: BRANCH_PRESTIGE_GATES.abilities,
  },
  {
    id: 'rapid_reload',
    name: 'Быстрая перезарядка',
    desc: '−10% КД способностей',
    cost: 8,
    branch: 'abilities',
    requires: 'ability_core',
    requiresPrestige: BRANCH_PRESTIGE_GATES.abilities,
  },
  {
    id: 'shockwave',
    name: 'Ударная волна',
    desc: 'Землетрясение сразу снимает 3% ОЗ',
    cost: 12,
    branch: 'abilities',
    requires: 'rapid_reload',
    requiresPrestige: BRANCH_PRESTIGE_GATES.abilities,
  },
  {
    id: 'deep_cache',
    name: 'Глубокий кэш',
    desc: 'Оффлайн-кап 4 часа',
    cost: 6,
    branch: 'offline_plus',
    requiresPrestige: BRANCH_PRESTIGE_GATES.offline_plus,
  },
  {
    id: 'efficient_idle',
    name: 'Эффективный idle',
    desc: 'Оффлайн-эффективность 85%',
    cost: 10,
    branch: 'offline_plus',
    requires: 'deep_cache',
    requiresPrestige: BRANCH_PRESTIGE_GATES.offline_plus,
  },
  {
    id: 'auto_claim',
    name: 'Автосбор',
    desc: 'Оффлайн-награда забирается сама',
    cost: 14,
    branch: 'offline_plus',
    requires: 'efficient_idle',
    requiresPrestige: BRANCH_PRESTIGE_GATES.offline_plus,
  },
  {
    id: 'prestige_amplifier',
    name: 'Усилитель перерождения',
    desc: '+25% очков технологий за перерождение',
    cost: 10,
    branch: 'mega',
    requiresPrestige: BRANCH_PRESTIGE_GATES.mega,
  },
  {
    id: 'orbital_barrage',
    name: 'Орбитальный залп',
    desc: 'Орбитальный удар каждые 20 с',
    cost: 18,
    branch: 'mega',
    requires: 'prestige_amplifier',
    requiresPrestige: BRANCH_PRESTIGE_GATES.mega,
  },
];

export const BRANCH_ORDER = [
  'active',
  'drone',
  'economy',
  'qol',
  'ultimate',
  'abilities',
  'offline_plus',
  'mega',
] as const satisfies readonly TechBranch[];

export const BRANCH_NAMES: Record<(typeof BRANCH_ORDER)[number], string> = {
  active: 'Клик',
  drone: 'Дроны',
  economy: 'Экономика',
  qol: 'Удобство',
  ultimate: 'Ультимативная',
  abilities: 'Способности',
  offline_plus: 'Оффлайн+',
  mega: 'Мега',
};

export function getBranchPrestigeGate(branch: TechBranch): number {
  switch (branch) {
    case 'abilities':
      return BRANCH_PRESTIGE_GATES.abilities;
    case 'offline_plus':
      return BRANCH_PRESTIGE_GATES.offline_plus;
    case 'mega':
      return BRANCH_PRESTIGE_GATES.mega;
    case 'active':
    case 'drone':
    case 'economy':
    case 'qol':
    case 'ultimate':
      return 0;
    default: {
      const _exhaustive: never = branch;
      return _exhaustive;
    }
  }
}

export function getTechName(id: string): string {
  return TECH_TREE.find((n) => n.id === id)?.name ?? id;
}
