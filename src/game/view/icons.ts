/** Inline SVG icons — industrial line/fill, currentColor. */

function icon(body: string, className = 'ui-icon'): string {
  return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
}

const stroke = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
const fillSoft = 'fill="currentColor" opacity="0.2"';

export const ICON_MONEY = icon(
  `
  <circle cx="12" cy="12" r="9.5" ${stroke}/>
  <circle cx="12" cy="12" r="7" ${fillSoft}/>
  <path d="M12 7.2v9.6M9.2 9.4c.7-1 1.7-1.5 2.8-1.5 1.7 0 3 1 3 2.4 0 1.3-1 2-2.7 2.4l-1.3.3c-1.5.3-2.4.9-2.4 2.1 0 1.3 1.2 2.3 3.1 2.3 1.3 0 2.3-.5 3-1.4" ${stroke}/>
`,
  'stat-icon ui-icon',
).trim();

export const ICON_TECH = icon(
  `
  <path d="M12 2.8 20.2 8v8L12 21.2 3.8 16V8L12 2.8Z" ${fillSoft} stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M12 7.2v9.6M8.6 9.5 12 11.4l3.4-1.9M8.6 14.5 12 12.6l3.4 1.9" ${stroke}/>
`,
  'stat-icon ui-icon',
).trim();

function abilityIcon(body: string): string {
  return icon(body, 'ability-icon ui-icon');
}

function cardIcon(body: string): string {
  return icon(body, 'card-icon ui-icon');
}

export const ABILITY_ICONS = {
  rocket: abilityIcon(`
    <path d="M12 3.2c2.2 2.4 3.4 5.2 3.4 8.2 0 2.2-.6 4-1.6 5.6H10.2c-1-1.6-1.6-3.4-1.6-5.6 0-3 1.2-5.8 3.4-8.2Z" ${fillSoft} stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M10.4 17.2 9 21l3-1.2L15 21l-1.4-3.8" ${stroke}/>
    <path d="M9.2 12.5H6.8L5 10.8M14.8 12.5h2.4L19 10.8" ${stroke}/>
    <circle cx="12" cy="9.2" r="1.2" fill="currentColor"/>
  `),
  quake: abilityIcon(`
    <path d="M3.5 14.5h3.2l1.4-3.2 2.2 6.2 2.1-8.2 1.8 5.2H20.5" ${stroke}/>
    <path d="M5 18.5h14M7.5 6.2 6 4.5M12 5.2V3.2M16.5 6.2 18 4.5" ${stroke}/>
    <path d="M4 10h2.5M17.5 10H20" ${stroke}/>
  `),
  laser: abilityIcon(`
    <path d="M5 12h8.5" ${stroke}/>
    <path d="M13.5 9.2 19.5 7.5v9L13.5 14.8V9.2Z" ${fillSoft} stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="5" cy="12" r="2.2" ${fillSoft} stroke="currentColor" stroke-width="1.6"/>
    <path d="M19.5 8.8v6.4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" opacity="0.55"/>
  `),
} as const;

export const UPGRADE_ICONS = {
  clickPower: cardIcon(`
    <path d="M10.2 3.5 8 13.2h3.2L9.8 20.5 16.5 9.2h-3.4L15 3.5H10.2Z" ${fillSoft} stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  `),
  clickMoney: cardIcon(`
    <circle cx="12" cy="12" r="8.2" ${stroke}/>
    <path d="M12 7.5v9M9.5 9.2c.6-.9 1.5-1.3 2.5-1.3 1.5 0 2.6.9 2.6 2.1s-.9 1.8-2.4 2.1l-1.1.3c-1.3.3-2.1.8-2.1 1.9 0 1.2 1.1 2 2.8 2 1.1 0 2-.4 2.6-1.2" ${stroke}/>
    <path d="M16.8 5.2 18.5 4M7.2 18.8 5.5 20" ${stroke}/>
  `),
  drones: cardIcon(`
    <rect x="8.2" y="9.2" width="7.6" height="5.2" rx="1.2" ${fillSoft} stroke="currentColor" stroke-width="1.6"/>
    <path d="M8.2 11.2H5.2L3.5 9.5M15.8 11.2h3l1.7-1.7M12 9.2V7.2M10.2 14.4 9 17.2M13.8 14.4 15 17.2" ${stroke}/>
    <circle cx="12" cy="11.8" r="1" fill="currentColor"/>
  `),
  dronePower: cardIcon(`
    <rect x="8.2" y="9" width="7.6" height="5.4" rx="1.2" ${fillSoft} stroke="currentColor" stroke-width="1.6"/>
    <path d="M5 10.5 8.2 11.5M19 10.5 15.8 11.5M12 9V6.8M10 14.4 8.5 18M14 14.4 15.5 18" ${stroke}/>
    <path d="M10.5 11.2h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  `),
  critChance: cardIcon(`
    <circle cx="12" cy="12" r="8.2" ${stroke}/>
    <circle cx="12" cy="12" r="4.8" ${stroke}/>
    <circle cx="12" cy="12" r="1.4" fill="currentColor"/>
    <path d="M12 3.8V6M12 18v2.2M3.8 12H6M18 12h2.2" ${stroke}/>
  `),
  critDamage: cardIcon(`
    <path d="M12 3.5 14.2 9.2 20.2 9.8 15.8 13.8 17.2 20 12 16.8 6.8 20 8.2 13.8 3.8 9.8 9.8 9.2 12 3.5Z" ${fillSoft} stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  `),
  abilityPower: cardIcon(`
    <path d="M7 16.5 12 4.5 17 16.5H7Z" ${fillSoft} stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M9.5 12h5" ${stroke}/>
  `),
  abilityCooldown: cardIcon(`
    <circle cx="12" cy="12" r="8" ${stroke}/>
    <path d="M12 7.5v5l3.2 1.8" ${stroke}/>
  `),
  scrapBonus: cardIcon(`
    <path d="M6.5 15.5 9 8.5 12 12.5 14.5 7.5 17.5 15.5Z" ${fillSoft} stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M5 18h14" ${stroke}/>
  `),
} as const;

export const TECH_ICONS = {
  reinforced_tools: cardIcon(`
    <path d="M8.5 14.5 5.2 17.8M10.8 12.2 7.5 8.8c-.8-.8-.8-2.2.2-3.1 1-.9 2.4-.9 3.2-.1l.8.8" ${stroke}/>
    <path d="M12.5 10.5 18.8 4.2c1.2 1.2 1.5 2.8.6 4.2L13.8 14" ${stroke}/>
    <path d="M11.2 13.8 4.5 20.2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
  `),
  destructive_strike: cardIcon(`
    <path d="M5 12h6.5L13 7.5 15.5 16 17 12h2.5" ${stroke}/>
    <path d="M8.5 6.5 7 4.8M12 5.5V3.8M15.5 6.5 17 4.8" ${stroke}/>
  `),
  emergency_drone: cardIcon(`
    <rect x="8" y="9.5" width="8" height="5" rx="1.2" ${fillSoft} stroke="currentColor" stroke-width="1.6"/>
    <path d="M8 11.5H5L3.5 10M16 11.5h3L20.5 10M12 9.5V7.5M10.2 14.5 9 17.5M13.8 14.5 15 17.5" ${stroke}/>
    <path d="M12 4.2v2.2M10.5 5.2h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  `),
  improved_drones: cardIcon(`
    <rect x="7.5" y="9" width="9" height="5.5" rx="1.3" ${fillSoft} stroke="currentColor" stroke-width="1.6"/>
    <path d="M7.5 11.2H4.8L3.2 9.5M16.5 11.2h2.7L20.8 9.5M12 9V6.5" ${stroke}/>
    <path d="M9.5 12h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  `),
  combat_algorithms: cardIcon(`
    <rect x="4.5" y="5.5" width="15" height="13" rx="1.5" ${stroke}/>
    <path d="M8 9.5h3.5L13 14l2-3h2.5" ${stroke}/>
    <circle cx="8" cy="16" r="0.8" fill="currentColor"/><circle cx="12" cy="16" r="0.8" fill="currentColor"/><circle cx="16" cy="16" r="0.8" fill="currentColor"/>
  `),
  offline_core: cardIcon(`
    <circle cx="12" cy="12" r="8.2" ${stroke}/>
    <circle cx="12" cy="12" r="3.2" ${fillSoft} stroke="currentColor" stroke-width="1.5"/>
    <path d="M12 4.5V7M12 17v2.5M4.5 12H7M17 12h2.5" ${stroke}/>
    <path d="M7.2 7.2 8.8 8.8M15.2 15.2l1.6 1.6M16.8 7.2 15.2 8.8M8.8 15.2 7.2 16.8" ${stroke}/>
  `),
  scrap_recycling: cardIcon(`
    <path d="M8 8.5A5.5 5.5 0 0 1 17.2 10" ${stroke}/>
    <path d="M16 15.5A5.5 5.5 0 0 1 6.8 14" ${stroke}/>
    <path d="M15.2 7.2 17.5 10l-3 .2M8.8 16.8 6.5 14l3-.2" ${stroke}/>
    <rect x="10" y="10" width="4" height="4" rx="0.6" ${fillSoft} stroke="currentColor" stroke-width="1.4"/>
  `),
  demolition_contracts: cardIcon(`
    <path d="M7 5.5h10v13H7z" ${stroke}/>
    <path d="M9.5 9h5M9.5 12h5M9.5 15h3.5" ${stroke}/>
    <path d="M14.5 4.5v2.5h2.5" ${stroke}/>
  `),
  golden_debris: cardIcon(`
    <path d="M7 14.5 9.5 8.5 12 12.5 14.2 7.5 17 14.5Z" ${fillSoft} stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M5.5 17.5h13" ${stroke}/>
    <path d="M9 17.5 8 20M12 17.5v2.5M15 17.5l1 2.5" ${stroke}/>
  `),
  auto_clicker: cardIcon(`
    <path d="M9 4.5h4.5l1.5 3H18v4.5l-2 1.2V18H8.5v-4.2L6.5 12V8h3L9 4.5Z" ${fillSoft} stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M11.5 11.5v4" ${stroke}/>
  `),
  auto_abilities: cardIcon(`
    <circle cx="12" cy="12" r="8" ${stroke}/>
    <path d="M12 7.5v5l3 1.8" ${stroke}/>
    <path d="M8.2 5.8 6.5 4.2M15.8 5.8 17.5 4.2" ${stroke}/>
  `),
  smart_upgrade: cardIcon(`
    <path d="M12 4.2 13.8 8.5l4.5.5-3.4 3.1.9 4.5L12 14.4 8.2 16.6l.9-4.5-3.4-3.1 4.5-.5L12 4.2Z" ${fillSoft} stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="12" cy="11.2" r="1.3" fill="currentColor"/>
  `),
  orbital_strike: cardIcon(`
    <circle cx="12" cy="8" r="2.4" ${fillSoft} stroke="currentColor" stroke-width="1.5"/>
    <path d="M12 10.5v4.5M8.5 12.5 12 15l3.5-2.5" ${stroke}/>
    <path d="M6 19.2h12" ${stroke}/>
    <path d="M9 16.5 7.5 19.2M15 16.5 16.5 19.2" ${stroke}/>
  `),
  precision_demolition: cardIcon(`
    <path d="M12 4.5 14 10h5l-4 3.2 1.5 5.3L12 15.2 7.5 18.5 9 13.2 5 10h5L12 4.5Z" ${fillSoft} stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
  `),
  swarm_protocol: cardIcon(`
    <rect x="4" y="10" width="5" height="3.5" rx="0.8" ${stroke}/>
    <rect x="9.5" y="9" width="5" height="3.5" rx="0.8" ${fillSoft} stroke="currentColor" stroke-width="1.5"/>
    <rect x="15" y="10" width="5" height="3.5" rx="0.8" ${stroke}/>
  `),
  bulk_contracts: cardIcon(`
    <path d="M6 6.5h12v13H6z" ${stroke}/>
    <path d="M9 10h6M9 13h6M9 16h4" ${stroke}/>
  `),
  overclock: cardIcon(`
    <circle cx="12" cy="12" r="8" ${stroke}/>
    <path d="M12 6.5v5.5l4 2.2" ${stroke}/>
    <path d="M8 5.5 6.5 4M16 5.5 17.5 4" ${stroke}/>
  `),
  ability_core: cardIcon(`
    <path d="M7 16.5 12 4.5 17 16.5H7Z" ${fillSoft} stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  `),
  rapid_reload: cardIcon(`
    <circle cx="12" cy="12" r="8" ${stroke}/>
    <path d="M12 7v5l3 1.6M8.2 6.2 6.8 4.8M15.8 6.2 17.2 4.8" ${stroke}/>
  `),
  shockwave: cardIcon(`
    <path d="M4 14.5h3l1.2-3 2 6 1.8-8 1.6 5H20" ${stroke}/>
  `),
  deep_cache: cardIcon(`
    <circle cx="12" cy="12" r="8" ${stroke}/>
    <circle cx="12" cy="12" r="3" ${fillSoft} stroke="currentColor" stroke-width="1.5"/>
  `),
  efficient_idle: cardIcon(`
    <path d="M6 16.5c2-6 4-9 6-11 2 2 4 5 6 11" ${stroke}/>
    <path d="M8 16.5h8" ${stroke}/>
  `),
  auto_claim: cardIcon(`
    <path d="M7 12h10l-1.5 6H8.5L7 12Z" ${fillSoft} stroke="currentColor" stroke-width="1.5"/>
    <path d="M9 8.5h6v3.5H9z" ${stroke}/>
  `),
  prestige_amplifier: cardIcon(`
    <path d="M12 3.8 14 9l5 .6-3.8 3.4 1 5L12 15.2 7.8 18l1-5L5 9.6 10 9 12 3.8Z" ${fillSoft} stroke="currentColor" stroke-width="1.4"/>
  `),
  orbital_barrage: cardIcon(`
    <circle cx="8" cy="7" r="1.8" ${stroke}/>
    <circle cx="16" cy="7" r="1.8" ${stroke}/>
    <path d="M8 9v5M16 9v5M6 18h12" ${stroke}/>
  `),
} as const;

/** Compact drone glyph for HUD / stats (same art as upgrade icon). */
export const ICON_DRONE = UPGRADE_ICONS.drones.replace('card-icon ui-icon', 'stat-icon ui-icon');

export function withMoneyIcon(valueHtml: string): string {
  return `<span class="amount-with-icon">${ICON_MONEY}<span class="amount-value">${valueHtml}</span></span>`;
}

export function withTechIcon(valueHtml: string): string {
  return `<span class="amount-with-icon">${ICON_TECH}<span class="amount-value">${valueHtml}</span></span>`;
}

export function getUpgradeIcon(id: string): string {
  return UPGRADE_ICONS[id as keyof typeof UPGRADE_ICONS] ?? '';
}

export function getTechIcon(id: string): string {
  return TECH_ICONS[id as keyof typeof TECH_ICONS] ?? '';
}

export function getAbilityIcon(id: string): string {
  return ABILITY_ICONS[id as keyof typeof ABILITY_ICONS] ?? '';
}
