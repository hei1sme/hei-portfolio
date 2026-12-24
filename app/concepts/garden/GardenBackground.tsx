import Icon from "../../components/portfolio/Icon";
import Image from "next/image";
import { certificationRecords, manuscriptsInSubmission } from "../research/portfolioData";
import { education } from "../../../lib/profile";
import GardenToolkit from "./GardenToolkit";

// Server-rendered background: depth stays available without shipping another
// client-side data/UI bundle or turning the opening into a long biography.
export default function GardenBackground() {
  return (
    <div className="garden-background">
      <section id="garden-journey" className="garden-journey" aria-labelledby="garden-journey-title">
        <div className="garden-journey-heading"><h2 id="garden-journey-title">Research,<br />so far.</h2><p>SpeedyLabX, the first paper<br />and the work that followed.</p></div>
        <div className="garden-journey-spread">
          <figure className="garden-lab-art">
            <div className="garden-lab-image">
              <Image
                src="/images/experience/1_SpeedyLabX/slx-horizontal-signal-dark.svg"
                alt="SpeedyLabX AI Research Collective"
                width={724}
                height={150}
              />
            </div>
            <figcaption>
              <p>Student-led AI research at FPT University, Vietnam, since 2025.</p>
              <a href="https://github.com/orgs/SpeedyLabX/repositories" target="_blank" rel="noreferrer">
                Public research repositories <Icon name="external" />
              </a>
            </figcaption>
          </figure>
          <ol className="garden-milestones">
            <li><span>January 2025</span><h3>Starting SpeedyLabX.</h3><p>I founded the group at FPT University. Our public projects cover air-quality forecasting, speech emotion recognition, evaluation on unseen IoT devices, and multi-objective reinforcement learning.</p></li>
            <li><span>November 2025 · AJCAI 2025</span><h3>The first paper.</h3><p>SmokeNet became the foundation for the environmental forecasting research that followed.</p><a href="#garden-published-paper">Publication & contribution <Icon name="external" /></a></li>
            <li><span>January–May 2026 · Certified OJT</span><h3>AI workflows at FCAJ.</h3><p>Took research into application workflows with Team NeuraX during certified OJT.</p><a href="#garden-experience">Experience & implementation <Icon name="external" /></a></li>
            <li><span>July 2026 · VAIC</span><h3>Listening to the forest.</h3><p>Built BioListen VN with Team NeuraX.ai; placed 6th in Round 1.</p></li>
            <li><span>December 2026 · AJCAI 2026</span><h3>Warning before the evening peak.</h3><p>I’m second author on the published study of air-quality alerts in New Zealand and Australia.</p><a href="#garden-paper-evening">Publication & contribution <Icon name="external" /></a></li>
            <li><span>Current research · In submission</span><h3>Questions of trust.</h3><p>{manuscriptsInSubmission.length} manuscripts in submission cover bloom forecasting, calibration on held-out IoT devices and trust in 3D reconstruction. I also co-authored work on multimodal anomaly detection.</p><a href="#garden-publications">Titles, authors & status <Icon name="external" /></a></li>
          </ol>
        </div>
      </section>
      <section className="garden-background-details" id="garden-background" aria-label="Education and technical background">
        <section className="garden-education" id="garden-education" aria-labelledby="garden-education-title">
          <h2 id="garden-education-title">Education</h2>
          <div className="garden-background-content">
            <div>
              <h3>{education.school}</h3>
              <p>{education.degree}<br />{education.location}<br />{education.period}</p>
              <div className="garden-cv-links" aria-label="CV and resume downloads">
                <a className="garden-degree-cv" href="/HungLNG_Resume.pdf" target="_blank" rel="noreferrer">Research CV · 2 pages <Icon name="external" /></a>
                <a className="garden-degree-cv" href="/HungLNG_Resume_AI_ML.pdf" target="_blank" rel="noreferrer">AI/ML résumé · 1 page <Icon name="external" /></a>
              </div>
              <details className="garden-print-downloads">
                <summary>Print editions · A4 <Icon name="down" size={16} /></summary>
                <div className="garden-print-links">
                  <a className="garden-degree-cv" href="/HungLNG_Resume_Print.pdf" target="_blank" rel="noreferrer">Research CV · print <Icon name="external" size={18} /></a>
                  <a className="garden-degree-cv" href="/HungLNG_Resume_AI_ML_Print.pdf" target="_blank" rel="noreferrer">AI/ML résumé · print <Icon name="external" size={18} /></a>
                </div>
              </details>
            </div>
            <div>
              <p className="garden-education-result"><strong>{education.gpa}</strong> GPA<br />{education.honours}</p>
              <details className="garden-certification-detail"><summary>{certificationRecords.length} specializations & certifications <span aria-hidden="true">+</span></summary><ul className="garden-certifications">{certificationRecords.map(([title, provider]) => <li key={title}><span>{title}</span><span>{provider}</span></li>)}</ul></details>
            </div>
          </div>
        </section>
      </section>
      <GardenToolkit />
    </div>
  );
}
