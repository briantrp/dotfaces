import { hashCode, createRandom } from './utilities';

export const SIZE = 80;
const POINTS = 60;

export type EyeType = 'pill' | 'dot' | 'oval';
const EYE_TYPES: EyeType[] = ['pill', 'dot', 'oval'];

export type FaceData = {
  color: string;
  /** Body outline, centered on (0, 0), fitting a circle of radius 1. */
  outline: [number, number][];
  eyeType: EyeType;
  eyeGap: number;
  eyeScale: number;
  tilt: number;
  offsetX: number;
  offsetY: number;
  /** Negative animation delay in seconds so faces in a list are out of step. */
  delay: number;
  noiseSeed: number;
  /** Plush only: some faces get rosy cheek dots. */
  cheeks: boolean;
};

/**
 * Everything about a face comes from the name: the body is a closed curve
 * r(θ) = 1 + a·cos(k·(θ − φ)) with k lobes, so names give pebbles, rounded
 * polygons and soft flowers instead of picking from a fixed set of shapes.
 */
export function generateFace(name: string, colors: string[]): FaceData {
  const rand = createRandom(hashCode(name));
  const color = colors[Math.floor(rand() * colors.length)] ?? '#8B5CF6';

  const lobes = 2 + Math.floor(rand() * 5);
  const amplitude = lobes === 2 ? 0.04 + rand() * 0.08 : 0.05 + rand() * 0.11;
  const phase = rand() * Math.PI * 2;
  const stretch = 0.88 + rand() * 0.2;

  const raw: [number, number][] = [];
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < POINTS; i++) {
    const theta = (i / POINTS) * Math.PI * 2;
    const r = 1 + amplitude * Math.cos(lobes * (theta - phase));
    const x = Math.cos(theta) * r;
    const y = Math.sin(theta) * r * stretch;
    raw.push([x, y]);
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  }
  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;
  const half = Math.max(maxX - minX, maxY - minY) / 2;
  const outline = raw.map(([x, y]): [number, number] => [(x - centerX) / half, (y - centerY) / half]);

  return {
    color,
    outline,
    eyeType: EYE_TYPES[Math.floor(rand() * EYE_TYPES.length)],
    eyeGap: 6 + rand() * 4,
    eyeScale: 0.9 + rand() * 0.25,
    tilt: (rand() * 2 - 1) * 16,
    offsetX: (rand() * 2 - 1) * 5,
    offsetY: -4 + rand() * 6,
    delay: -rand() * 5,
    noiseSeed: Math.floor(rand() * 1000),
    cheeks: rand() < 0.5,
  };
}

const round = (value: number) => Math.round(value * 100) / 100;

/** Smooth closed path through the outline, scaled to `radius` around (cx, cy). */
export function outlineToPath(
  outline: [number, number][],
  cx: number,
  cy: number,
  radius: number,
): string {
  const points = outline.map(([x, y]) => [cx + x * radius, cy + y * radius]);
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const last = points[points.length - 1];
  const start = mid(last, points[0]);
  let d = `M${round(start[0])} ${round(start[1])}`;
  for (let i = 0; i < points.length; i++) {
    const point = points[i];
    const next = mid(point, points[(i + 1) % points.length]);
    d += `Q${round(point[0])} ${round(point[1])} ${round(next[0])} ${round(next[1])}`;
  }
  return d + 'Z';
}
