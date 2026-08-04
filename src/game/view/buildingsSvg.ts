/** Industrial SVG silhouettes for named buildings + procedural tail. */

const DAMAGE_LAYERS = `
  <g class="layer-dmg layer-dmg-1" aria-hidden="true">
    <path d="M42 118 58 92 70 110 88 78 102 104" fill="none" stroke="rgba(20,14,10,0.75)" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M118 70 132 98 148 82" fill="none" stroke="rgba(20,14,10,0.7)" stroke-width="2"/>
  </g>
  <g class="layer-dmg layer-dmg-2" aria-hidden="true">
    <path d="M55 55h14v18H55zM120 48h12v14h-12zM78 88h16v12H78z" fill="rgba(8,6,5,0.85)"/>
    <path d="M40 140 62 128 70 148 48 155Z" fill="rgba(90,55,30,0.55)"/>
  </g>
  <g class="layer-dmg layer-dmg-3" aria-hidden="true">
    <path d="M68 40 95 55 88 95 58 82Z" fill="rgba(12,10,8,0.9)"/>
    <path d="M130 90c8 10 10 24 4 38l-22-6c4-12 6-22 8-32z" fill="rgba(40,28,18,0.65)"/>
    <path d="M50 20 58 8 66 22" fill="none" stroke="rgba(160,90,40,0.45)" stroke-width="3"/>
  </g>
  <g class="layer-dmg layer-dmg-4" aria-hidden="true">
    <path d="M30 155 55 120 80 150 110 105 145 155 170 130 190 160H20Z" fill="rgba(55,42,30,0.82)"/>
    <path d="M70 70 95 95 85 130 55 110Z" fill="rgba(25,18,12,0.75)"/>
    <path d="M120 50 150 85 135 125 105 95Z" fill="rgba(30,22,14,0.7)"/>
  </g>
`;

function wrap(body: string, themeClass: string, style = ''): string {
  return `
    <div class="building-visual ${themeClass}" ${style ? `style="${style}"` : ''} aria-hidden="true">
      <svg class="building-svg" viewBox="0 0 200 170" preserveAspectRatio="xMidYMax meet" focusable="false">
        <defs>
          <linearGradient id="gSteel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--b-steel-hi)"/>
            <stop offset="100%" stop-color="var(--b-steel)"/>
          </linearGradient>
          <linearGradient id="gConcrete" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="var(--b-concrete-hi)"/>
            <stop offset="100%" stop-color="var(--b-concrete)"/>
          </linearGradient>
          <linearGradient id="gRust" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--b-rust-hi)"/>
            <stop offset="100%" stop-color="var(--b-rust)"/>
          </linearGradient>
        </defs>
        <ellipse cx="100" cy="158" rx="78" ry="8" fill="rgba(0,0,0,0.35)"/>
        ${body}
        ${DAMAGE_LAYERS}
      </svg>
    </div>
  `.trim();
}

const BUILDINGS: string[] = [
  // 0 Сарай
  wrap(
    `
    <path d="M28 95 100 48 172 95v55H28Z" fill="url(#gConcrete)" stroke="rgba(0,0,0,0.45)" stroke-width="2"/>
    <path d="M28 95 100 48 172 95" fill="none" stroke="var(--b-rust)" stroke-width="3"/>
    <path d="M100 48 108 42 180 88 172 95Z" fill="var(--b-rust)" opacity="0.85"/>
    <rect x="78" y="112" width="28" height="38" fill="var(--b-shadow)"/>
    <rect x="48" y="108" width="18" height="14" fill="var(--b-glass)"/>
    <rect x="134" y="108" width="18" height="14" fill="var(--b-glass)"/>
    <path d="M40 95h120" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
    `,
    'building-theme--shed',
  ),
  // 1 Дом
  wrap(
    `
    <path d="M36 88 100 40 164 88v62H36Z" fill="url(#gConcrete)" stroke="rgba(0,0,0,0.4)" stroke-width="2"/>
    <path d="M36 88 100 40 164 88" fill="var(--b-steel)" opacity="0.9"/>
    <rect x="58" y="100" width="20" height="22" fill="var(--b-glass)"/>
    <rect x="122" y="100" width="20" height="22" fill="var(--b-glass)"/>
    <rect x="88" y="112" width="24" height="38" fill="var(--b-shadow)"/>
    <rect x="70" y="70" width="12" height="16" fill="var(--b-rust)"/>
    <path d="M48 150h104" stroke="var(--b-rust)" stroke-width="3"/>
    `,
    'building-theme--house',
  ),
  // 2 Башня
  wrap(
    `
    <path d="M78 150V58l22-28 22 28v92Z" fill="url(#gSteel)" stroke="rgba(0,0,0,0.45)" stroke-width="2"/>
    <rect x="86" y="70" width="10" height="10" fill="var(--b-glass)"/>
    <rect x="104" y="70" width="10" height="10" fill="var(--b-glass)"/>
    <rect x="86" y="95" width="10" height="10" fill="var(--b-glass)"/>
    <rect x="104" y="95" width="10" height="10" fill="var(--b-glass)"/>
    <rect x="86" y="120" width="10" height="10" fill="var(--b-glass)"/>
    <rect x="104" y="120" width="10" height="10" fill="var(--b-glass)"/>
    <path d="M100 30v-14M92 22h16" stroke="var(--b-rust)" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M70 150h60" stroke="rgba(0,0,0,0.4)" stroke-width="4"/>
    `,
    'building-theme--tower',
  ),
  // 3 Небоскрёб
  wrap(
    `
    <rect x="60" y="28" width="80" height="122" fill="url(#gSteel)" stroke="rgba(0,0,0,0.45)" stroke-width="2"/>
    <rect x="68" y="36" width="28" height="106" fill="var(--b-glass)" opacity="0.85"/>
    <rect x="104" y="36" width="28" height="106" fill="var(--b-glass)" opacity="0.7"/>
    <path d="M60 52h80M60 76h80M60 100h80M60 124h80" stroke="rgba(0,0,0,0.35)" stroke-width="1.5"/>
    <rect x="92" y="28" width="16" height="10" fill="var(--b-rust)"/>
    <path d="M100 18v10" stroke="var(--b-rust)" stroke-width="2"/>
    `,
    'building-theme--skyscraper',
  ),
  // 4 Дворец
  wrap(
    `
    <path d="M24 150V95h152v55Z" fill="url(#gConcrete)" stroke="rgba(0,0,0,0.4)" stroke-width="2"/>
    <path d="M40 95V68l20-18 20 18 20-22 20 22 20-18 20 18v27Z" fill="url(#gSteel)" stroke="rgba(0,0,0,0.4)" stroke-width="2"/>
    <circle cx="60" cy="62" r="8" fill="var(--b-rust)"/>
    <circle cx="100" cy="52" r="10" fill="var(--b-rust)"/>
    <circle cx="140" cy="62" r="8" fill="var(--b-rust)"/>
    <rect x="88" y="112" width="24" height="38" fill="var(--b-shadow)"/>
    <rect x="48" y="110" width="16" height="18" fill="var(--b-glass)"/>
    <rect x="136" y="110" width="16" height="18" fill="var(--b-glass)"/>
    `,
    'building-theme--palace',
  ),
  // 5 Завод
  wrap(
    `
    <rect x="30" y="88" width="140" height="62" fill="url(#gConcrete)" stroke="rgba(0,0,0,0.4)" stroke-width="2"/>
    <rect x="42" y="48" width="22" height="40" fill="url(#gSteel)"/>
    <rect x="74" y="58" width="18" height="30" fill="url(#gSteel)"/>
    <rect x="120" y="40" width="26" height="48" fill="url(#gRust)"/>
    <path d="M48 48c6-14 14-22 18-28M83 58c4-10 8-16 12-22M133 40c6-12 12-20 18-28" fill="none" stroke="rgba(140,140,150,0.45)" stroke-width="4" stroke-linecap="round"/>
    <rect x="96" y="100" width="36" height="28" fill="var(--b-glass)"/>
    <path d="M30 110h140" stroke="var(--b-rust)" stroke-width="2"/>
    `,
    'building-theme--factory',
  ),
  // 6 Крепость
  wrap(
    `
    <path d="M28 150V78h24v-28h20v28h28v-36h20v36h28v-28h20v28h24v72Z" fill="url(#gConcrete)" stroke="rgba(0,0,0,0.45)" stroke-width="2"/>
    <rect x="48" y="100" width="14" height="20" fill="var(--b-shadow)"/>
    <rect x="90" y="96" width="20" height="28" fill="var(--b-shadow)"/>
    <rect x="138" y="100" width="14" height="20" fill="var(--b-shadow)"/>
    <path d="M28 78h144" stroke="var(--b-rust)" stroke-width="3"/>
    <path d="M70 50h12M118 42h12" stroke="var(--b-steel-hi)" stroke-width="3"/>
    `,
    'building-theme--fortress',
  ),
  // 7 Цитадель
  wrap(
    `
    <path d="M50 150 36 100 70 70 100 40 130 70 164 100 150 150Z" fill="url(#gSteel)" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
    <path d="M70 70 100 40 130 70 100 88Z" fill="var(--b-concrete)" opacity="0.9"/>
    <path d="M100 40 108 22 116 40" fill="var(--b-rust)"/>
    <path d="M60 110 80 95 90 120 70 128Z" fill="var(--b-shadow)"/>
    <path d="M110 120 120 95 140 110 128 128Z" fill="var(--b-shadow)"/>
    <path d="M88 128h24v22H88Z" fill="var(--b-shadow)"/>
    <path d="M45 100 30 88M155 100 170 88" stroke="var(--b-rust)" stroke-width="3" stroke-linecap="round"/>
    `,
    'building-theme--citadel',
  ),
  // 8 Мегаполис
  wrap(
    `
    <rect x="22" y="90" width="36" height="60" fill="url(#gConcrete)"/>
    <rect x="62" y="55" width="32" height="95" fill="url(#gSteel)"/>
    <rect x="98" y="70" width="28" height="80" fill="url(#gConcrete)"/>
    <rect x="130" y="40" width="40" height="110" fill="url(#gSteel)"/>
    <rect x="28" y="98" width="10" height="10" fill="var(--b-glass)"/>
    <rect x="40" y="114" width="10" height="10" fill="var(--b-glass)"/>
    <rect x="68" y="66" width="8" height="70" fill="var(--b-glass)" opacity="0.8"/>
    <rect x="82" y="66" width="8" height="70" fill="var(--b-glass)" opacity="0.55"/>
    <rect x="104" y="80" width="16" height="12" fill="var(--b-glass)"/>
    <rect x="138" y="50" width="10" height="90" fill="var(--b-glass)" opacity="0.75"/>
    <rect x="152" y="50" width="10" height="90" fill="var(--b-glass)" opacity="0.5"/>
    <path d="M22 150h148" stroke="var(--b-rust)" stroke-width="3"/>
    `,
    'building-theme--megapolis',
  ),
];

const PROC_PALETTES = [
  {
    steel: '#5c6678',
    steelHi: '#8b94a6',
    concrete: '#7d7668',
    concreteHi: '#a59c89',
    rust: '#b85a2e',
    rustHi: '#d4843a',
  },
  {
    steel: '#4f5d5a',
    steelHi: '#7e908c',
    concrete: '#6e6a60',
    concreteHi: '#968f80',
    rust: '#a34a28',
    rustHi: '#c46e36',
  },
  {
    steel: '#6a5f55',
    steelHi: '#9a8c7e',
    concrete: '#857a6a',
    concreteHi: '#b0a28e',
    rust: '#c45c2a',
    rustHi: '#e09040',
  },
  {
    steel: '#555e70',
    steelHi: '#8490a4',
    concrete: '#726c62',
    concreteHi: '#9c9486',
    rust: '#8f4a30',
    rustHi: '#b87042',
  },
] as const;

function proceduralStyle(index: number): string {
  const p = PROC_PALETTES[index % PROC_PALETTES.length];
  return [
    `--b-steel:${p.steel}`,
    `--b-steel-hi:${p.steelHi}`,
    `--b-concrete:${p.concrete}`,
    `--b-concrete-hi:${p.concreteHi}`,
    `--b-rust:${p.rust}`,
    `--b-rust-hi:${p.rustHi}`,
  ].join(';');
}

export function getBuildingMarkup(index: number): string {
  const safe = Math.max(0, Math.floor(index));
  if (safe < BUILDINGS.length) return BUILDINGS[safe];
  return wrap(
    `
    <rect x="30" y="80" width="40" height="70" fill="url(#gConcrete)"/>
    <rect x="72" y="45" width="36" height="105" fill="url(#gSteel)"/>
    <rect x="112" y="60" width="30" height="90" fill="url(#gConcrete)"/>
    <rect x="146" y="35" width="28" height="115" fill="url(#gRust)"/>
    <rect x="78" y="55" width="10" height="85" fill="var(--b-glass)" opacity="0.75"/>
    <rect x="92" y="55" width="10" height="85" fill="var(--b-glass)" opacity="0.5"/>
    <rect x="152" y="45" width="8" height="95" fill="var(--b-glass)" opacity="0.55"/>
    <path d="M30 150h144" stroke="rgba(0,0,0,0.45)" stroke-width="3"/>
    <path d="M160 35v-12M154 28h12" stroke="var(--b-steel-hi)" stroke-width="2"/>
    `,
    'building-theme--procedural',
    proceduralStyle(safe),
  );
}
