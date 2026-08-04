/** Inline SVG icons for money and tech points. */

export const ICON_MONEY = `
<svg class="stat-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="12" cy="12" r="7" fill="currentColor" opacity="0.18"/>
  <path d="M12 7.2v9.6M9.2 9.4c.7-1 1.7-1.5 2.8-1.5 1.7 0 3 1 3 2.4 0 1.3-1 2-2.7 2.4l-1.3.3c-1.5.3-2.4.9-2.4 2.1 0 1.3 1.2 2.3 3.1 2.3 1.3 0 2.3-.5 3-1.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`.trim();

export const ICON_TECH = `
<svg class="stat-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 2.8 20.2 8v8L12 21.2 3.8 16V8L12 2.8Z" fill="currentColor" opacity="0.18" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M12 7.2v9.6M8.6 9.5 12 11.4l3.4-1.9M8.6 14.5 12 12.6l3.4 1.9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`.trim();

export function withMoneyIcon(valueHtml: string): string {
  return `<span class="amount-with-icon">${ICON_MONEY}<span class="amount-value">${valueHtml}</span></span>`;
}

export function withTechIcon(valueHtml: string): string {
  return `<span class="amount-with-icon">${ICON_TECH}<span class="amount-value">${valueHtml}</span></span>`;
}
