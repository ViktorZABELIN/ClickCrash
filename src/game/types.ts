export type UpgradeId =
  | 'clickPower'
  | 'clickMoney'
  | 'drones'
  | 'dronePower'
  | 'critChance'
  | 'critDamage';

export type AbilityId = 'rocket' | 'quake' | 'laser';

export type TechBranch = 'active' | 'drone' | 'economy' | 'qol' | 'ultimate';

export type TechId =
  | 'reinforced_tools'
  | 'destructive_strike'
  | 'emergency_drone'
  | 'improved_drones'
  | 'combat_algorithms'
  | 'offline_core'
  | 'scrap_recycling'
  | 'demolition_contracts'
  | 'golden_debris'
  | 'auto_clicker'
  | 'auto_abilities'
  | 'smart_upgrade'
  | 'orbital_strike';

export interface Building {
  id: string;
  name: string;
  maxHp: number;
  reward: number;
  index: number;
}

export interface TechNode {
  id: TechId;
  name: string;
  desc: string;
  cost: number;
  branch: TechBranch;
  requires?: TechId;
}

export interface UpgradeLevels {
  clickPower: number;
  clickMoney: number;
  drones: number;
  dronePower: number;
  critChance: number;
  critDamage: number;
}

export interface SaveState {
  version: 5;
  money: number;
  totalEarned: number;
  currentBuildingIndex: number;
  currentHp: number;
  techPoints: number;
  purchasedTech: TechId[];
  upgrades: UpgradeLevels;
  lastSeen: number;
}

export interface OfflineResult {
  damage: number;
  fraction: number;
  reward: number;
}
