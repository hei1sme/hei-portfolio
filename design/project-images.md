# Project images

Owner's rule (2026-12-31): SpeedyLabX research uses the SpeedyLabX kit, personal and team work uses the
hei kit. Images are drawn by `design/assets/project-images/art.mjs`:

```bash
node design/assets/project-images/build.mjs            # all
node design/assets/project-images/build.mjs noopgate-cover
```

The script reads fonts and the lab symbol from the brand skills on the owner's computer (`BRAND_SKILLS`,
`PLAYWRIGHT_CORE` and `CHROMIUM` override the paths). They are not stored in this repository.

| Image | Kit | Source |
|---|---|---|
| `smokenet-system`, `morl-training-paths`, `scenecrc-method`, `merr-gat-architecture` | SpeedyLabX | Redrawn from the earlier diagrams, which stay in `public/images/project/` as history |
| `evening-peak-cover` | SpeedyLabX frame | Fig. 2 of the paper, unaltered |
| `noopgate-cover` | hei | Counts for the five public loops in noopgate `docs/REPORT.md`; one dot is one kept change |
| `firstfork-`, `docdefer-`, `warnworth-`, `toneless-`, `nenbench-`, `placebit-`, `halfsure-`, `quackdream-`, `hetquan-`, `agent-lab-`, `agrotwin-`, `biolisten-cover` | hei frame | Real screenshots, cropped, not recoloured |
| `nutritrack-cover` | hei frame | The team's workshop diagram, unaltered |
| `cosmicoptic-cover` | hei | The earlier synthetic illustration, set in Manrope |

`cover` in the project records is the framed version for cards. Case pages of AgroTwin, BioListen,
NutriTrack and Evening Peak open the unframed original. The two projects without an image (Vietnamese ASR,
PPE) keep their code-drawn schematics.
