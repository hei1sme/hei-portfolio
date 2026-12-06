"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import DuckSprite from "../../components/portfolio/DuckSprite";
import { usePortfolioMotion } from "../../components/portfolio/PortfolioMotion";

// Stepped pixel pines: each tree is a stack of shrinking blocks on a 6px grid.
function pines(seed: number, count: number, base: number, min: number, max: number) {
  const rects: [number, number, number, number][] = [];
  let r = seed;
  const rand = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < count; i++) {
    const cx = Math.round(((i + rand() * 0.6) / count) * 1200 / 6) * 6;
    const h = Math.round((min + rand() * (max - min)) / 6) * 6;
    for (let y = 0; y < h; y += 6) {
      const half = Math.max(6, Math.round(((y / h) * h * 0.42) / 6) * 6);
      rects.push([cx - half, base - h + y, half * 2, 6]);
    }
    rects.push([cx - 3, base, 6, 12]);
  }
  return rects;
}
const backPines = pines(7, 18, 250, 90, 170);
const frontPines = pines(31, 11, 290, 120, 220);
// A pixel crescent: cells inside one circle and outside a second, offset circle.
const moon: [number, number][] = [];
for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) if (x * x + y * y <= 36 && (x - 4) ** 2 + (y + 3) ** 2 > 30) moon.push([1040 + x * 4, 120 + y * 4]);
const stars = Array.from({ length: 40 }, (_, i) => [((i * 197) % 1200), ((i * 83) % 150) + 8, i % 3]);

export default function NightTrail() {
  const { paused, reduced } = usePortfolioMotion();
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  // Scroll progress through the contact section drives the parallax of the tree layers.
  useEffect(() => {
    const el = root.current?.parentElement;
    if (!el || !root.current) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - rect.top) / rect.height));
      root.current!.style.setProperty("--trail", p.toFixed(4));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, []);

  // Fireflies drift and scatter away from the pointer; one still frame when motion is off.
  useEffect(() => {
    const c = canvas.current, host = root.current?.parentElement;
    if (!c || !host) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const still = paused || reduced;
    let w = 0, h = 0, raf = 0, visible = false;
    const pointer = { x: -999, y: -999 };
    const flies = Array.from({ length: 26 }, (_, i) => ({ x: Math.random(), y: 0.15 + Math.random() * 0.6, vx: 0, vy: 0, t: i * 0.7 }));
    const resize = () => { const b = c.getBoundingClientRect(); w = c.width = Math.round(b.width); h = c.height = Math.round(b.height); };
    const draw = (step: boolean) => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flies) {
        if (step) {
          f.t += 0.02;
          f.vx += Math.cos(f.t * 1.3) * 0.00004; f.vy += Math.sin(f.t) * 0.00004;
          const dx = f.x * w - pointer.x, dy = f.y * h - pointer.y, d = Math.hypot(dx, dy);
          if (d < 110) { f.vx += (dx / d) * 0.0009; f.vy += (dy / d) * 0.0009; }
          f.vx *= 0.94; f.vy *= 0.94; f.x += f.vx; f.y += f.vy;
          if (f.x < 0) f.x += 1; if (f.x > 1) f.x -= 1;
          f.y = Math.min(0.85, Math.max(0.08, f.y));
        }
        const glow = still ? 0.8 : 0.35 + 0.65 * Math.abs(Math.sin(f.t * 1.7));
        const x = Math.round(f.x * w / 3) * 3, y = Math.round(f.y * h / 3) * 3;
        ctx.fillStyle = `rgba(215, 237, 145, ${glow * 0.3})`; ctx.fillRect(x - 3, y, 9, 3); ctx.fillRect(x, y - 3, 3, 9);
        ctx.fillStyle = `rgba(240, 255, 190, ${glow})`; ctx.fillRect(x, y, 3, 3);
      }
    };
    const loop = () => { draw(true); raf = requestAnimationFrame(loop); };
    const start = () => { if (!still && visible && !raf) raf = requestAnimationFrame(loop); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); else stop(); });
    const move = (e: PointerEvent) => { const b = c.getBoundingClientRect(); pointer.x = e.clientX - b.left; pointer.y = e.clientY - b.top; };
    const leave = () => { pointer.x = pointer.y = -999; };
    resize(); draw(false); io.observe(host);
    addEventListener("resize", resize);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => { stop(); io.disconnect(); removeEventListener("resize", resize); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); };
  }, [paused, reduced]);

  // The duck jogs the trail on a loop; with motion off it rests by the fire.
  const duckState = paused || reduced ? "rest" : "run";
  return <div className="night-trail" ref={root} aria-hidden="true" style={{ "--trail": reduced ? 1 : 0 } as CSSProperties}>
    <svg className="night-trail-sky" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" shapeRendering="crispEdges">
      {stars.map(([x, y, k]) => <rect key={`${x}-${y}`} className={`night-star night-star-${k}`} x={x} y={y} width={k === 0 ? 4 : 2} height={k === 0 ? 4 : 2} />)}
      {moon.map(([x, y]) => <rect key={`m${x}-${y}`} className="night-moon" x={x} y={y} width="4" height="4" />)}
    </svg>
    <svg className="night-trail-layer night-trail-back" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" shapeRendering="crispEdges">
      {backPines.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} />)}
    </svg>
    <svg className="night-trail-layer night-trail-front" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" shapeRendering="crispEdges">
      {frontPines.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} />)}
    </svg>
    <canvas className="night-trail-flies" ref={canvas} />
    <span className="night-shooting-star" />
    <span className="night-owl"><i /><i /></span>
    <div className="night-trail-ground">
      <span className="night-stump"><span className="night-laptop"><b>hei.sh</b><i /></span></span>
      <span className="night-flowers" />
      <span className="night-tent" />
      <span className="night-campfire"><i /><i /><i /><s /><s /><s /></span>
      <span className="night-duck" data-state={duckState}><DuckSprite large /></span>
    </div>
  </div>;
}

