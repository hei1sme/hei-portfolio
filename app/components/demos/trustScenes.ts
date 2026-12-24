import { seeded } from "./random";

export type TrustPoint = { x: number; y: number; dx: number; dy: number; confidence: number; wrong: boolean };
export type TrustScene = { name: string; hint: string; points: TrustPoint[] };

/** Largest share of wrong points the toy accepts among the points kept. */
export const limit = 0.1;
/** A cut-off that keeps almost nothing does not count as usable. */
export const minimumKept = 10;

// Invented scenes: a floor and two walls, seen from one corner. `spread` sets how well
// confidence separates right from wrong points; none of this is model output.
function scene(name: string, hint: string, seed: number, wrongShare: number, right: [number, number], bad: [number, number]): TrustScene {
  const random = seeded(seed);
  const points = Array.from({ length: 96 }, (_, i) => {
    const a = random(), b = random(), surface = i % 3;
    const [X, Y, Z] = surface === 0 ? [a, b, 0] : surface === 1 ? [a, 0, b * 0.8] : [0, a, b * 0.8];
    const wrong = random() < wrongShare;
    const [low, high] = wrong ? bad : right;
    // Wrong points slide towards the viewer, so they look fine until the truth is shown.
    const depth = wrong ? 16 + random() * 26 : 0;
    const side = random() < 0.5 ? -1 : 1;
    return {
      x: Math.round(160 + (X - Y) * 118), y: Math.round(112 + (X + Y) * 50 - Z * 108),
      dx: Math.round(depth * 0.7 * side), dy: Math.round(depth),
      confidence: Math.round((low + random() * (high - low)) * 100) / 100, wrong,
    };
  });
  return { name, hint, points };
}

export const trustScenes: TrustScene[] = [
  scene("Bright room", "Good light, plenty of texture.", 11, 0.24, [0.35, 1], [0.05, 0.62]),
  scene("Foggy trail", "Low contrast. The model hesitates.", 23, 0.34, [0.2, 0.98], [0.1, 0.72]),
  scene("Mirror room", "Reflections everywhere, and a very sure model.", 37, 0.36, [0.25, 0.95], [0.45, 1]),
];

export function keptAt(points: TrustPoint[], cutoff: number) {
  const kept = points.filter(point => point.confidence >= cutoff);
  const wrong = kept.filter(point => point.wrong).length;
  return { kept: kept.length, wrong, share: kept.length ? wrong / kept.length : 0 };
}

/** The loosest cut-off that stays inside the limit and still keeps a usable number of points. */
export function bestCutoff(points: TrustPoint[]) {
  for (let step = 0; step <= 100; step += 5) {
    const result = keptAt(points, step / 100);
    if (result.kept >= minimumKept && result.share <= limit) return { cutoff: step, ...result };
  }
  return null;
}
