import type { Metadata } from "next";
import Link from "next/link";
import Icon from "../components/portfolio/Icon";
import { academicLinks, manuscriptsInSubmission, publicationRecords } from "../concepts/research/portfolioData";
import ResearchPublications from "./ResearchPublications";

export const metadata: Metadata = {
  title: "Research",
  description: "Publications, manuscripts in submission, research interests and citations by Le Nguyen Gia Hung: explainable AI, forecasting and reliability on held-out data.",
  alternates: { canonical: "/research" },
};

const published = publicationRecords.filter(paper => paper.status === "Published").length;
const firstAuthor = publicationRecords.filter(paper => paper.role.startsWith("First")).length;

// Each theme points only at work already listed on this page or in the portfolio.
const interests = [
  { title: "Explainable AI", text: "Explaining individual forecasts with attribution and counterfactuals: SHAP, Integrated Gradients and DiCE.", evidence: [["SmokeNet paper", "#paper-smokenet"], ["Anomaly attribution (manuscript)", "#paper-anomaly"]] },
  { title: "Forecasting for health & environment", text: "Air-quality and bloom forecasts that turn into warnings people can act on, evaluated chronologically.", evidence: [["SmokeNet", "#paper-smokenet"], ["Evening peak alerts", "#paper-evening"], ["Bloom audit (submitted)", "#paper-bloom"]] },
  { title: "Reliability on held-out data", text: "Calibration and conformal coverage when the test devices, sites or conditions were never seen in training.", evidence: [["Held-out IoT devices (under review)", "#paper-device-coverage"], ["3D reconstruction (submitted)", "#paper-scenecrc"], ["Conformal anomaly detection (manuscript)", "#paper-anomaly"]] },
];

// Dated facts only; dates come from Crossref records and the portfolio's experience entries.
const log = [
  ["2026-12", "SceneCRC-3D, on certifying 3D reconstructions, submitted to a journal. First & corresponding author."],
  ["2026-12", "“Warning Before the Evening Peak” published online in AI 2026 (AJCAI 2026), Springer. Second author."],
  ["2026-08", "AI Evaluation Contributor on Outlier, Aug–Oct 2026: Vietnamese voice-model comparisons with English rationales."],
  ["2026-07", "BioListen VN with Team NeuraX.ai placed 6th in Round 1 of VAIC."],
  ["2026-01", "Certified OJT with First Cloud AI Journey, Jan–May 2026: NutriTrack AI workflows with Team NeuraX."],
  ["2025-11", "SmokeNet published in AI 2025 (AJCAI 2025), Springer. First & corresponding author."],
  ["2025-01", "Founded SpeedyLabX, a student-led AI research collective at FPT University, Vietnam."],
];

export default function ResearchPage() {
  return <div className="portfolio-research">
    <header className="portfolio-writing-heading portfolio-research-heading">
      <h1>Research.</h1>
      <div>
        <p>I study how far model explanations and forecasts can be trusted, from explainable AI to reliability on data a model has never seen.</p>
        <ul className="portfolio-research-stats" aria-label="Publication summary">
          <li><strong>{published}</strong> published</li>
          <li><strong>{manuscriptsInSubmission.length}</strong> in submission</li>
          <li><strong>{firstAuthor}</strong> as first author</li>
        </ul>
      </div>
    </header>

    <nav className="portfolio-research-profiles" aria-label="Research profiles">
      {academicLinks.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noreferrer">{label} <Icon name="external" size={16} /></a>)}
      <a href="https://github.com/hei1sme/" target="_blank" rel="noreferrer">GitHub <Icon name="external" size={16} /></a>
      <a href="https://github.com/SpeedyLabX" target="_blank" rel="noreferrer">SpeedyLabX <Icon name="external" size={16} /></a>
      <a href="/HungLNG_Resume.pdf" target="_blank" rel="noreferrer" className="portfolio-research-cv">Research CV <Icon name="external" size={16} /></a>
    </nav>

    <section className="portfolio-research-interests" aria-labelledby="research-interests-title">
      <h2 id="research-interests-title"><span aria-hidden="true">01</span>What I work on</h2>
      <ol>{interests.map(interest => <li key={interest.title}><h3>{interest.title}</h3><p>{interest.text}</p><ul>{interest.evidence.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul></li>)}</ol>
    </section>

    <ResearchPublications />

    <section className="portfolio-research-log" aria-labelledby="research-log-title">
      <h2 id="research-log-title"><span aria-hidden="true">03</span>Lab log</h2>
      <ol>{log.map(([date, text]) => <li key={date + text}><time dateTime={date}>{date}</time><p>{text}</p></li>)}</ol>
      <p className="portfolio-research-more"><Link href="/#garden-work">Projects behind the papers <Icon name="right" size={16} /></Link></p>
    </section>
  </div>;
}
