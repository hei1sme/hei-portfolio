/** The three static samplers compared in SpeedyLabX/adaptive-preference-morl (simplex_metrics.py), for three objectives. */
export type Rule = "uniform" | "sparse" | "balanced";
export type Preference = [number, number, number];

type Random = () => number;
const normal = (random: Random) => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());

// Marsaglia–Tsang, with the usual boost for shapes below one.
function gamma(shape: number, random: Random): number {
  if (shape < 1) return gamma(shape + 1, random) * (1 - random()) ** (1 / shape);
  const d = shape - 1 / 3, c = 1 / Math.sqrt(9 * d);
  for (;;) {
    const x = normal(random), v = (1 + c * x) ** 3;
    if (v > 0 && Math.log(1 - random()) < 0.5 * x * x + d - d * v + d * Math.log(v)) return d * v;
  }
}

function dirichlet(shape: number, random: Random): Preference {
  const draw = [gamma(shape, random), gamma(shape, random), gamma(shape, random)];
  const total = draw[0] + draw[1] + draw[2];
  return total > 0 ? draw.map(value => value / total) as Preference : dirichlet(shape, random);
}

export function samplePreference(rule: Rule, random: Random): Preference {
  if (rule === "uniform") return dirichlet(1, random);
  if (rule === "sparse") return dirichlet(0.25, random);
  const draw = random(), pick = Math.floor(random() * 3);
  if (draw < 0.5) return dirichlet(1, random);
  const point: Preference = [0, 0, 0];
  if (draw < 0.75) { point[pick] = 1; return point; }
  // With three objectives the only sparse faces are the edges: one weight stays at zero.
  const split = random();
  point[(pick + 1) % 3] = split; point[(pick + 2) % 3] = 1 - split;
  return point;
}
