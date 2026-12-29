# CV sources

These are the current public sources, maintained from the owner's
Overleaf import. They contain the personal information already
present in the downloadable PDFs. Originals, unpublished papers and certificates
remain private in ignored `docs/` and `cv-inbox/`.

| Source | Digital export | Print export |
| --- | --- | --- |
| `resume_havard_ver.tex` | `HungLNG_Resume.pdf` (2 pages) | `HungLNG_Resume_Print.pdf` |
| `resume_ai_ml.tex` | `HungLNG_Resume_AI_ML.pdf` (1 page) | `HungLNG_Resume_AI_ML_Print.pdf` |

`cv-style.tex` supplies the shared A4, 11pt XCharter OpenType layout. Print adds
grayscale styling, a portfolio QR and the vector duck from
[`design/assets/cv-running-duck.tex`](../design/assets/cv-running-duck.tex).
The digital research CV remains the website's default download.

From the repository root, with Python 3.9+:

```sh
python scripts/build-cv.py
python -m pip install --target .codex/tooling/pdf-python pypdf PyMuPDF
python scripts/check-cv-text.py
```

On Windows the builder installs a checksum-verified Tectonic 0.17.0 if no compiler
is available. On other platforms, install Tectonic on PATH first. The first build
downloads TeX packages and the XCharter fonts, so it needs internet access.

Build output stays in ignored `output/cv-build/`; review PDFs are in `output/pdf/`.
Use `--variant research|industry|all` and `--edition digital|print|all` to choose
exports. Both default to `all`.

Inspect all six rendered pages, links and print QR before publishing changes.
The extraction check uses pypdf (plain/layout) and PyMuPDF to catch split words
and missing fields. It does not certify an employer's ATS. Preserve the font
settings that prevent the earlier PyTorch/TensorFlow split-word regression.

```sh
python scripts/build-cv.py --publish
python scripts/check-cv-text.py --directory public
```

`--publish` copies reviewed PDFs into `public/`; it does not push or deploy.
Keep `public/HungLNG_Resume.md`, `public/HungLNG_Resume_AI_ML.md` and portfolio facts
aligned when editing content. The October 2026 update adds Outlier contributor experience. The layout keeps
11pt body text with 18mm margins; the industry edition uses tighter section spacing.
Selected certifications stay on the website rather than extending the research CV.

See [CV design and print notes](../design/cv-digital-and-print.md) and
[pending owner inputs](../notes/portfolio-backlog.md). Role-specific applications
belong in ignored `docs/career/`, separate from these base documents.

November 2026 update: AgroTwin adds NASA Space Apps participation and the owner-confirmed NeuraX team-lead role. All four editions retain 11pt type, 18mm margins and the 2-page research / 1-page AI/ML limits. The AI/ML publication note is now in the header to avoid repeating it below the projects. See `../design/agrotwin-update.md`.

December 2026 update: *Warning Before the Evening Peak* is listed as a published
AJCAI 2026 proceedings paper, with second-author credit and a linked
[DOI](https://doi.org/10.1007/978-981-92-8964-6_70) in both CV variants.

29 December 2026 update: the owner confirmed Founder & Student Lead of SpeedyLabX
from June 2025. Contact details now sit directly under the name, projects use a
one-line heading (`\projectEntry`) and entries have visible gaps (`\entryGap`).
The AI/ML resume gains the device-held-out benchmark and *Warning Before the
Evening Peak*. Merit certificates are listed by term, following the three
documents the owner named (Spring, Summer and Fall 2025). Statements without
project evidence were narrowed. `check-cv-text.py` now also rejects the
superseded dates.
