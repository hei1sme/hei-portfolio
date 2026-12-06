import type { ReactNode } from "react";

export const terminalWorkspaceDescription = "A pixel-art workstation in a tropical forest at night, with a glowing CRT, a laptop, and my running duck on the trail.";

export default function TerminalWorkspaceDrawing({ character }: { character?: ReactNode }) {
  return <svg viewBox="0 0 900 800" fill="none" aria-hidden="true" className="botanical-drawing terminal-workspace-drawing">
    {character && <defs><clipPath id="terminal-duck-crop"><rect y="3.72" width="124" height="120.28" /></clipPath></defs>}
    <g data-botanical-layer="back" stroke="#a8c2eb" strokeWidth="2" opacity=".72">
      <path d="M68 190V145H113M788 145H833V190M68 596V642H113M788 642H833V596" />
      <circle cx="797" cy="110" r="15" />
      <path d="M770 110H824M797 83V137" />
    </g>
    <g data-botanical-layer="middle">
      <image href="/images/personal/forest-terminal-workspace.webp" x="6" y="36" width="888" height="714" />
      <path className="botanical-route-edge" pathLength="1" d="M112 650Q288 670 439 648T795 642" stroke="#a8c2eb" strokeWidth="2" opacity=".7" />
    </g>
    <g data-botanical-actor="true">{character ?? <image href="/images/personal/running-duck-rest-v1.webp" x="275" y="535" width="124" height="124" />}</g>
    <g data-botanical-layer="front" stroke="#d7ed91" strokeWidth="2" opacity=".7">
      <path d="M621 701H793M638 695V707M663 697V705M688 697V705M713 695V707M738 697V705M763 697V705M788 695V707" />
    </g>
  </svg>;
}
