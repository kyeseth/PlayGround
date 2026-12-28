// Hand-drawn inline SVG icon set. Everything is stroke-based so icons inherit the UI palette.
const wrap = (body, extra = '') =>
  `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${body}</svg>`;

export const ICONS = {
  hatchet: wrap(`
    <path d="M14 41 31 13" stroke-width="4.2"/>
    <path d="M11 42.5 16.5 39" />
    <path d="M25 8c6.5-2.4 12 .4 15.5 8.5-5 1.2-11.5 3.6-17.5 9.3l-5.6-5.4C20.4 15 22.3 10.8 25 8Z" fill="currentColor" fill-opacity=".18"/>
    <path d="M21.8 20.6 25 26" stroke-width="1.8"/>
    <path d="M26.5 30.5 31 29.6" stroke-width="1.8"/>
  `),
  spear: wrap(`
    <path d="M8 41 35 11" stroke-width="3.5"/>
    <path d="M31.5 7.2 43 5 40.8 16.5 35 11Z" fill="currentColor" fill-opacity=".22"/>
    <path d="M28.8 17.2 34.4 21.8M25.4 21 30.7 25.2" stroke-width="1.8"/>
  `),
  rifle: wrap(`
    <path d="M4.5 29.5 13 24l8.5 2.2L41 22.6l2.5 4.8-17.8 4.2-5.2 2.8-1.2 6.1-6.6.7 1.8-8.6-8.5.6Z" fill="currentColor" fill-opacity=".16"/>
    <path d="M28.5 24.2 31 18.7l7.5-.5 1.7 4.5" />
    <circle cx="35" cy="19.5" r="1.2" fill="currentColor"/>
    <path d="M17 32.2 22 30" stroke-width="1.8"/>
  `),
  torch: wrap(`
    <path d="M17 42 26 25" stroke-width="4"/>
    <path d="M20 26.5 31 31" stroke-width="2.6"/>
    <path d="M27.5 24c-4-4.5-1.5-7.8 1.8-12 4.2 3 8 6.8 4.8 12-1.2 2-4 3.2-6.6 0Z" fill="currentColor" fill-opacity=".25"/>
    <path d="M29 21.5c-1.4-2-.3-3.7 1.2-5.7 1.8 1.8 3.2 3.6 1.6 5.7" stroke-width="1.8"/>
  `),
  bandage: wrap(`
    <rect x="7" y="18" width="31" height="18" rx="6" transform="rotate(-32 22 27)" fill="currentColor" fill-opacity=".14"/>
    <path d="M18 21.5 26.5 27M16.5 25l8.5 5.5" stroke-width="1.8"/>
    <path d="M34.5 10.5v9M30 15h9" stroke-width="2.8"/>
  `),
  food: wrap(`
    <path d="M14 16.5h20l1.8 20.5a3.5 3.5 0 0 1-3.5 3.8H15.7a3.5 3.5 0 0 1-3.5-3.8Z" fill="currentColor" fill-opacity=".16"/>
    <ellipse cx="24" cy="16.5" rx="10" ry="3.6"/>
    <path d="M12.8 25.5c6 2.8 16.5 2.7 22.5 0M13.5 34.8c5.5-2.2 15.5-2.2 21 0" stroke-width="1.8"/>
    <path d="M21 30.2c1.6 2.6 4.4 2.6 6 0" />
  `),
  water: wrap(`
    <path d="M19 8h10M21 8v6.5l-6.2 8.2A12.5 12.5 0 0 0 23.8 42h.4A12.5 12.5 0 0 0 33.2 22.7L27 14.5V8" fill="currentColor" fill-opacity=".14"/>
    <path d="M14.5 28.5c3.2-2.2 6.2 2.2 9.5 0s6.3 2.2 9.5 0" stroke-width="2"/>
    <path d="M20.5 34.5c2.3 1.4 4.7 1.4 7 0" stroke-width="1.8"/>
  `),
  campfire: wrap(`
    <path d="M10 39 37 32M14 32l21 8" stroke-width="4"/>
    <path d="M24 8c-1.5 6-9 9-8 17 1 4.5 4.5 7 8 7s7-2.5 8-7c1-5.2-2.5-8.6-4.5-11.5-.7 2.5-2 3.7-3.5 4.5.8-3.5.8-6.5 0-10Z" fill="currentColor" fill-opacity=".22"/>
    <path d="M24 32c-2.4-.6-3.5-2.7-2.4-4.9.8-1.6 1.8-2.5 3-4.2 1.3 2.1 3.6 3.5 3.2 6.1-.3 1.9-1.7 3-3.8 3Z" stroke-width="1.8"/>
  `),
  barricade: wrap(`
    <path d="M7 16h34v8H7zM7 29h34v8H7z" fill="currentColor" fill-opacity=".16"/>
    <path d="M13 11v29M35 11v29" stroke-width="3.2"/>
    <path d="M10 30 36 17M11 28l24 13" stroke-width="2.2"/>
    <path d="M16 11l4-4 5 5 5-4 4 4" stroke-width="2"/>
  `),
  wood: wrap(`
    <path d="M6 31.5 27 15l15 3.5-21 17Z" fill="currentColor" fill-opacity=".14"/>
    <path d="M27 15c3.6 2.2 6.6 3 15 3.5M21 28.5c3.5-2.5 15-10 21-13.5" stroke-width="1.8"/>
    <path d="M9 17.5 28 8l13 4-20 11.5Z" fill="currentColor" fill-opacity=".14"/>
    <path d="M28 8c4.2 2 7.6 2.5 13 4" />
    <circle cx="12.5" cy="29.5" r="2.4" stroke-width="1.6"/>
  `),
  stone: wrap(`
    <path d="M10 31 15.5 14 30 8.5 41 20l-3.5 17-16.5 5.5Z" fill="currentColor" fill-opacity=".16"/>
    <path d="M15.5 14 25 22l16-2M25 22l-4 20M25 22l12.5 15" stroke-width="1.8"/>
  `),
  cloth: wrap(`
    <path d="M8.5 17.5 33 9l7.5 12.5L39 35l-24.5 5.5L6 28Z" fill="currentColor" fill-opacity=".14"/>
    <path d="M8.5 17.5 29 22.5 40.5 21.5M29 22.5l-3.5 17.5M29 22.5 35 15" stroke-width="1.8"/>
    <path d="M13.5 27.5c2 1.7 4 1.3 6-.8" stroke-width="1.6"/>
  `),
  scrap: wrap(`
    <path d="M8 15.5 22 8l8 5.5-5 7-8.5-2-6.5 5Z" fill="currentColor" fill-opacity=".16"/>
    <path d="M27 33.5 32 23l9 2.5-2 12.5-8.5 3Z" fill="currentColor" fill-opacity=".16"/>
    <circle cx="19.5" cy="27.5" r="6.5" fill="currentColor" fill-opacity=".12"/>
    <circle cx="19.5" cy="27.5" r="2.2" />
    <path d="M19.5 18.2v2.7M19.5 34.1v2.7M10.2 27.5h2.7M26.1 27.5h2.7M13.1 21.1l1.9 1.9M24 32l1.9 1.9M25.9 21.1 24 23M15 32l-1.9 1.9" stroke-width="2"/>
  `),
  berries: wrap(`
    <path d="M24 18c-2-7-8-10-13-8 2 5 6 8 13 8Z" fill="currentColor" fill-opacity=".2"/>
    <path d="M24 18c3-6 8-8 13-6-1.5 5-6 7.5-13 6Z" fill="currentColor" fill-opacity=".2"/>
    <circle cx="16" cy="27" r="6.5" fill="currentColor" fill-opacity=".2"/>
    <circle cx="30" cy="26" r="6" fill="currentColor" fill-opacity=".2"/>
    <circle cx="23" cy="36" r="6.2" fill="currentColor" fill-opacity=".2"/>
  `),
  canned: wrap(`
    <path d="M13 15.5h22l1.5 22a3.5 3.5 0 0 1-3.5 3.7H15a3.5 3.5 0 0 1-3.5-3.7Z" fill="currentColor" fill-opacity=".16"/>
    <ellipse cx="24" cy="15.5" rx="11" ry="4"/>
    <path d="M12.4 23.5h23.2M13 35.5h22" stroke-width="1.8"/>
    <path d="M24 27c-2.7 2.8-3.8 4.5-3.8 6a3.8 3.8 0 0 0 7.6 0c0-1.5-1.1-3.2-3.8-6Z" fill="currentColor" stroke-width="1.6"/>
  `),
  rawMeat: wrap(`
    <path d="M31.5 11.5c5.5-2.2 10.5 2.8 8.3 8.3-1.3 3.2-4.5 5.3-7.3 8.1L20.8 39.6a6.5 6.5 0 0 1-9.2-9.2L23.3 18.7c2.8-2.8 4.9-6 8.2-7.2Z" fill="currentColor" fill-opacity=".16"/>
    <path d="M15.5 32.5a4 4 0 0 0 4 2M26.5 20.5c2.1.2 4 2.1 4.2 4.2" stroke-width="1.8"/>
  `),
  cookedMeat: wrap(`
    <path d="M31.5 13.5c5.5-2.2 10.5 2.8 8.3 8.3-1.3 3.2-4.5 5.3-7.3 8.1L21.8 39.6a6.5 6.5 0 0 1-9.2-9.2L23.3 19.7c2.8-2.8 4.9-5 8.2-6.2Z" fill="currentColor" fill-opacity=".26"/>
    <path d="M12 25c2.6-1.6 5.2-1.2 7.4 1M19.5 34.5c3.6-.5 6.9-2.9 9.2-6.5" stroke-width="1.8"/>
    <path d="M18 7.5c-1.2 2 .6 3.1 0 5M24.5 5.5c-1.4 2.3.7 3.5 0 5.6" stroke-width="1.8"/>
  `),
  dirtyWater: wrap(`
    <path d="M19 8h10M21 8v6.5l-6.2 8.2A12.5 12.5 0 0 0 23.8 42h.4A12.5 12.5 0 0 0 33.2 22.7L27 14.5V8" fill="currentColor" fill-opacity=".14"/>
    <path d="M14.5 29c3.2-2.2 6.2 2.2 9.5 0s6.3 2.2 9.5 0" stroke-width="2"/>
    <path d="M19.5 35c1.5 1 3 1 4.5 0M24 34.8h.1" stroke-width="2"/>
    <path d="M35 34.5c1.8 2.2 2.7 3.5 2.7 4.6a2.7 2.7 0 0 1-5.4 0c0-1.1.9-2.4 2.7-4.6Z" fill="currentColor" stroke-width="1.6"/>
  `),
  cleanWater: wrap(`
    <path d="M19 8h10M21 8v6.5l-6.2 8.2A12.5 12.5 0 0 0 23.8 42h.4A12.5 12.5 0 0 0 33.2 22.7L27 14.5V8" fill="currentColor" fill-opacity=".14"/>
    <path d="M24 23.5c-3.7 4-5.3 6.3-5.3 8.5a5.3 5.3 0 0 0 10.6 0c0-2.2-1.6-4.5-5.3-8.5Z" fill="currentColor" fill-opacity=".25"/>
    <path d="M35.5 33c1.4 1.8 2.1 2.8 2.1 3.7a2.1 2.1 0 0 1-4.2 0c0-.9.7-1.9 2.1-3.7Z" fill="currentColor" stroke-width="1.5"/>
  `),
  ammo: wrap(`
    <path d="M12 39V22c0-4 2.5-6.5 4.5-11 2 4.5 4.5 7 4.5 11v17Z" fill="currentColor" fill-opacity=".18"/>
    <path d="M27 39V22c0-4 2.5-6.5 4.5-11 2 4.5 4.5 7 4.5 11v17Z" fill="currentColor" fill-opacity=".18"/>
    <path d="M9.5 39h17M24.5 39h17M10.5 32h15M25.5 32h15" stroke-width="2"/>
  `),
  lock: wrap(`
    <rect x="11" y="21" width="26" height="19" rx="4" fill="currentColor" fill-opacity=".14"/>
    <path d="M16.5 21v-5.5a7.5 7.5 0 0 1 15 0V21"/>
    <circle cx="24" cy="30.5" r="2.4" fill="currentColor"/>
  `),
  skull: wrap(`
    <path d="M24 7c-9 0-15 6-15 14 0 5 2.7 8.2 6 10v6c0 1.7 1.3 3 3 3h12c1.7 0 3-1.3 3-3v-6c3.3-1.8 6-5 6-10 0-8-6-14-15-14Z" fill="currentColor" fill-opacity=".12"/>
    <circle cx="17.5" cy="23" r="3.4" fill="currentColor"/>
    <circle cx="30.5" cy="23" r="3.4" fill="currentColor"/>
    <path d="M24 27.5 21.5 33h5ZM21 40v-3M27 40v-3" />
  `),
  heart: wrap(`<path d="M24 40S7.5 30.5 7.5 18.7A8.8 8.8 0 0 1 24 13.5a8.8 8.8 0 0 1 16.5 5.2C40.5 30.5 24 40 24 40Z" fill="currentColor" fill-opacity=".22"/>`),
  bag: wrap(`
    <path d="M10 17h28l3 22a3 3 0 0 1-3 3.4H10A3 3 0 0 1 7 39Z" fill="currentColor" fill-opacity=".14"/>
    <path d="M17 19v-5.5a7 7 0 0 1 14 0V19"/>
    <path d="M16 29h16v8H16z" stroke-width="1.8"/>
  `),
  sound: wrap(`<path d="M7 19h8l10-8v26l-10-8H7Z" fill="currentColor" fill-opacity=".18"/><path d="M31 17.5a9.5 9.5 0 0 1 0 13M35.5 12.5a16 16 0 0 1 0 23"/>`),
  mute: wrap(`<path d="M7 19h8l10-8v26l-10-8H7Z" fill="currentColor" fill-opacity=".18"/><path d="m32 18 10 12M42 18 32 30"/>`),
  pause: wrap(`<rect x="12" y="10" width="8" height="28" rx="2" fill="currentColor"/><rect x="28" y="10" width="8" height="28" rx="2" fill="currentColor"/>`),
  play: wrap(`<path d="M15 9.5 39 24 15 38.5Z" fill="currentColor" fill-opacity=".2"/>`),
  close: wrap(`<path d="M11 11 37 37M37 11 11 37" stroke-width="3.2"/>`),
  hammer: wrap(`
    <path d="M14 41 30 19" stroke-width="4"/>
    <path d="M22 8.5 39 15l-4.5 10.5-6.5-2.5 2-4.5-6-2.6Z" fill="currentColor" fill-opacity=".2"/>
  `),
  shield: wrap(`<path d="M24 6 39 12v11c0 9-6.5 15.5-15 19-8.5-3.5-15-10-15-19V12Z" fill="currentColor" fill-opacity=".14"/><path d="m16.5 24 5.5 5.5L32 18"/>`),
  sun: wrap(`<circle cx="24" cy="24" r="8" fill="currentColor" fill-opacity=".25"/><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11.3 11.3l3.5 3.5M33.2 33.2l3.5 3.5M36.7 11.3l-3.5 3.5M14.8 33.2l-3.5 3.5"/>`),
  moon: wrap(`<path d="M36 29.5A15.5 15.5 0 0 1 18.5 12 15.5 15.5 0 1 0 36 29.5Z" fill="currentColor" fill-opacity=".2"/>`),
  fire: wrap(`<path d="M24 6c-2 8-11.5 12-10 22 1 6 5.5 10 10 10s9-4 10-10c1.2-7-3.5-11.5-6-15.5-.8 3.5-2.6 5-4.5 6.5 1-4.5 1-9 .5-13Z" fill="currentColor" fill-opacity=".2"/>`),
  drop: wrap(`<path d="M24 6C17 16 11 22.5 11 30a13 13 0 0 0 26 0c0-7.5-6-14-13-24Z" fill="currentColor" fill-opacity=".2"/>`),
  run: wrap(`<circle cx="30" cy="10" r="4" fill="currentColor"/><path d="m21 17 8 4-1 9 8 10M28 21l-9 3-5 8M23 39l-2 4M35 40l-3-4" stroke-width="3"/>`),
  flag: wrap(`<path d="M11 42V7M11 9c8-4 13 4 24 0v18c-11 4-16-4-24 0" fill="currentColor" fill-opacity=".14"/>`),
  skullSmall: wrap(`<path d="M24 8c-8.5 0-14 5.6-14 13 0 4.6 2.4 7.6 5.6 9.4V36h16.8v-5.6c3.2-1.8 5.6-4.8 5.6-9.4 0-7.4-5.5-13-14-13Z" fill="currentColor" fill-opacity=".14"/><circle cx="18" cy="23" r="3" fill="currentColor"/><circle cx="30" cy="23" r="3" fill="currentColor"/>`),
};

export function icon(name, cls = '') {
  return `<span class="ico ${cls}">${ICONS[name] || ICONS.scrap}</span>`;
}
