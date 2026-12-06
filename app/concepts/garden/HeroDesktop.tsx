"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import DuckSprite from "../../components/portfolio/DuckSprite";
import { usePortfolioMotion } from "../../components/portfolio/PortfolioMotion";
import { publicationRecords } from "../research/portfolioData";

// Short window names for the published papers; full titles stay in the publications section.
const shortTitle: Record<string, string> = { smokenet: "SmokeNet", evening: "Warning Before the Evening Peak" };
const published = publicationRecords.filter(paper => paper.status === "Published");
const reviewing = publicationRecords.length - published.length;

type WindowId = "papers" | "cv" | "duck";
const titles: Record<WindowId, string> = { papers: "papers.exe", cv: "cv.txt", duck: "duck.exe" };

// A retro desktop over the forest desk: windows drag (pointer only), raise on click, minimise to the taskbar.
export default function HeroDesktop() {
  const { paused, reduced } = usePortfolioMotion();
  const [open, setOpen] = useState<Record<WindowId, boolean>>({ papers: true, cv: true, duck: true });
  const [order, setOrder] = useState<WindowId[]>(["duck", "cv", "papers"]);
  const [offset, setOffset] = useState<Record<WindowId, [number, number]>>({ papers: [0, 0], cv: [0, 0], duck: [0, 0] });
  const [clock, setClock] = useState("--:--");
  const drag = useRef<{ id: WindowId; x: number; y: number; start: [number, number]; bounds: DOMRect; box: DOMRect } | null>(null);

  // Mid-width screens start with duck.exe minimised so the windows don't pile up.
  useEffect(() => { if (matchMedia("(min-width: 901px) and (max-width: 1180px)").matches) setOpen(state => ({ ...state, duck: false })); }, []);

  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }));
    tick();
    const timer = window.setInterval(tick, 20000);
    return () => clearInterval(timer);
  }, []);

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
    // Keep the whole window, shadow included, inside the hero and above the taskbar.
    const dx = Math.min(d.bounds.right - d.box.right, Math.max(d.bounds.left - d.box.left, event.clientX - d.x));
    const dy = Math.min(d.bounds.bottom - 62 - d.box.bottom, Math.max(d.bounds.top - d.box.top, event.clientY - d.y));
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
    <nav className="hero-icons" aria-label="Desktop shortcuts">
      <Link href="/research"><span className="hero-icon hero-icon-folder" aria-hidden="true" />research</Link>
      <a href="#garden-work"><span className="hero-icon hero-icon-folder" aria-hidden="true" />projects</a>
      <a href="/HungLNG_Resume.pdf" target="_blank" rel="noreferrer"><span className="hero-icon hero-icon-doc" aria-hidden="true" />cv.pdf</a>
    </nav>
    <div className="hero-windows" data-motion={paused || reduced ? "still" : "on"}>
      {frame("papers", <>
        <ul>{published.map(paper => <li key={paper.id}><a href="#garden-publications"><b>{shortTitle[paper.id] ?? paper.title}</b><span>{paper.venue.split(" · ")[0]}</span></a></li>)}</ul>
        <p><a href="#garden-publications">{reviewing} manuscripts under review</a></p>
      </>)}
      {frame("cv", <>
        <p className="hero-cv-name">Le Nguyen Gia Hung</p>
        <p>AI undergraduate researcher · FPT University</p>
        <dl><div><dt>field</dt><dd>XAI · computer vision</dd></div><div><dt>papers</dt><dd>{published.length} published · {reviewing} in review</dd></div></dl>
      </>)}
      {frame("duck", <button type="button" className="hero-duck-run" onClick={() => window.dispatchEvent(new Event("portfolio:playground"))}>
        <span className="hero-duck-sprite"><DuckSprite large /></span>
        <span className="hero-duck-label">play break?</span>
      </button>)}
    </div>
    <div className="hero-taskbar">
      <button type="button" className="hero-start" onClick={() => window.dispatchEvent(new Event("portfolio:command"))} aria-label="Start: open the command menu">START</button>
      <div className="hero-tasks" role="group" aria-label="Open windows">
        {(Object.keys(titles) as WindowId[]).map(id => <button key={id} type="button" data-window={id} aria-pressed={open[id]} onClick={() => toggle(id)}>{titles[id]}</button>)}
      </div>
      <time className="hero-clock" aria-label="Local time">{clock}</time>
    </div>
  </>;
}
