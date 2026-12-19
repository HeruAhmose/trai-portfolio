export const PLATE_MODES = [
  { id: "11", m: 1, n: 1 },
  { id: "21", m: 2, n: 1 },
  { id: "22", m: 2, n: 2 },
] as const;

export const PLATE_GEOMETRIES = [
  { id: "square", label: "Square", aspect: 1 },
  { id: "wide", label: "Wide", aspect: 1.5 },
] as const;

export type PlateMode = (typeof PLATE_MODES)[number];
export type PlateGeometry = (typeof PLATE_GEOMETRIES)[number];

/** Simply supported ideal thin rectangular plate, normalized to a 1 × 1 reference. */
export function normalizedFrequency(mode: PlateMode, geometry: PlateGeometry) {
  return ((mode.m / geometry.aspect) ** 2 + mode.n ** 2) / 2;
}

export function displacement(mode: PlateMode, x: number, y: number) {
  return Math.sin(Math.PI * mode.m * x) * Math.sin(Math.PI * mode.n * y);
}

export function nodalFractions(count: number) {
  return Array.from({ length: count - 1 }, (_, index) => (index + 1) / count);
}

/**
 * Exact level-set boundaries sampled in each mode lobe and emitted as vector
 * paths. sin(u) sin(v) = level gives two branches for y at each x.
 */
export function plateContours(mode: PlateMode) {
  const paths: string[] = Array.from({ length: 21 }, () => "");
  const samples = 32;
  for (let band = 1; band <= 10; band++) {
    const level = band / 10 - 0.05;
    const inset = Math.asin(level);
    const span = Math.PI - 2 * inset;
    for (let row = 0; row < mode.n; row++) {
      for (let col = 0; col < mode.m; col++) {
        const above: string[] = [];
        const below: string[] = [];
        for (let sample = 0; sample <= samples; sample++) {
          const u = inset + (span * sample) / samples;
          const v = Math.asin(Math.min(1, level / Math.sin(u)));
          const x = ((col + u / Math.PI) / mode.m).toFixed(5);
          above.push(x + " " + ((row + v / Math.PI) / mode.n).toFixed(5));
          below.push(x + " " + ((row + 1 - v / Math.PI) / mode.n).toFixed(5));
        }
        const sign = (row + col) % 2 ? -1 : 1;
        paths[10 + sign * band] +=
          "M" + above.concat(below.reverse()).join("L") + "z";
      }
    }
  }
  return [
    10,
    ...Array.from({ length: 10 }, (_, index) => [9 - index, 11 + index]).flat(),
  ]
    .map(level => ({ level, path: paths[level] }))
    .filter(({ path }) => path !== "");
}
