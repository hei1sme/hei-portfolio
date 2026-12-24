"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import DuckSprite from "../../components/portfolio/DuckSprite";
import Icon from "../../components/portfolio/Icon";
import { usePortfolioMotion } from "../../components/portfolio/PortfolioMotion";
import { trailPhotos } from "../../../lib/photos";
import { manuscriptsInSubmission, publicationRecords } from "../research/portfolioData";

// Short window names for the published papers; full titles stay in the publications section.
const shortTitle: Record<string, string> = { smokenet: "SmokeNet", evening: "Warning Before the Evening Peak" };
const published = publicationRecords.filter(paper => paper.status === "Published");
const submitted = manuscriptsInSubmission.length;

// Twinkling stars over the open sky (percent of the hero); k picks the rhythm.
const stars = [[38, 6, 0], [44, 15, 1], [52, 4, 2], [57, 19, 0], [63, 9, 1], [71, 14, 2], [78, 5, 0], [84, 21, 1], [48, 24, 2], [67, 26, 0]];

type WindowId = "papers" | "cv" | "duck" | "photos";
const titles: Record<WindowId, string> = { papers: "papers.exe", cv: "cv.txt", duck: "duck.exe", photos: "photos.exe" };
// photos.exe joins the desktop once lib/photos.ts lists at least one photo.
const windowIds = (Object.keys(titles) as WindowId[]).filter(id => id !== "photos" || trailPhotos.length);

// A retro desktop over the forest desk: windows drag (pointer only), raise on click, minimise to the taskbar.
export default function HeroDesktop() {
  const { paused, reduced } = usePortfolioMotion();
  const [open, setOpen] = useState<Record<WindowId, boolean>>({ papers: true, cv: true, duck: true, photos: false });
  const [order, setOrder] = useState<WindowId[]>(["photos", "duck", "cv", "papers"]);
  const [offset, setOffset] = useState<Record<WindowId, [number, number]>>({ papers: [0, 0], cv: [0, 0], duck: [0, 0], photos: [0, 0] });
  const [photo, setPhoto] = useState(0);
  const [clock, setClock] = useState("--:--");
  const drag = useRef<{ id: WindowId; x: number; y: number; start: [number, number]; bounds: DOMRect; box: DOMRect } | null>(null);

  // Narrow or short desktops open only papers.exe so the windows don't crowd the desk and copy.
  useEffect(() => { if (matchMedia("(min-width: 901px) and ((max-width: 1180px) or (max-height: 800px))").matches) setOpen({ papers: true, cv: false, duck: false, photos: false }); }, []);

  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }));
    tick();
    const timer = window.setInterval(tick, 20000);
    return () => clearInterval(timer);
  }, []);

  // Fireflies drift over the jungle and scatter from the pointer; one still frame when motion is off.
  const flies = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = flies.current, hero = c?.closest<HTMLElement>(".garden-hero");
    const ctx = c?.getContext("2d");
    if (!c || !hero || !ctx) return;
    const still = paused || reduced;
    let w = 0, h = 0, raf = 0, visible = true;
    const pointer = { x: -999, y: -999 };
    const swarm = Array.from({ length: 34 }, (_, i) => ({ x: 0.3 + Math.random() * 0.7, y: 0.35 + Math.random() * 0.55, vx: 0, vy: 0, t: i * 0.9 }));
    const resize = () => { const b = c.getBoundingClientRect(); w = c.width = Math.round(b.width); h = c.height = Math.round(b.height); };
    const draw = (step: boolean) => {
      ctx.clearRect(0, 0, w, h);
      for (const f of swarm) {
        if (step) {
          f.t += 0.02;
          f.vx += Math.cos(f.t * 1.3) * 0.00004; f.vy += Math.sin(f.t) * 0.00004;
          const dx = f.x * w - pointer.x, dy = f.y * h - pointer.y, d = Math.hypot(dx, dy);
          if (d < 120) { f.vx += (dx / d) * 0.0009; f.vy += (dy / d) * 0.0009; }
          f.vx *= 0.94; f.vy *= 0.94; f.x += f.vx; f.y += f.vy;
          if (f.x < 0) f.x += 1; if (f.x > 1) f.x -= 1;
          f.y = Math.min(0.95, Math.max(0.2, f.y));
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
    resize(); draw(false); io.observe(hero); start();
    addEventListener("resize", resize);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => { stop(); io.disconnect(); removeEventListener("resize", resize); hero.removeEventListener("pointermove", move); hero.removeEventListener("pointerleave", leave); };
  }, [paused, reduced]);

  const raise = (id: WindowId) => setOrder(list => [...list.filter(item => item !== id), id]);
  const toggle = (id: WindowId) => {
    setOpen(state => ({ ...state, [id]: !state[id] }));
    raise(id);
  };
  // Closing from inside a window would drop focus to the page; hand it to the window's taskbar button.
  const hide = (id: WindowId) => {
    toggle(id);
    document.querySelector<HTMLButtonElement>(`.hero-tasks [data-window="${id}"]`)?.focus();
  };

  const startDrag = (id: WindowId) => (event: ReactPointerEvent<HTMLDivElement>) => {
    raise(id);
    if (event.button !== 0 || (event.target as HTMLElement).closest("button") || !matchMedia("(min-width: 901px)").matches) return;
    const win = event.currentTarget.parentElement!, hero = win.closest(".garden-hero")!;
    drag.current = { id, x: event.clientX, y: event.clientY, start: offset[id], bounds: hero.getBoundingClientRect(), box: win.getBoundingClientRect() };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    // Keep the whole window, shadow included, between the header and the taskbar.
    const dx = Math.min(d.bounds.right - d.box.right, Math.max(d.bounds.left - d.box.left, event.clientX - d.x));
    const dy = Math.min(d.bounds.bottom - 62 - d.box.bottom, Math.max(d.bounds.top + 100 - d.box.top, event.clientY - d.y));
    setOffset(state => ({ ...state, [d.id]: [d.start[0] + dx, d.start[1] + dy] }));
  };
  const endDrag = () => { drag.current = null; };

  const frame = (id: WindowId, body: React.ReactNode) => <section
    key={id}
    className={`hero-win hero-win-${id}`}
    aria-labelledby={`hero-win-${id}-title`}
    hidden={!open[id]}
    onPointerDown={() => raise(id)}
    style={{ zIndex: 4 + order.indexOf(id), translate: `${offset[id][0]}px ${offset[id][1]}px` }}
  >
    <div className="hero-win-bar" onPointerDown={startDrag(id)} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
      <p id={`hero-win-${id}-title`}>{titles[id]}</p>
      <button type="button" aria-label={`Minimise ${titles[id]}`} onClick={() => hide(id)}><span aria-hidden="true">_</span></button>
      <button type="button" aria-label={`Close ${titles[id]}`} onClick={() => hide(id)}><span aria-hidden="true">×</span></button>
    </div>
    <div className="hero-win-body">{body}</div>
  </section>;

  return <>
    <div className="hero-wallpaper" aria-hidden="true" />
    <div className="hero-ambient" aria-hidden="true">
      {stars.map(([x, y, k]) => <i key={`${x}-${y}`} className={`hero-star hero-star-${k}`} style={{ left: `${x}%`, top: `${y}%` }} />)}
      <span className="hero-shooting-star" />
      <span className="hero-crt-glow" />
      <canvas ref={flies} className="hero-fireflies" />
    </div>
    <nav className="hero-icons" aria-label="Desktop shortcuts">
      <Link href="/research"><span className="hero-icon hero-icon-folder" aria-hidden="true" />research</Link>
      <a href="#garden-work"><span className="hero-icon hero-icon-folder" aria-hidden="true" />projects</a>
      <a href="/HungLNG_Resume.pdf" target="_blank" rel="noreferrer"><span className="hero-icon hero-icon-doc" aria-hidden="true" />cv.pdf</a>
    </nav>
    <div className="hero-windows" data-motion={paused || reduced ? "still" : "on"}>
      {frame("papers", <>
        <ul>{published.map(paper => <li key={paper.id}><a href="#garden-publications"><b>{shortTitle[paper.id] ?? paper.title}</b><span>{paper.venue.split(" · ")[0]}</span></a></li>)}</ul>
        <p><a href="#garden-publications">{submitted} manuscripts in submission</a></p>
      </>)}
      {frame("cv", <>
        <p className="hero-cv-name">Open to research internships and AI/ML engineering roles.</p>
        <dl><div><dt>field</dt><dd>XAI · computer vision</dd></div><div><dt>papers</dt><dd>{published.length} published · {submitted} in submission</dd></div></dl>
        <p className="hero-cv-link"><a href="/HungLNG_Resume.pdf" target="_blank" rel="noreferrer">open cv.pdf <Icon name="external" size={14} /></a></p>
      </>)}
      {frame("duck", <button type="button" className="hero-duck-run" onClick={() => window.dispatchEvent(new Event("portfolio:playground"))}>
        <span className="hero-duck-sprite"><DuckSprite large /></span>
        <span className="hero-duck-label">play break?</span>
      </button>)}
      {trailPhotos.length ? frame("photos", <>
        <div className="hero-photo"><Image key={trailPhotos[photo].src} src={trailPhotos[photo].src} alt={trailPhotos[photo].alt} fill sizes="340px" /></div>
        <div className="hero-photo-row"><p aria-live="polite">{trailPhotos[photo].caption}</p>{trailPhotos.length > 1 ? <button type="button" onClick={() => setPhoto(index => (index + 1) % trailPhotos.length)}>next <Icon name="right" size={14} /></button> : null}</div>
      </>) : null}
    </div>
    <div className="hero-taskbar">
      <button type="button" className="hero-start" onClick={() => window.dispatchEvent(new Event("portfolio:command"))} aria-label="Start: open the command menu">START</button>
      <div className="hero-tasks" role="group" aria-label="Open windows">
        {windowIds.map(id => <button key={id} type="button" data-window={id} aria-pressed={open[id]} onClick={() => toggle(id)}>{titles[id]}</button>)}
      </div>
      <time className="hero-clock" aria-label="Local time">{clock}</time>
    </div>
  </>;
}
