# Forest Terminal and Forest Press

The owner selected Forest Terminal for the homepage and Forest Press for research
and writing on December 6, 2026. Both directions build on the personal wallpapers
and brand kit.

- Forest Terminal uses a navy opening, Pixelify Sans for display type, and a pixel-art
  forest desk. The original six-frame duck runs along a foreground trail using the
  shared botanical animation runtime. Pointer parallax, scrolling, welcome replay,
  the draggable ribbon and global motion controls are part of the experience.
- Forest Press uses warm paper, Manrope, cobalt headings and a three-color rule.
  Research follows the homepage hero and uses the same palette as the writing index,
  articles and case studies. Figures, authorship, results and publication statuses
  retain their source content.
- The homepage puts research, projects and experience ahead of the motion ribbon.
  The hero keeps the name, affiliation, research focus and CV visible
  while the GPA and availability are listed in Education and Contact.
- Cohesion pass (December 6, 2026): the six main homepage sections share one
  heading system, a pixel channel number (01–06, hidden from screen readers),
  a bold cobalt title (cream on navy) and the press stripe. The hero headline has a
  blinking terminal caret over faint CRT scanlines; pause and reduced motion stop it.
  "Let's talk." uses the pixel display type to bookend the hero, and an odd last
  team build spans the full row on desktop. All rules live in `app/portfolio-retro.css`.
- Both published papers share one `PublishedPaper` layout (status, venue, title,
  role, authors, summary, actions, figure). The AJCAI 2026 paper has no figure, so it
  shows a library catalogue card whose series, pages, book title and online date
  come from its Crossref record (checked December 6, 2026). Card facts use Manrope:
  Pixelify's "2" can read as "8". Homepage controls use square corners with a hard
  offset shadow, and cream sections meet navy ones with a dithered pixel edge.
- Review-driven remake (December 6, 2026), from an Impeccable critique (21/32,
  dual-agent), its detector scan and web research on researcher and retro portfolios:
  - Boot screen: the skippable welcome is now a BIOS-style power-on check (facts
    from `portfolioData`, counts spelled out), then the pixel name and the duck run.
    Skip, Esc/Tab, scroll, direct-link bypass and the 4 s failsafe are unchanged.
  - `PortfolioCommand`: a `hei.sh` terminal palette on every page (Ctrl/⌘ K, `/`,
    the header keys or the hero CRT). It jumps to sections, opens CVs and profiles,
    copies the email, pauses motion and has a few duck easter eggs.
  - `/research`: interests linked to the papers, status filters, DOI/case/code links,
    Crossref BibTeX with copy, and a dated lab log. FCAJ completion stays unclaimed.
  - Hero profile links (GitHub, LinkedIn, Scholar, ORCID, research page), pixel
    status stamps, internal links use →, square 404/case chips, compact motion toggle.
  - Pixelify Sans is loaded in the root layout. Never set digits in it where a
    reader must get them right: its "2" reads as "8". Numbers use monospace/Manrope.
- Owner follow-up (December 6, 2026):
  - The hero no longer repeats the SmokeNet publication line (owner: readers scroll to
    it); Publications follows directly. Profile links are GitHub, LinkedIn and Scholar.
  - Toolkit is a retro inventory: one slot style, filled slots for the chosen project
    and a "n of 25" counter. Brand logos were removed for consistency.
  - Both published papers render from the same record fields (headline, summary,
    methods, figure). The AJCAI 2026 figure is the paper's pipeline (`fig_pipeline.pdf`
    from SpeedyLabX/warning-before-the-evening-peak); facts come from the camera-ready v2
    abstract. Its one-day MAE is omitted while text (3.19) and figure (3.18) disagree,
    and its code link waits until that repository is public. No personal contribution
    statement is shown for it until the owner supplies one.
  - Night trail footer (`NightTrail`): the forest at night with parallax pixel pines,
    a pixel moon, cursor-shy fireflies on a canvas and the duck jogging along the trail
    with scroll until it rests by a campfire. Contact text stays above the scene; pause
    and reduced motion give a still scene with the duck resting.
  - `PortfolioReveal` adds scroll-in motion modelled on React Bits (Decrypted Text,
    Pixel Transition, Count Up) without new dependencies. Headings keep an aria-label
    with their real text; anything on screen at load, keyboard navigation, pause and
    reduced motion are left untouched.
  - The MotionSites web-builder skill (commit a57e6d2) was reviewed by hand and installed
    in the owner's user skills, not this repository: its examples and media may not be
    redistributed. SkillSpector was not available on this machine for an automated scan.
- Second follow-up (December 6, 2026): `/projects/evening-peak-air-quality-alerts` gives the
  AJCAI 2026 paper a method and results page from the camera-ready v2 text, with the owner's
  repository link (404 until it is made public). Its record (`eveningPeakCase`) is kept out of
  the homepage's four project summaries. The night-trail duck now jogs on a continuous loop;
  the scene adds a tent, campfire smoke, a blinking owl, a shooting star, flowers and a laptop
  on a stump. `PortfolioReveal` now covers every page's headings, figures and cards; cards
  step up a few pixels with their text visible.
- Hero remake (December 6, 2026), using the MotionSites "Laptop Portfolio" reference
  (motionsites.ai/?prompt=laptop-portfolio) for structure only, no MotionSites media: a giant
  pixel "GIA HUNG" wordmark sits behind the desk and fades at its feet; a lanyard researcher
  card (`HeroBadge`, facts from `portfolioData`, links to `/research`) swings toward the pointer
  on a damped spring; scrolling pushes the desk toward the CRT. Pause and reduced motion hold
  everything still. Second pass: the desk sinks so its legs and the duck's trail stand in the
  letters, and the stage fits the first screen at 1440x900 and 1024x768; the drawing's corner
  brackets, crosshair and ruler are gone (empty back/front groups stay because the shared
  runtime moves the duck with the middle layer); the card is larger with 11px rows; the
  sticker is cut; phones show the card as a flat row above the wordmark. Hero profile links
  are 44px tall on touch screens.
- Hero desktop (December 7, 2026), chosen by the owner from three Codex image concepts
  (explain lens, retro OS, playable trail; mockups in ignored `output/hero-concepts/`) after a
  review of Bruno Simon, Peter Oravec, Brittany Chiang and retro-OS portfolio templates. The
  forest desk becomes a desktop: `HeroDesktop` renders `papers.exe` (published papers from
  `publicationRecords` plus the under-review count), `cv.txt` and `duck.exe` (opens the
  playground) as windows that drag on desktop widths (clamped above the taskbar), raise on
  click and minimise to a taskbar; START opens the hei.sh palette, desktop icons link to
  research, projects and the CV PDF, and a local clock sits at the right. Closing a window
  from the keyboard moves focus to its taskbar button. 901–1180px starts with `duck.exe`
  minimised; phones stack papers and cv.txt as fixed cards with no window controls. The
  giant wordmark and swinging researcher card it replaces are removed.
- The whole hero now matches the chosen concept: a full-bleed pixel jungle wallpaper
  (`hero-forest-wallpaper.webp` 2880×1800 and `-mobile.webp` 1170×2340, generated by Codex
  with ImageGen from concept B, no desk/text/UI in the image) fills the hero. The wallpaper and
  the existing transparent desk drawing share one 16:10 cover frame computed from the hero
  size (container query units, fixed padding), so the desk always stands in the painted
  clearing. A left-to-right fade keeps the copy readable; phones use the portrait wallpaper.
- Blend fix and full screen: the desk is now painted into the desktop wallpaper (same frame
  math), so the two images can no longer drift or scale differently; the live drawing hides
  its desk image on desktop and keeps the running duck, trail and CRT button. The hero runs
  100svh under a transparent header (windows start below it). Ambient life: fireflies that
  scatter from the pointer, twinkling stars, an occasional shooting star and a CRT flicker,
  all stopped by pause and reduced motion. 901–1180px opens only `papers.exe`.
- Review pass with Codex (scores 6/10 on mobile and polish): the wallpaper is now truly
  bottom-anchored, so the trail duck stays on the ground under the painted desk (it had been
  120px off on 16:9 screens). `cv.txt` says "open to research internships and AI/ML engineering
  roles" instead of repeating the name, and sits 24px clear of `papers.exe`. The `duck.exe` duck
  rests until hovered, so only one duck moves. Short (≤800px) and narrow desktops open only
  `papers.exe`; phones drop `cv.txt`. Name is 24px; title bars and taskbar get bevels; the top fade
  sits on the hero so the menu stays legible over the painted moon.
- The night trail now closes every page: `PortfolioChrome` renders `NightTrail` in the shared
  footer, so research, writing, articles, case studies and the 404 page end in the same scene.
- The previous vector workspace is at `/?scene=workspace-classic`. The courtyard
  and sculpture comparisons remain at `/?scene=botanical`, `/?scene=sculpture` and
  `/?sculpture=leaves`.

The new workspace artwork was made with OpenAI ImageGen from a description of the
portfolio's tropical workspace. The transparent 1402 × 1122 original was exported
as `public/images/personal/forest-terminal-workspace.webp`. The CRT displays
decorative foliage. The duck sprite is reused from the original portfolio and its
provenance is in [the duck artwork record](duck-cursor-and-blog-cover.md).

Run locally in WSL Ubuntu with Node 22 and the existing npm lockfile. Use
`npm run dev` to preview or `npm run build` followed by `npm start` to check the
production build. Run `npm run lint`, `npm run typecheck` and
`npm run audit:code -- --check` before publishing.
