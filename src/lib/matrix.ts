export type MatrixDot = { x: number; y: number; r: number };

const smoothstep = (edge0: number, edge1: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

const insidePolygon = (x: number, y: number, polygon: number[][]) => {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};

const distanceToEdge = (x: number, y: number, polygon: number[][]) => {
  let best = Infinity;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [ax, ay] = polygon[j];
    const [bx, by] = polygon[i];
    const dx = bx - ax;
    const dy = by - ay;
    const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, Math.hypot(x - (ax + t * dx), y - (ay + t * dy)));
  }
  return best;
};

/**
 * Fills the outline with a hex grid of dots that grow towards the middle, like
 * a halftone print lit from the top left. Dots inside `holes` are left out.
 */
export function matrixDots(
  outline: [number, number][],
  cx: number,
  cy: number,
  radius: number,
  holes: { x: number; y: number; r: number }[],
  spacing = 4.4,
): MatrixDot[] {
  const polygon = outline.map(([x, y]) => [cx + x * radius, cy + y * radius]);
  const rowHeight = spacing * 0.866;
  const dots: MatrixDot[] = [];
  const first = Math.floor((cy - radius * 1.1) / rowHeight);
  const last = Math.ceil((cy + radius * 1.1) / rowHeight);

  for (let row = first; row <= last; row++) {
    const y = row * rowHeight;
    const shift = row % 2 === 0 ? 0 : spacing / 2;
    for (let x = cx - radius * 1.1 + shift; x <= cx + radius * 1.1; x += spacing) {
      if (!insidePolygon(x, y, polygon)) continue;
      if (holes.some((hole) => Math.hypot(x - hole.x, y - hole.y) < hole.r)) continue;
      const edge = distanceToEdge(x, y, polygon);
      const light = ((x - cx) * 0.6 + (y - cy) * 0.8) / radius;
      const r = (1.25 + 0.7 * smoothstep(0, 8, edge)) * (1 - 0.1 * light);
      if (edge > r * 0.4) dots.push({ x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100, r: Math.round(r * 100) / 100 });
    }
  }
  return dots;
}
