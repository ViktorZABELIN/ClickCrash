function formatScaled(value: number, divisor: number, suffix: string): string {
  const scaled = value / divisor;
  const text = Number.isInteger(scaled) ? String(scaled) : scaled.toFixed(1);
  return text + suffix;
}

export function formatNumber(value: number): string {
  const n = Math.max(0, value);
  if (n >= 1_000_000_000) return formatScaled(n, 1_000_000_000, 'B');
  if (n >= 1_000_000) return formatScaled(n, 1_000_000, 'M');
  if (n >= 1_000) return formatScaled(n, 1_000, 'K');
  return Math.floor(n).toString();
}

/** Russian plural for «очко»: 1 очко, 2 очка, 5 очков. */
export function formatTechPointsLabel(points: number): string {
  const n = Math.max(0, Math.floor(points));
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} очко`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} очка`;
  return `${n} очков`;
}
