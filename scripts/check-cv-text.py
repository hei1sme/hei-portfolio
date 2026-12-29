"""Check PDF text with two independent readers; this is not an ATS certification."""
import argparse
import json
from pathlib import Path
import re
import sys
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
LOCAL_TOOLS = ROOT / ".codex/tooling/pdf-python"
if LOCAL_TOOLS.is_dir():
    sys.path.insert(0, str(LOCAL_TOOLS))

try:
    from pypdf import PdfReader
    import pymupdf
except ImportError as error:
    raise SystemExit("Install pypdf and PyMuPDF in local review tooling first; see README.md.") from error

VARIANTS = {"HungLNG_Resume": 2, "HungLNG_Resume_AI_ML": 1}
KEYWORDS = [
    "Le Nguyen Gia Hung", "heiontheway@gmail.com", "+84 394 262 651",
    "github.com/hei1sme", "linkedin.com/in/le-nguyen-gia-hung",
    "PyTorch", "TensorFlow/Keras", "Scikit-learn", "OpenCV",
    "Education", "2023 – Present", "Jun 2025 – Present", "Spring, Summer and Fall 2025", "0.7470", "0.9545", "8.62",
    "AJCAI 2026 proceedings", "On-the-job training, AWS Vietnam",
    "Bedrock", "Lambda", "DynamoDB", "AppSync", "BioListen", "CosmicOptic",
    "AgroTwin", "NASA POWER", "Team Lead", "6th in Round 1", "Outlier", "AI Evaluation Contributor", "Vietnamese conversations", "rationales in English",
]
RESEARCH_KEYWORDS = [
    "WavLM + Compact Conformer", "BERT/RoBERTa", "33.09%", "15.28%",
    "Under review", "ACIIDS 2027", "AJCAI 2026",
    "10.1007/978-981-95-4969-6_34", "10.1007/978-981-92-8964-6_70",
    "Distribution-Free Coverage", "Scene-Level Audit", "Sparse Environmental Telemetry", "Holm correction",
]
INDUSTRY_KEYWORDS = ["three first-author manuscripts in submission", "Open to research internships and AI/ML engineering roles"]
# Superseded facts that must not return.
SUPERSEDED = ["Jan 2025", "semesters 3, 4, 5 and 6"]


def normalize(text):
    # Keep internal spaces: joining 'PyT orch' would conceal the original bug.
    return re.sub(r"\s+", " ", unicodedata.normalize("NFKC", text)).strip()


def check(path, expected_pages, keywords=None):
    expected_keywords = KEYWORDS if keywords is None else keywords
    reader = PdfReader(path)
    assert not reader.is_encrypted, f"{path.name}: encrypted PDF"
    assert len(reader.pages) == expected_pages, f"{path.name}: unexpected page count"
    for page in reader.pages:
        assert abs(float(page.mediabox.width) - 595.276) < 0.02, "Expected A4 width"
        assert abs(float(page.mediabox.height) - 841.89) < 0.02, "Expected A4 height"
    texts = {
        "pypdf_plain": normalize(" ".join(p.extract_text() for p in reader.pages)),
        "pypdf_layout": normalize(" ".join(p.extract_text(extraction_mode="layout") for p in reader.pages)),
    }
    with pymupdf.open(path) as document:
        texts["pymupdf"] = normalize(" ".join(page.get_text("text") for page in document))
        assert not any(page.get_images() for page in document), "Unexpected raster image"
    for mode, text in texts.items():
        missing = [word for word in expected_keywords if word not in text]
        assert not missing, f"{path.name} / {mode}: missing or split words: {missing}"
        stale = [word for word in SUPERSEDED if word in text]
        assert not stale, f"{path.name} / {mode}: superseded text: {stale}"
        assert "\ufffd" not in text, f"{path.name} / {mode}: invalid Unicode"
        assert re.search(r"1\s*/\s*" + str(expected_pages) + r"\b", text), "Missing page counter"
    uris = {
        str(annotation.get_object().get("/A", {}).get("/URI", ""))
        for page in reader.pages for annotation in page.get("/Annots", [])
    }
    assert "https://doi.org/10.1007/978-981-95-4969-6_34" in uris, "Paper DOI link missing"
    assert "https://doi.org/10.1007/978-981-92-8964-6_70" in uris, "AJCAI 2026 DOI link missing"
    assert "https://github.com/NeuraX-Lab/AgroTwin" in uris, "AgroTwin source link missing"
    assert "https://agrotwin-fieldshift.vercel.app/" in uris, "AgroTwin demo link missing"
    return {"file": path.name, "pages": expected_pages, "readers": list(texts),
            "keyword_checks": len(expected_keywords), "status": "passed"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--directory", type=Path, default=ROOT / "output/pdf")
    args = parser.parse_args()
    results = []
    for stem, pages in VARIANTS.items():
        for suffix in ["", "_Print"]:
            required = KEYWORDS + (RESEARCH_KEYWORDS if stem == "HungLNG_Resume" else INDUSTRY_KEYWORDS)
            results.append(check(args.directory / f"{stem}{suffix}.pdf", pages, required))
    print(json.dumps({"scope": "local PDF extraction, not employer ATS matching", "results": results}, indent=2))


if __name__ == "__main__":
    main()
