/** 32-bit string hash (same recipe as the original library). */
export const hashCode = (name: string): number => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash << 5) - hash + name.charCodeAt(i);
    hash = hash & hash;
  }
  return Math.abs(hash);
};

/** Small seeded generator (mulberry32): independent values in [0, 1) from one seed. */
export const createRandom = (seed: number): (() => number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** Readable face color for a hex body color; white for anything that is not hex. */
export const getContrast = (
  color: string,
  dark = '#1B1B1F',
  light = '#FFFFFF',
  threshold = 170,
): string => {
  const match = HEX.exec(color.trim());
  if (!match) return light;
  let hex = match[1];
  if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= threshold ? dark : light;
};
