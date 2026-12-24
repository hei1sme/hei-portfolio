"use client";

import { useEffect, useState } from "react";
import DemoFrame from "./DemoFrame";
import { samplePreference, type Preference, type Rule } from "./preferenceRules";
import { seeded } from "./random";

const rules: { id: Rule; name: string; text: string }[] = [
  { id: "uniform", name: "Uniform", text: "Every trade-off is equally likely, so few episodes land near a corner." },
  { id: "sparse", name: "Dirichlet (0.25)", text: "Draws crowd towards the corners and edges, but never land exactly on them." },
  { id: "balanced", name: "Face-balanced", text: "Half the episodes are uniform, a quarter sit exactly on a corner and a quarter on an edge." },
];
const count = 200;
const corners = [[150, 24], [24, 242], [276, 242]];
const place = (weights: Preference) => [0, 1].map(axis => weights.reduce((sum, weight, i) => sum + weight * corners[i][axis], 0));

export default function PreferenceDemo() {
  const [rule, setRule] = useState<Rule>("uniform");
  const [seed, setSeed] = useState(1);
  const [draws, setDraws] = useState<Preference[]>([]);
  // Drawn after mount: logs and cosines may differ in the last digit between server and browser.
  useEffect(() => {
    const random = seeded(seed * 101);
    setDraws(Array.from({ length: count }, () => samplePreference(rule, random)));
  }, [rule, seed]);

  const onCorner = draws.filter(draw => draw.includes(1)).length;
  const onEdge = draws.filter(draw => draw.includes(0) && !draw.includes(1)).length;
  const near = draws.filter(draw => Math.min(...draw) < 0.05).length;
  const current = rules.find(item => item.id === rule)!;

  return <DemoFrame id="demo" file="preferences.exe" title="Where does each rule send the learner?" note="Random draws made in your browser with the three sampling rules from the public code, shown for three objectives as in Minecart. They show what the learner practises on, not which rule wins.">
    <p className="demo-lead">Each dot is one training episode. A corner means caring about a single goal; the middle means caring about all three equally.</p>
    <div className="demo-tabs" role="group" aria-label="Choose a sampling rule">{rules.map(item => <button key={item.id} type="button" aria-pressed={rule === item.id} onClick={() => setRule(item.id)}>{item.name}</button>)}</div>
    <div className="demo-trust">
      <svg viewBox="0 0 300 268" role="img" aria-label={`${count} preferences drawn with the ${current.name} rule: ${near} near an edge or corner`}>
        <path className="demo-simplex" d={`M${corners.map(corner => corner.join(" ")).join("L")}Z`} />
        <g key={`${rule}-${seed}`}>{draws.map((draw, i) => {
          const [x, y] = place(draw);
          return <rect key={i} className="demo-draw" data-boundary={draw.includes(0)} x={(x - 2.5).toFixed(1)} y={(y - 2.5).toFixed(1)} width="5" height="5" style={{ animationDelay: `${i * 4}ms` }} />;
        })}</g>
        <text x="150" y="14" textAnchor="middle">Ore 1</text><text x="24" y="262" textAnchor="middle">Ore 2</text><text x="276" y="262" textAnchor="middle">Fuel</text>
      </svg>
      <div className="demo-trust-controls">
        <p aria-live="polite">{current.text}</p>
        <dl className="demo-tally"><div><dt>Exactly on a corner</dt><dd>{onCorner}</dd></div><div><dt>Exactly on an edge</dt><dd>{onEdge}</dd></div><div><dt>A goal weighted under 5%</dt><dd>{near}</dd></div></dl>
        <div className="demo-actions"><button type="button" onClick={() => setSeed(value => value + 1)}>Draw {count} more</button></div>
      </div>
    </div>
  </DemoFrame>;
}
