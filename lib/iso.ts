// Small isometric helpers for the static SVG art (mosaic in the final card, glass layer plates).

export const pts = (p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

export function isoPoint(x: number, y: number, z: number, s: number, ox: number, oy: number): [number, number] {
  return [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z];
}

export type Prism = { key: string; top: string; left: string; right: string; front: string; lit: boolean };

/** A grid of square prisms, back to front, ready to draw as polygons. */
export function prismGrid(n: number, s: number, ox: number, oy: number, height: (i: number, j: number) => [number, boolean]): Prism[] {
  const g = 0.1;
  const cells: [number, number][] = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) cells.push([i, j]);
  cells.sort((a, b) => a[0] + a[1] - (b[0] + b[1]));
  return cells.map(([i, j]) => {
    const [h, lit] = height(i, j);
    const x0 = i + g, y0 = j + g, x1 = i + 1 - g, y1 = j + 1 - g;
    const t = [isoPoint(x0, y0, h, s, ox, oy), isoPoint(x1, y0, h, s, ox, oy), isoPoint(x1, y1, h, s, ox, oy), isoPoint(x0, y1, h, s, ox, oy)];
    const b = [isoPoint(x1, y0, 0, s, ox, oy), isoPoint(x1, y1, 0, s, ox, oy), isoPoint(x0, y1, 0, s, ox, oy)];
    return {
      key: `${i}-${j}`,
      top: pts(t),
      left: pts([t[3], t[2], b[1], b[2]]),
      right: pts([t[1], t[2], b[1], b[0]]),
      front: pts([t[3], t[2], t[1]]),
      lit,
    };
  });
}

/** Seeded random, so server and browser draw the same picture. */
export function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
