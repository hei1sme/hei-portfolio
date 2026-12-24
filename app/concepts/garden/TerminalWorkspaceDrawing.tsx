import { useSyncExternalStore, type ReactNode } from "react";

export const terminalWorkspaceDescription = "A pixel-art workstation in a tropical forest at night, with a glowing CRT, a laptop, and my running duck on the trail.";

export const terminalDeskImage = "/images/personal/forest-terminal-workspace-mobile.webp";

// From 901px the desk is painted into the wallpaper, so only smaller screens load it.
const wide = "(min-width: 901px)";
const watchWidth = (change: () => void) => {
  const query = matchMedia(wide);
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
};

export default function TerminalWorkspaceDrawing({ character }: { character?: ReactNode }) {
  const small = useSyncExternalStore(watchWidth, () => !matchMedia(wide).matches, () => false);
  return <svg viewBox="0 0 900 800" fill="none" aria-hidden="true" className="botanical-drawing terminal-workspace-drawing">
    {character && <defs><clipPath id="terminal-duck-crop"><rect y="3.72" width="124" height="120.28" /></clipPath></defs>}
    {/* The shared runtime expects back, middle, front layers in order; the duck follows the middle one. */}
    <g data-botanical-layer="back" />
    <g data-botanical-layer="middle">
      {/* The server-rendered poster draws the desk in CSS instead, which phones-only media queries can gate. */}
      {character && small ? <image href={terminalDeskImage} x="6" y="36" width="888" height="714" /> : null}
      <path className="botanical-route-edge" pathLength="1" d="M112 650Q288 670 439 648T795 642" stroke="#a8c2eb" strokeWidth="2" opacity=".7" />
    </g>
    <g data-botanical-actor="true">{character ?? <image href="/images/personal/running-duck-rest-v1.webp" x="275" y="535" width="124" height="124" />}</g>
    <g data-botanical-layer="front" />
  </svg>;
}
