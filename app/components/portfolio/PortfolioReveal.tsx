"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Scroll-in motion inspired by React Bits (Decrypted Text, Pixel Transition, Count Up), written
// without extra dependencies. Text stays in the DOM and readable; figures only gain a brief
// pixel cover. Paused or reduced motion skips every effect.
const HEADINGS = ".portfolio-site :is(main, article) :is(h1, h2):not(dialog *)";
const FIGURES = ".portfolio-site :is(main, article) :is(figure > a, .garden-writing-image, .garden-index-thumb, .garden-person-image, .portfolio-build-visual, .portfolio-writing-cover)";
// Cards and list rows step up a few pixels as they arrive; their text is never hidden.
const CARDS = ".portfolio-builds > *, .garden-journey-spread > *, .garden-certifications > *, .garden-index-work > article, .garden-writing-entry, .portfolio-writing-card, .portfolio-research-list > li, .portfolio-research-interests ol > li, .portfolio-research-log li, .garden-tool-stages > li, .portfolio-case-metrics > div, .garden-published-paper, .garden-published-list li, .portfolio-prose > :is(p, ul, ol)";
const COUNTS = ".portfolio-research-stats strong";
const GLYPHS = "!<>-_/[]{}=+*^?#01";

const still = () => document.querySelector(".portfolio-site")?.getAttribute("data-motion-paused") === "true" || matchMedia("(prefers-reduced-motion: reduce)").matches;

function decrypt(el: HTMLElement) {
  const nodes: [Text, string][] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) if (n.nodeValue?.trim()) nodes.push([n as Text, n.nodeValue]);
  if (!nodes.length) return;
  if (!el.hasAttribute("aria-label")) el.setAttribute("aria-label", el.innerText.replace(/\s+/g, " ").trim());
  const start = performance.now(), duration = 650;
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    for (const [node, text] of nodes) {
      const fixed = Math.floor(text.length * p);
      node.nodeValue = text.slice(0, fixed) + [...text.slice(fixed)].map(ch => (ch === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join("");
    }
    if (p < 1) requestAnimationFrame(tick);
    else for (const [node, text] of nodes) node.nodeValue = text;
  };
  requestAnimationFrame(tick);
}

function pixelate(el: HTMLElement) {
  if (getComputedStyle(el).position === "static") el.style.position = "relative";
  const canvas = document.createElement("canvas");
  canvas.className = "portfolio-pixel-cover";
  canvas.setAttribute("aria-hidden", "true");
  el.append(canvas);
  const { width, height } = el.getBoundingClientRect();
  const size = 14, cols = Math.ceil(width / size), rows = Math.ceil(height / size);
  canvas.width = cols; canvas.height = rows;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas.remove();
  ctx.fillStyle = "#101c37"; ctx.fillRect(0, 0, cols, rows);
  const cells = Array.from({ length: cols * rows }, (_, i) => i).sort(() => Math.random() - 0.5);
  const start = performance.now(), duration = 520;
  let done = 0;
  const tick = (now: number) => {
    const target = Math.floor(cells.length * Math.min(1, (now - start) / duration));
    for (; done < target; done++) ctx.clearRect(cells[done] % cols, (cells[done] / cols) | 0, 1, 1);
    if (done < cells.length) requestAnimationFrame(tick);
    else canvas.remove();
  };
  requestAnimationFrame(tick);
}

function nudge(el: HTMLElement) {
  const index = el.parentElement ? [...el.parentElement.children].indexOf(el) % 6 : 0;
  el.animate([{ transform: "translateY(18px)" }, { transform: "none" }], { duration: 360, delay: index * 70, easing: "steps(4, end)", fill: "backwards" });
}

function countUp(el: HTMLElement) {
  const target = Number(el.textContent);
  if (!Number.isFinite(target) || target <= 0) return;
  const start = performance.now(), duration = 700;
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    el.textContent = String(Math.round(target * (1 - (1 - p) ** 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  el.textContent = "0";
  requestAnimationFrame(tick);
}

export default function PortfolioReveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (still()) return;
    const effects: [string, (el: HTMLElement) => void][] = [[HEADINGS, decrypt], [FIGURES, pixelate], [CARDS, nudge], [COUNTS, countUp]];
    const run = new WeakMap<Element, (el: HTMLElement) => void>();
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        // Elements already on screen when the page loads, or reached by keyboard, stay as they are.
        if (!still() && document.querySelector(".portfolio-site")?.getAttribute("data-input") !== "keyboard") run.get(entry.target)?.(entry.target as HTMLElement);
      }
    }, { rootMargin: "0px 0px -12% 0px" });
    const timer = window.setTimeout(() => {
      for (const [selector, effect] of effects) document.querySelectorAll<HTMLElement>(selector).forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < innerHeight * 0.88) { if (effect === countUp) countUp(el); return; }
        run.set(el, effect);
        io.observe(el);
      });
    }, 400);
    return () => { clearTimeout(timer); io.disconnect(); };
  }, [pathname]);
  return null;
}
