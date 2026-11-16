# AgroTwin portfolio and CV update — 16 November 2026

The owner confirmed participation in NASA International Space Apps Challenge 2026, AgroTwin as the project, personal team leadership, and removal of Hieu from current credits. The participation certificate confirms 14–15 November 2026; its copy remains private in ignored `docs/career/agrotwin-2026/`. No certificate image is published.

## Evidence and scope

- Public source: https://github.com/NeuraX-Lab/AgroTwin (selected v4, default branch `infra/nasa-submission`). README, validation and provenance distinguish climatology and authored evidence cards from field validation.
- Current demo, supplied by owner: https://agrotwin-fieldshift.vercel.app/ . Root and `/api/health` returned HTTP 200; health reported v4, six models and 17/17 verified evidence cards at this check.
- NeuraX current team profile and role handoffs support product scope, explanation/acceptance work and shared core data/AI integration. Earlier planned assignments are not proof of completed contributions.
- Current credited public roster: Le Nguyen Gia Hung (team lead), Huynh Quoc Viet, Nguyen Thanh Hang, Vo Thi Ngoc Bich and Nguyen Hoang Quang Luat. Current private roster updated without overwriting other local changes. Source Git authorship and historical provenance remain intact.

## Changes

Added AgroTwin to the homepage's existing applied-work section and `/projects/agrotwin`, using the actual dashboard capture from public `docs/images/dashboard.png`. Its caption labels regional context, the study boundary and disconnected sensors. Added optional per-project demo and image-label fields without changing earlier cards or the hero. The case explains methods, personal contribution, the bounded RAG diagnostic and historical climate-evaluation limits.

Both LaTeX CV variants, their digital/print PDFs and public Markdown exports now include AgroTwin. Preserve 11pt XCharter and 18mm margins. Slightly reduced section/list spacing and shortened repeated wording retain two research pages and one AI/ML page. The AI/ML header now contains the existing publication note instead of repeating it in a closing section. New extraction checks require AgroTwin, team lead, NASA POWER and both project links.

## Verification and runtime

Portfolio runtime: WSL Ubuntu-24.04, Node in `~/.local/bin`, lockfile `package-lock.json`. CV compiler: existing Tectonic; review Python: `.codex/tooling/pdf-review-env/bin/python`.

Checks: `npm run lint`, `npm run typecheck`, `npm run audit:code -- --check`, `npm run build`; `python3 scripts/build-cv.py`; `.codex/tooling/pdf-review-env/bin/python scripts/check-cv-text.py --directory public`. All pass. All six PDF pages visually inspected; both print QR codes decoded to the portfolio URL. `zxing-cpp` was added only to the ignored PDF review environment for QR decoding.

Disposable headless Edge browser checks on local production port 3107 covered desktop/mobile AgroTwin homepage card and case, keyboard skip-link focus, reduced-motion rendering, no-JavaScript case content, blog, CosmicOptic and courtyard route. No page/console errors or mobile horizontal overflow observed. These are focused smoke checks, not an exhaustive accessibility audit. Screenshots/logs stay in ignored `output/agrotwin-*`.

GitHub project description, 12 topics and homepage were updated separately. README/deployment links and team-lead credits are handled in AgroTwin's own branch/PR. No model retraining, benchmark, credentials change, collaborator-access removal or historical-author rewrite is part of this task.
