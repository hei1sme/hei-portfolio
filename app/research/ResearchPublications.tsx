"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "../components/portfolio/Icon";
import { manuscriptsInSubmission, publicationRecords } from "../concepts/research/portfolioData";

type Paper = (typeof publicationRecords)[number];
const filters = ["All", "Published", "In submission"] as const;
const byFilter = (name: (typeof filters)[number]): Paper[] =>
  name === "All" ? publicationRecords : name === "In submission" ? manuscriptsInSubmission : publicationRecords.filter(paper => paper.status === name);

function CopyBibtex({ paper }: { paper: Paper }) {
  const [state, setState] = useState("");
  if (!paper.bibtex) return null;
  const copy = async () => {
    try { await navigator.clipboard.writeText(paper.bibtex!); setState("BibTeX copied"); }
    catch { setState("Open “Show BibTeX” and copy it from there."); }
    setTimeout(() => setState(""), 3500);
  };
  return <><button type="button" className="portfolio-research-copy" onClick={copy}>{state === "BibTeX copied" ? "Copied" : "Copy BibTeX"}</button><span className="sr-only" role="status" aria-live="polite">{state}</span></>;
}

export default function ResearchPublications() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  // Published first, then newest; submitted work and manuscripts follow in the same order.
  const papers = [...byFilter(filter)]
    .sort((a, b) => Number(b.status === "Published") - Number(a.status === "Published") || b.year - a.year);

  return <section className="portfolio-research-papers" aria-labelledby="research-papers-title">
    <div className="portfolio-research-section-head">
      <h2 id="research-papers-title"><span aria-hidden="true">02</span>Papers</h2>
      <div className="portfolio-research-filters" role="group" aria-label="Filter papers by status">
        {filters.map(name => <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}<span>{byFilter(name).length}</span></button>)}
      </div>
    </div>
    <ol className="portfolio-research-list">
      {papers.map(paper => <li key={paper.id} id={`paper-${paper.id}`}>
        <div className="portfolio-research-meta">
          <span className={paper.status === "Published" ? "portfolio-research-published" : "portfolio-research-review"}>{paper.status}</span>
          <p>{paper.venue}</p>
          <p>{paper.status === "Published" ? paper.year : null}</p>
        </div>
        <div>
          <h3>{paper.title}</h3>
          <p className="portfolio-research-authors">{paper.authors.split(", ").map((author, i) => <span key={author}>{i ? ", " : ""}{author === "Gia-Hung Nguyen Le" || author === "Le Nguyen Gia Hung" ? <strong>{author}</strong> : author}</span>)}</p>
          <p className="portfolio-research-role">{paper.role}</p>
          <p className="portfolio-research-note">{paper.note}</p>
          <div className="portfolio-research-links">
            {paper.href ? <a href={paper.href} target="_blank" rel="noreferrer">DOI <Icon name="external" size={16} /></a> : null}
            {paper.caseStudy ? <Link href={paper.caseStudy}>Case study <Icon name="right" size={16} /></Link> : null}
            {paper.source ? <a href={paper.source} target="_blank" rel="noreferrer">{paper.sourceLabel ?? "Code"} <Icon name="external" size={16} /></a> : null}
            <CopyBibtex paper={paper} />
          </div>
          {paper.bibtex ? <details className="portfolio-research-bibtex"><summary>Show BibTeX</summary><pre><code>{paper.bibtex}</code></pre></details> : null}
        </div>
      </li>)}
    </ol>
  </section>;
}
