# Interactive demos, duck trail run and terminal (2026-12-24)

Requested by the owner. The demos sit on their case pages at `#demo`; the homepage links to them
from the project index and the Evening Peak paper (`interactive` in `portfolioData.ts`).

| Piece | Where | What it may claim |
| --- | --- | --- |
| Alert level | `components/demos/ExposureDemo.tsx` | Only the three shares in the paper: 36.3%, 52.4%, 64.9%. Do not interpolate between them. |
| Which points would you trust? | `TrustDemo.tsx`, `trustScenes.ts` | An invented simulation and labelled so. Never present it as SceneCRC-3D output or results. |
| Sampling rules | `PreferenceDemo.tsx`, `preferenceRules.ts` | The three samplers from the public `simplex_metrics.py`. Shows where training lands, not which rule wins. |

The three trust scenes have different right answers: a middle cut-off, a strict cut-off, and abstain.
If the seeds or ranges change, check that this still holds.

**Duck trail run.** `DuckTrail.tsx` draws the game; `trailRun.ts` holds the rules. It replaces the
shooter on the homepage and reuses the existing duck sprite. The shooter stays on the old
`/concepts/*` routes. The shortest tap must clear the tallest stump, and obstacle gaps must always
leave time to land and jump again. Leaving the window pauses the run. The best distance is kept in
the visitor's own browser. Reduced motion keeps the background still.

**Terminal.** `components/portfolio/shell.tsx` adds typed commands to the command menu. Other text
still searches as before. `run duck` works from every page through `/?play=duck`.

**photos.exe.** Hidden while `lib/photos.ts` is empty. Add only photos the owner supplies.

**Link preview.** `app/opengraph-image.jpg` is a capture of `design/assets/opengraph.html`.

**Phones.** Team builds swipe sideways under 760px instead of stacking.

**Draft article.** `content/blog/WIP/half-the-exposure.mdx` is unpublished until the owner edits it.
