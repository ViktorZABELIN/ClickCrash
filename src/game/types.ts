export type UpgradeId =
  | 'clickPower'
  | 'clickMoney'
  | 'drones'
  | 'dronePower'
  | 'critChance'
  | 'critDamage'
  | 'abilityPower'
  | 'abilityCooldown'
  | 'scrapBonus';

export type AbilityId = 'rocket' | 'quake' | 'laser';

export type BoostId =
  | 'boostClickPower'
  | 'boostClickMoney'
  | 'boostDronePower'
  | 'boostDroneArmy';

export type TechBranch =
  | 'active'
  | 'drone'
  | 'economy'
  | 'qol'
  | 'ultimate'
  | 'abilities'
  | 'offline_plus'
  | 'mega';

export type TechId =
  | 'reinforced_tools'
  | 'destructive_strike'
  | 'emergency_drone'
  | 'precision_demolition'
  | 'improved_drones'
  | 'combat_algorithms'
  | 'offline_core'
  | 'swarm_protocol'
  | 'scrap_recycling'
  | 'demolition_contracts'
  | 'golden_debris'
  | 'bulk_contracts'
  | 'auto_clicker'
  | 'auto_abilities'
  | 'smart_upgrade'
  | 'overclock'
  | 'orbital_strike'
  | 'ability_core'
  | 'rapid_reload'
  | 'shockwave'
  | 'deep_cache'
  | 'efficient_idle'
  | 'auto_claim'
  | 'prestige_amplifier'
  | 'orbital_barrage';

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
  /** Min prestigeCount required to unlock this node (and its branch). */
  requiresPrestige?: number;
}

export interface UpgradeLevels {
  clickPower: number;
  clickMoney: number;
  drones: number;
  dronePower: number;
  critChance: number;
  critDamage: number;
  abilityPower: number;
  abilityCooldown: number;
  scrapBonus: number;
}

export interface SaveState {
  version: 6;
  money: number;
  totalEarned: number;
  currentBuildingIndex: number;
  currentHp: number;
  techPoints: number;
  prestigeCount: number;
  purchasedTech: TechId[];
  upgrades: UpgradeLevels;
  boosts?: Partial<Record<BoostId, number>>;
  lastSeen: number;
}

export interface OfflineResult {
  damage: number;
  fraction: number;
  reward: number;
}
