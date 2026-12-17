import { DEFAULT_COLORS } from '../lib';

export type Palette = { id: string; label: string; colors: string[] };

export const PALETTES: Palette[] = [
  { id: 'default', label: 'Default', colors: DEFAULT_COLORS },
  { id: 'sunset', label: 'Sunset', colors: ['#FF6B6B', '#FF9F43', '#FECA57', '#EE5A9B', '#B33771'] },
  { id: 'ocean', label: 'Ocean', colors: ['#0A4D68', '#088395', '#05BFDB', '#2DD4BF', '#7DE2D1'] },
  { id: 'candy', label: 'Candy', colors: ['#FF8FAB', '#FFB3C6', '#B8C0FF', '#9AD1F5', '#A2D2FF'] },
  { id: 'berry', label: 'Berry', colors: ['#7B2CBF', '#9D4EDD', '#C77DFF', '#E0AAFF', '#5A189A'] },
  { id: 'retro', label: 'Retro', colors: ['#264653', '#2A9D8F', '#E9C46A', '#F4A261', '#E76F51'] },
  { id: 'mono', label: 'Mono', colors: ['#111827', '#374151', '#6B7280', '#9CA3AF', '#D1D5DB'] },
];

const hslToHex = (h: number, saturation: number, lightness: number) => {
  const s = saturation / 100;
  const l = lightness / 100;
  const a = s * Math.min(l, 1 - l);
  const channel = (n: number) => {
    const k = (n + h / 30) % 12;
    const value = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(255 * value).toString(16).padStart(2, '0');
  };
  return `#${channel(0)}${channel(8)}${channel(4)}`.toUpperCase();
};

/** Five colors around a random hue, with enough spread to tell faces apart. */
export const randomPalette = (): string[] => {
  const base = Math.random() * 360;
  const spread = 25 + Math.random() * 45;
  return Array.from({ length: 5 }, (_, i) =>
    hslToHex((base + i * spread) % 360, 62 + Math.random() * 22, 50 + Math.random() * 12),
  );
};
