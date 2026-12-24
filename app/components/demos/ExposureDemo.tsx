"use client";

import { useState } from "react";
import DemoFrame from "./DemoFrame";

// Shares reported in the published paper (AJCAI 2026); nothing here is interpolated.
const missed = { 20: 36.3, 25: 52.4, 30: 64.9 };
type Trigger = keyof typeof missed;
const triggers: Trigger[] = [20, 25, 30];
const cell = 10;

export default function ExposureDemo() {
  const [trigger, setTrigger] = useState<Trigger>(25);
  const share = missed[trigger];
  return <DemoFrame id="demo" file="alert.exe" title="Move the alert level. How much does it miss?" note={<>The three shares are the ones reported in the paper. &ldquo;Harmful exposure&rdquo; means PM₂.₅ above the health guideline, added up over the hours it occurred.</>}>
    <fieldset className="demo-choices">
      <legend>Send an alert when the daily average passes</legend>
      {triggers.map(value => <label key={value}><input type="radio" name="demo-trigger" value={value} checked={trigger === value} onChange={() => setTrigger(value)} /><span>{value} µg/m³{value === 25 ? <small>national trigger</small> : null}</span></label>)}
    </fieldset>
    <svg className="demo-exposure" viewBox={`0 0 ${20 * cell} ${5 * cell}`} aria-hidden="true">
      {Array.from({ length: 100 }, (_, i) => {
        // Fill column by column; the boundary square is split so 52.4% is drawn as 52.4 squares.
        const x = Math.floor(i / 5) * cell, y = (i % 5) * cell, size = cell - 1.4;
        const fill = Math.max(0, Math.min(1, share - i));
        return <g key={i}><rect x={x} y={y} width={size} height={size} className="demo-caught" />{fill > 0 ? <rect x={x} y={y} width={size} height={+(size * fill).toFixed(2)} className="demo-missed" /> : null}</g>;
      })}
    </svg>
    <p className="demo-legend" aria-hidden="true"><span><i className="demo-key-missed" />No alert that day</span><span><i className="demo-key-caught" />Alert sent</span><span>1 square = 1% of harmful exposure</span></p>
    <p className="demo-result" aria-live="polite" aria-atomic="true"><strong>{share}%</strong> of harmful exposure falls on days that never set off this alert, even if every forecast is perfect.</p>
  </DemoFrame>;
}
