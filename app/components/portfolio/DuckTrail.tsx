"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePortfolioMotion } from "./PortfolioMotion";
import { hop, metres, newRun, release, stage, step, type Run } from "./trailRun";

const bestKey = "hei:duck-trail-best";
const { width, height, ground } = stage;
type Phase = "ready" | "running" | "paused" | "over";

// Blocky pines like the ones on the night trail; each row is one pixel step wide.
function pine(ctx: CanvasRenderingContext2D, x: number, base: number, size: number) {
  for (let y = 0; y < size; y += 6) { const half = Math.max(6, Math.round((y * 0.4) / 6) * 6); ctx.fillRect(x - half, base - size + y, half * 2, 6); }
  ctx.fillRect(x - 3, base, 6, 10);
}
const treeLayers = [
  { color: "#1c3263", speed: 0.12, gap: 92, base: ground - 6, sizes: [96, 132, 78, 150, 108] },
  { color: "#0f2048", speed: 0.32, gap: 146, base: ground, sizes: [150, 96, 180, 126] },
];
const stars = Array.from({ length: 34 }, (_, i) => [(i * i * 53 + i * 197) % width, ((i * i * 29 + i * 71) % 118) + 34, i % 3 ? 2 : 4]);

function draw(ctx: CanvasRenderingContext2D, run: Run, duck: HTMLImageElement | null, still: boolean) {
  ctx.fillStyle = "#101c37"; ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#fff4dc"; for (const [x, y, size] of stars) ctx.fillRect(x, y, size, size);
  for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) if (x * x + y * y <= 36 && (x - 4) ** 2 + (y + 3) ** 2 > 30) ctx.fillRect(690 + x * 4, 58 + y * 4, 4, 4);
  for (const layer of treeLayers) {
    ctx.fillStyle = layer.color;
    // Reduced motion keeps the scenery still; only the trail itself moves.
    const shift = still ? 0 : run.distance * layer.speed, first = Math.floor(shift / layer.gap) - 1;
    for (let i = first; i * layer.gap - shift < width + 90; i++) if (i * layer.gap - shift > -90) pine(ctx, Math.round(i * layer.gap - shift), layer.base, layer.sizes[((i % layer.sizes.length) + layer.sizes.length) % layer.sizes.length]);
  }
  ctx.fillStyle = "#3f7a33"; ctx.fillRect(0, ground, width, 8);
  ctx.fillStyle = "#24402a"; ctx.fillRect(0, ground + 8, width, 12);
  ctx.fillStyle = "#0b1428"; ctx.fillRect(0, ground + 20, width, height);
  ctx.fillStyle = "#2c5a2b"; for (let x = -(run.distance % 24); x < width; x += 24) ctx.fillRect(Math.round(x), ground - 4, 10, 4);
  ctx.fillStyle = "#3d5fbf"; for (let x = -(run.distance % 96); x < width; x += 96) ctx.fillRect(Math.round(x), ground + 34, 26, 4);
  for (const o of run.obstacles) {
    const x = Math.round(o.x), y = ground - o.height;
    if (o.kind === "log") { ctx.fillStyle = "#b9743c"; ctx.fillRect(x, y, o.width, o.height); ctx.fillStyle = "#f2c07a"; ctx.fillRect(x, y, 10, o.height); ctx.fillStyle = "#7d4523"; ctx.fillRect(x + 4, y + 8, 4, 6); ctx.fillRect(x + 18, y + 6, 18, 3); ctx.fillRect(x + 24, y + 14, 14, 3); }
    else if (o.kind === "rock") { ctx.fillStyle = "#8fa4cc"; ctx.fillRect(x + 6, y, o.width - 12, o.height); ctx.fillRect(x, y + 8, o.width, o.height - 8); ctx.fillStyle = "#d3def5"; ctx.fillRect(x + 8, y + 3, 9, 5); }
    else { ctx.fillStyle = "#a5652f"; ctx.fillRect(x, y, o.width, o.height); ctx.fillStyle = "#f2c07a"; ctx.fillRect(x - 2, y, o.width + 4, 8); ctx.fillStyle = "#d7ed91"; ctx.fillRect(x - 6, ground - 8, 8, 8); }
  }
  if (duck) {
    // The same six-frame sprite as the rest of the site; stride follows the distance covered.
    const pose = run.y ? 1 : Math.floor(run.distance / 26) % 6, w = duck.naturalWidth / 3, h = duck.naturalHeight / 2;
    ctx.drawImage(duck, (pose % 3) * w, Math.floor(pose / 3) * h + h * 0.03, w, h * 0.97, 70, ground - 82 - run.y, 88, 88);
  }
}

/** A one-button trail run in the site's night forest. */
export default function DuckTrail({ onClose }: { onClose: () => void }) {
  const { reduced, paused: still } = usePortfolioMotion();
  const canvas = useRef<HTMLCanvasElement>(null);
  const run = useRef<Run>(newRun());
  const duck = useRef<HTMLImageElement | null>(null);
  const [phase, setPhase] = useState<Phase>("ready");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const calm = reduced || still;

  const paint = useCallback(() => { const ctx = canvas.current?.getContext("2d"); if (ctx) draw(ctx, run.current, duck.current, calm); }, [calm]);
  useEffect(() => {
    try { setBest(Number(localStorage.getItem(bestKey)) || 0); } catch { /* private mode: no saved best */ }
    const image = new Image();
    image.onload = () => { duck.current = image; paint(); };
    image.src = "/images/personal/running-duck-sprite-large-v2.webp";
    paint();
  }, [paint]);

  useEffect(() => {
    if (phase !== "running") return;
    let frame = 0, last = 0;
    const loop = (time: number) => {
      // Fixed small steps, and long gaps are dropped, so a slow device plays the same game.
      let left = last ? Math.min(0.05, (time - last) / 1000) : 0;
      last = time;
      while (left > 0) { const dt = Math.min(1 / 120, left); step(run.current, dt, Math.random); left -= dt; }
      paint(); setScore(metres(run.current));
      if (run.current.over) { setPhase("over"); return; }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [phase, paint]);

  useEffect(() => {
    if (phase !== "over") return;
    const result = metres(run.current);
    setRecord(result > best);
    if (result > best) { setBest(result); try { localStorage.setItem(bestKey, String(result)); } catch { /* not saved */ } }
    // `best` is the value from before this run.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const press = useCallback(() => {
    if (phase === "running") { hop(run.current); return; }
    if (phase === "paused") { setPhase("running"); return; }
    run.current = newRun(); setScore(0); setRecord(false); setPhase("running");
  }, [phase]);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const jump = event.code === "Space" || event.key === "ArrowUp";
      // Space and Enter keep their normal job on a focused button, except while the duck is running.
      if (jump && (phase === "running" || !(event.target as HTMLElement).closest("button"))) { event.preventDefault(); if (!event.repeat) press(); }
      if (event.key.toLowerCase() === "p") setPhase(current => current === "running" ? "paused" : current === "paused" ? "running" : current);
    };
    // Firefox and Chrome click a focused button on keyup, so swallow that as well while running.
    const up = (event: KeyboardEvent) => { if (event.code === "Space" || event.key === "ArrowUp") { if (phase === "running") event.preventDefault(); release(run.current); } };
    const away = () => setPhase(current => current === "running" ? "paused" : current);
    const hidden = () => { if (document.hidden) away(); };
    document.addEventListener("keydown", down); document.addEventListener("keyup", up);
    window.addEventListener("blur", away); document.addEventListener("visibilitychange", hidden);
    return () => { document.removeEventListener("keydown", down); document.removeEventListener("keyup", up); window.removeEventListener("blur", away); document.removeEventListener("visibilitychange", hidden); };
  }, [phase, press]);

  const label = phase === "ready" ? "Start running" : phase === "paused" ? "Keep going" : "Run again";
  return <div className="duck-trail">
    <div className="duck-trail-window">
      <div className="duck-trail-bar"><p>duck.exe</p><button type="button" onClick={onClose} aria-label="Close the duck trail run"><span aria-hidden="true">×</span></button></div>
      <div className="duck-trail-stage" onPointerDown={event => { if (phase === "running" && event.button === 0) { event.preventDefault(); press(); } }} onPointerUp={() => release(run.current)}>
        <canvas ref={canvas} width={width} height={height} aria-hidden="true" />
        <p className="duck-trail-score" aria-hidden="true"><span>{score} m</span><span>best {best} m</span></p>
        {phase !== "running" ? <div className="duck-trail-card">
          <h2>{phase === "over" ? record ? "New best!" : "Quack. Tripped." : phase === "paused" ? "Water break" : "Trail run"}</h2>
          <p>{phase === "over" ? `The duck ran ${score} m.` : phase === "paused" ? `${score} m so far.` : "Jump the logs, rocks and stumps. The duck gets faster."}</p>
          <button type="button" autoFocus onClick={press}>{label}</button>
        </div> : null}
      </div>
      <p className="duck-trail-help"><span className="duck-trail-keys"><kbd>Space</kbd> or <kbd>↑</kbd> to jump, hold for a longer jump. <kbd>P</kbd> to pause.</span><span className="duck-trail-touch">Tap to jump, hold for a longer jump.</span></p>
      <p className="sr-only" role="status">{phase === "over" ? `Run over: ${score} metres. ${record ? "New best." : `Best ${best} metres.`}` : phase === "paused" ? "Paused." : ""}</p>
    </div>
  </div>;
}
