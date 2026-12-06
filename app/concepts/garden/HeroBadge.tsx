"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePortfolioMotion } from "../../components/portfolio/PortfolioMotion";
import { publicationRecords } from "../research/portfolioData";

const published = publicationRecords.filter(paper => paper.status === "Published").length;
const reviewing = publicationRecords.length - published;

// A lanyard researcher card that swings toward the pointer on a damped spring.
export default function HeroBadge() {
  const { paused, reduced } = usePortfolioMotion();
  const badge = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = badge.current;
    if (!el || paused || reduced) { el?.style.setProperty("--swing", "0deg"); return; }
    let angle = 0, velocity = 0, target = 0, raf = 0, lastX = innerWidth / 2;
    const step = () => {
      velocity = (velocity + (target - angle) * 0.04) * 0.9;
      angle += velocity;
      target *= 0.96;
      el.style.setProperty("--swing", `${angle.toFixed(2)}deg`);
      raf = Math.abs(velocity) + Math.abs(target - angle) > 0.01 ? requestAnimationFrame(step) : 0;
    };
    const move = (e: PointerEvent) => {
      target = Math.max(-14, Math.min(14, target - (e.clientX - lastX) * 0.18));
      lastX = e.clientX;
      if (!raf) raf = requestAnimationFrame(step);
    };
    // A small swing on arrival, as if the card was just clipped on.
    target = 9;
    raf = requestAnimationFrame(step);
    addEventListener("pointermove", move, { passive: true });
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, [paused, reduced]);

  return <Link ref={badge} href="/research" className="hero-badge" aria-label="Researcher card: open the research page">
    <span className="hero-badge-strap" aria-hidden="true" />
    <span className="hero-badge-clip" aria-hidden="true" />
    <span className="hero-badge-card">
      <span className="hero-badge-top"><b>RESEARCHER<br />CARD</b><span>2026</span></span>
      <span className="hero-badge-photo"><Image src="/profile.jpg" alt="" fill sizes="96px" /></span>
      <span className="hero-badge-name">Le Nguyen Gia Hung</span>
      <span className="hero-badge-row"><span>Field</span><b>AI · XAI</b></span>
      <span className="hero-badge-row"><span>School</span><b>FPT University</b></span>
      <span className="hero-badge-row"><span>Papers</span><b>{published} pub · {reviewing} review</b></span>
      <span className="hero-badge-row"><span>ORCID</span><b>…7120-8167</b></span>
    </span>
  </Link>;
}
