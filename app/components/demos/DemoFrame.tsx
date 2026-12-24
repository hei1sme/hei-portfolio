import type { ReactNode } from "react";

/** The shared retro window for the case-study demos. `note` says what the numbers are, and what they are not. */
export default function DemoFrame({ id, file, title, note, children }: { id: string; file: string; title: string; note: ReactNode; children: ReactNode }) {
  return <section className="demo" id={id} aria-labelledby={`${id}-title`}>
    <p className="demo-bar" aria-hidden="true">{file}</p>
    <div className="demo-body">
      <h2 className="demo-title" id={`${id}-title`}>{title}</h2>
      {children}
      <p className="demo-note">{note}</p>
    </div>
  </section>;
}
