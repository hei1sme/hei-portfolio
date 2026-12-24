"use client";

import { useState } from "react";
import DemoFrame from "./DemoFrame";
import { bestCutoff, keptAt, limit, minimumKept, trustScenes } from "./trustScenes";

const percent = (value: number) => `${(value * 100).toFixed(value * 100 % 1 ? 1 : 0)}%`;

export default function TrustDemo() {
  const [index, setIndex] = useState(0);
  const [cutoff, setCutoff] = useState(30);
  const [answer, setAnswer] = useState<"keep" | "abstain" | null>(null);
  const scene = trustScenes[index];
  const now = keptAt(scene.points, cutoff / 100);
  const best = bestCutoff(scene.points);
  const go = (next: number) => { setIndex(next); setCutoff(30); setAnswer(null); };

  const verdict = answer === "keep"
    ? now.kept < minimumKept ? `You kept ${now.kept} points, too few to use. ${best ? `A cut-off of ${best.cutoff} was safe and kept ${best.kept}.` : "Abstaining was the honest answer."}`
      : `${now.wrong} of the ${now.kept} points you kept are wrong (${percent(now.share)}). ${now.share <= limit ? "That is inside the limit." : best ? `That is over the limit. A cut-off of ${best.cutoff} would have been safe, keeping ${best.kept}.` : "That is over the limit, and no cut-off fixes it. The model is confident about its mistakes, so the honest answer was to abstain."}`
    : answer === "abstain"
      ? best ? `Too careful this time: a cut-off of ${best.cutoff} keeps ${best.kept} points with ${percent(best.share)} wrong.` : "Right call. No cut-off keeps this scene inside the limit, because the model is confident about its mistakes."
      : "";

  return <DemoFrame id="demo" file="trust.exe" title="Which points would you trust?" note="An invented simulation to explain the question. These scenes are made up; they are not model output or results from the paper.">
    <p className="demo-lead">Set a confidence cut-off, then keep the blue points or abstain. At most {percent(limit)} of the points you keep may be wrong.</p>
    <div className="demo-tabs" role="group" aria-label="Choose a scene">{trustScenes.map((item, i) => <button key={item.name} type="button" aria-pressed={index === i} onClick={() => go(i)}>{item.name}</button>)}</div>
    <div className="demo-trust">
      <svg viewBox="0 0 320 236" data-shown={Boolean(answer)} role="img" aria-label={`${scene.name}: ${now.kept} of ${scene.points.length} points kept${answer ? `, ${now.wrong} of them wrong` : ""}`}>
        <path className="demo-room" d="M160 112 278 162 160 212 42 162Z" /><path className="demo-room" d="M160 112V26L278 76V162Z" /><path className="demo-room" d="M160 112V26L42 76V162Z" />
        {scene.points.map((point, i) => {
          const kept = point.confidence >= cutoff / 100;
          const shown = Boolean(answer) && point.wrong && kept;
          return <g key={i} className="demo-point" data-kept={kept} data-wrong={shown} style={{ transform: shown ? `translate(${point.x + point.dx}px, ${point.y + point.dy}px)` : `translate(${point.x}px, ${point.y}px)` }}>
            {shown ? <path d="M-4-4 4 4M4-4-4 4" /> : <rect x="-3" y="-3" width="6" height="6" />}
          </g>;
        })}
      </svg>
      <div className="demo-trust-controls">
        <p>{scene.hint}</p>
        <label className="demo-slider"><span>Confidence cut-off <output>{cutoff}</output></span><input type="range" min="0" max="100" step="5" value={cutoff} onChange={event => { setCutoff(Number(event.target.value)); setAnswer(null); }} /></label>
        <p className="demo-count"><strong>{now.kept}</strong> of {scene.points.length} points kept</p>
        <div className="demo-actions"><button type="button" onClick={() => setAnswer("keep")}>Keep these</button><button type="button" onClick={() => setAnswer("abstain")}>Abstain</button></div>
      </div>
    </div>
    <p className="demo-result demo-verdict" aria-live="polite" aria-atomic="true">{verdict || "Your answer shows which kept points were wrong."}</p>
    {answer ? <p className="demo-lead">You could check only because this toy knows the truth. A real system has to decide without it, which is why SceneCRC-3D asks what earlier <strong>whole scenes</strong> can guarantee about a new one.</p> : null}
  </DemoFrame>;
}
