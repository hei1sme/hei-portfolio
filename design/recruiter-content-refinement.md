# Research visibility refinement — 2026-10-27

The owner authorized the improvements discussed after reviewing the Sculpture
site, then explicitly deferred unavailable research figures and demos. Missing
inputs and continuation steps are tracked in `notes/portfolio-backlog.md`.

This pass preserves the existing palette, type, Sculpture, duck behavior, four
project summaries and published/under-review distinction.

- Paper identity, authorship, reported evaluation and paper/code links come
  before the architecture in source and phone layout. Desktop keeps the
  architecture on the left using named grid areas. Contribution and methods
  remain visible; no disclosure is introduced.
- A short hero line names both research internships and AI/ML engineering
  opportunities, following the owner's stated audience. No start date or
  location preference is invented.
- The journey's first-paper milestone focuses on its place in the research
  journey and links back to the full publication rather than repeating its
  authorship and external paper action. The lab summary links to the lab repo.
- No new benchmark, forecast, XAI output, PPE detection or ASR sample is created
  without an actual project artifact.

The public SmokeNet tree and EDA notebook were read without executing notebook
code. The notebook includes data-analysis plots, not the missing prediction or
attribution results. Existing reported metrics remain scoped as before.

## Verification

Production build (including lint/types), standalone TypeScript and diff checks
passed. The targeted Impeccable source detector returned `[]`. Existing SWC
version and Browserslist warnings remain; dependencies were not changed.

Fresh Chromium inspection confirmed the desktop figure/content columns remain
side by side. At 390 px, the title, author role, evaluation and paper/code
actions all precede the architecture in DOM and visual layout. All four project
summaries and three under-review manuscripts remain. Keyboard focus reaches
Read published paper, then Methods & results, with visible focus. The journey
link reaches `#garden-published-paper`; CV and the three checked project routes
return 200. Reduced motion still hides the duck follower. No page or console
errors were recorded during the targeted checks.

Viewport checks at 390, 900, 901, 1024 and 1440 px showed no horizontal overflow.
At desktop sizes, the new availability line leaves the hero paper link clear of
the bottom sculpture controls. Desktop hero/publication and phone publication
screenshots were visually inspected in ignored `output/playwright/`:
`content-refinement-hero-desktop.png`, `content-refinement-paper-desktop.png`,
`content-refinement-paper-mobile.png`. This is Chromium emulation, not a
physical-device or cross-browser certification.

## Selected projects update (2026-12-07)

Owner-confirmed lineup: SmokeNet, Evening Peak, Preference MORL and SceneCRC-3D. MERR-GAT,
Vietnamese ASR and PPE moved to `archivedProjectRecords`; their case pages are unchanged.

- MORL: the repository README (7 Dec 2026) lists the owner as lead and corresponding author of
  the Stage 1A boundary-preference-sampling paper (with Quoc Viet Huynh and Hoai Nam Ngo); the
  owner confirmed first author. It grew from a course project led by Huynh Quoc Viet, where the
  owner did architecture, demo and systems. Venue undecided, so none is named, and the paper's
  comparison is not reported before submission. The 10/10 PPO results are labelled as course
  validation evidence; failed PCQN gates are disclosed. Dates start Oct 2026 (earliest record).
- Evening Peak contribution, owner-confirmed: worked on the study with a mentor, as second author.
- SceneCRC-3D: owner confirms an unsubmitted draft, first author with Quoc-Viet Huynh. The
  repository is private, so there is no code link, no draft title and no draft numbers; the
  figure is a labelled method schematic.
- Evening Peak: its code link was removed because GitHub could not resolve the repository.

## Codex deep check (2026-12-07)

Applied after verification: MORL status follows the source repository's `research/state.json`
(under submission, one-shot final test done); Evening Peak's disputed 1-day MAE is off the CV
and its dead code link is off the publication record; softer wording where claims exceeded
evidence (SmokeNet loss, ASR corpus split, MERR attribution planned, PPE summary, AgroTwin 6/8,
FCAJ OJT period); Markdown CV runs repaired.

Not applied, with reasons: Evening Peak stays "Published" (DOI resolves; Springer lists the
volume's chapters as published 5 Dec 2026). CosmicOptic and FCAJ links stay (repositories are
public). SceneCRC-3D stays "manuscript in preparation" (owner-confirmed draft, first author).
Left for the owner: double-blind anonymity on public pages, the current anomaly-paper status, AI/ML resume
reordering and the blog rewrite.

Owner follow-up (2026-12-07): the anomaly-detection paper has no current venue, so it is
listed as a manuscript with no venue and its 94.3% figure is dropped; it no longer counts as
under review. The device-coverage submission keeps its title but shows no venue while under double-blind
review. The AI/ML resume moves Technical Skills above Experience, following the
tech-resume-optimizer order; project order stays relevance-first (MORL second, as ML evidence).
The first blog post gets a personal opening, a tighter excerpt and no stock closer.

## Status refresh and fixes (2026-12-24)

Statuses follow the owner's private research registry; review details, manuscript numbers and
unannounced projects stay out of this repository.

- SceneCRC-3D: submitted to a journal in December 2026, first and corresponding author. The title
  is listed; the journal is not named until its review model is confirmed. No results are reported.
- Preference MORL: manuscript in preparation. It has not been submitted, which supersedes the
  "under submission" wording above.
- Bloom audit: "Submitted" to ACIIDS 2027, because review has not been confirmed.
- `manuscriptsInSubmission` groups "Submitted" and "Under review"; each row shows its own status.
- The internship report link now points to its public repository; the hosted page returned 404.
- The desk image loads only up to 900px (`forest-terminal-workspace-mobile.webp`); wider screens use
  the desk painted into the wallpaper. `forest-terminal-workspace.webp` stays as the full-size source.
- Wallpapers have AVIF versions with the WebP files as fallback.
- Case studies in the command menu are generated from the project records.
