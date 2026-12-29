import Icon from "../../components/portfolio/Icon";
import Image from "next/image";
import Link from "next/link";
import { manuscriptsInSubmission, projectRecords, publicationRecords } from "../research/portfolioData";

type Paper = (typeof publicationRecords)[number];

function Authors({ paper, className }: { paper: Paper; className: string }) {
  return <p className={className}>{paper.authors.split(", ").map((author, i) => <span key={author}>{i ? ", " : ""}{author === "Gia-Hung Nguyen Le" || author === "Le Nguyen Gia Hung" ? <strong>{author}</strong> : author}</span>)}</p>;
}

function PublicationRow({ paper }: { paper: Paper }) {
  return <li>
    <div className="garden-manuscript-status">
      <span className={paper.status === "Published" ? "garden-published-status" : undefined}>{paper.status}</span>
      <p>{paper.venue}</p>
    </div>
    <div>
      <h4>{paper.title}</h4>
      <Authors paper={paper} className="portfolio-manuscript-authors" />
      <p className="portfolio-manuscript-note">{paper.note}</p>
      {paper.href && <a className="portfolio-manuscript-source" href={paper.href} target="_blank" rel="noreferrer">DOI: {paper.href.replace("https://doi.org/", "")} <Icon name="external" size={16} /></a>}
      {paper.source && <a className="portfolio-manuscript-source" href={paper.source} target="_blank" rel="noreferrer">Benchmark code <Icon name="external" size={16} /></a>}
      {paper.caseStudy && <Link className="portfolio-manuscript-source" href={paper.caseStudy}>Case study <Icon name="right" size={16} /></Link>}
    </div>
    <p className="garden-manuscript-role">{paper.role}</p>
  </li>;
}

/* Every published paper shares one layout, driven by the same record fields. */
function PublishedPaper({ paper }: { paper: Paper }) {
  const titleId = `garden-paper-title-${paper.id}`;
  const demo = projectRecords.find(project => project.href === paper.caseStudy)?.interactive;
  return <article className="garden-published-paper" id={paper.id === "smokenet" ? "garden-published-paper" : `garden-paper-${paper.id}`} aria-labelledby={titleId}>
    <div className="garden-paper-content">
      <p className="garden-paper-venue"><span className="garden-published-status">Published</span>{paper.venue}</p>
      <h3 id={titleId}>{paper.title}</h3>
      <p className="garden-paper-role">{paper.role}</p>
      <Authors paper={paper} className="garden-paper-authors" />
      <p className="garden-paper-evaluation">{paper.headline ? <><strong>{paper.headline}</strong> {paper.summary}</> : paper.note}</p>
      <div className="garden-paper-actions">
        <a href={paper.href} target="_blank" rel="noreferrer">Read published paper <Icon name="external" /></a>
        {paper.caseStudy && <Link href={paper.caseStudy}>Methods & results <Icon name="right" /></Link>}
        {demo && <Link href={`${paper.caseStudy}#demo`}>{demo} <Icon name="play" /></Link>}
        {paper.source && <a href={paper.source} target="_blank" rel="noreferrer">{paper.sourceLabel ?? "Research code"} <Icon name="external" /></a>}
      </div>
      {paper.contribution && <p className="garden-paper-contribution">{paper.contribution}</p>}
      {paper.methods && <p className="garden-paper-methods">{paper.methods}</p>}
    </div>
    {paper.figure && <figure className="garden-paper-figure">
      <a href={paper.figure.src} target="_blank" rel="noreferrer" aria-label={`Open the ${paper.figure.name} figure at full size`}>
        <Image src={paper.figure.src} alt={paper.figure.alt} width={paper.figure.width} height={paper.figure.height} sizes="(max-width: 900px) 90vw, 46vw" />
        <span>{paper.figure.label} <Icon name="external" /></span>
      </a>
      <figcaption><strong>{paper.figure.name}</strong><span>{paper.figure.caption}</span></figcaption>
    </figure>}
  </article>;
}

export default function GardenPublications() {
  const published = publicationRecords.filter(paper => paper.status === "Published");

  return (
    <section className="garden-research" id="garden-publications" aria-labelledby="garden-research-title">
      <div className="garden-research-heading">
        <h2 id="garden-research-title">Research &<br />publications.</h2>
        <div><p>Forecasting, model explanations<br />and reliability on held-out data.</p><a href="https://scholar.google.com/citations?user=iGODAQYAAAAJ&hl=en" target="_blank" rel="noreferrer">Google Scholar <Icon name="external" /></a></div>
      </div>
      <div className="garden-published-list">
        <div className="garden-manuscripts-heading"><h3>Published</h3><p>{published.length} papers</p></div>
        {published.map(paper => <PublishedPaper key={paper.id} paper={paper} />)}
      </div>
      <div className="garden-manuscripts">
        <div className="garden-manuscripts-heading"><h3>Manuscripts in submission</h3><p>{manuscriptsInSubmission.length} manuscripts</p></div>
        <ol>{manuscriptsInSubmission.map(paper => <PublicationRow key={paper.id} paper={paper} />)}</ol>
      </div>
    </section>
  );
}
