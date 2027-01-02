import Image from "next/image";
import Link from "next/link";
import Icon from "../../components/portfolio/Icon";
import { appliedProjects } from "../../../lib/applied-work";
import { featuredDemos, featuredTools, playableTools, type OpenTool } from "../../../lib/open-tools";

function ToolCard({ tool }: { tool: OpenTool }) {
  return <article className="portfolio-build">
    <a href={tool.source} target="_blank" rel="noreferrer" className="portfolio-build-visual" aria-label={`${tool.name} on GitHub`}>
      <Image src={tool.image!} alt={tool.imageAlt!} fill sizes="(max-width: 760px) 90vw, 46vw" />
    </a>
    <div className="portfolio-build-copy"><h4><a href={tool.source} target="_blank" rel="noreferrer">{tool.name}</a></h4><p>{tool.description}</p><p className="portfolio-tool-result">{tool.result}</p><p className="portfolio-tool-limit">{tool.limitation}</p><ul className="portfolio-build-tools" aria-label={`${tool.name} stack`}>{tool.stack.map(item => <li key={item}>{item}</li>)}</ul><div className="portfolio-work-actions">{tool.play && <a href={tool.play} target="_blank" rel="noreferrer" aria-label={`Play ${tool.name} in the browser`}>Play in the browser <Icon name="external" size={18} /></a>}<a href={tool.source} target="_blank" rel="noreferrer">Code & results <Icon name="external" size={18} /></a>{tool.model && <a href={tool.model} target="_blank" rel="noreferrer" aria-label={`${tool.name} model on Hugging Face`}>Model <Icon name="external" size={18} /></a>}</div></div>
  </article>;
}

export default function GardenExperience() {
  const cloud = appliedProjects[0];
  const builds = appliedProjects.slice(1);

  return <section id="garden-experience" className="portfolio-applied" aria-labelledby="portfolio-applied-title">
    <div className="portfolio-applied-heading"><h2 id="portfolio-applied-title">AI, in practice.</h2><p>Voice-model evaluation.<br />Cloud workflows & team projects.</p></div>

    <article className="portfolio-outlier-work" aria-labelledby="portfolio-outlier-title">
      <div className="portfolio-outlier-identity">
        <h3 id="portfolio-outlier-title">Outlier.</h3>
        <p className="portfolio-outlier-role">AI Evaluation Contributor</p>
        <p className="portfolio-outlier-meta">Scale AI platform <span>Aug–Oct 2026</span></p>
        <dl className="portfolio-outlier-languages"><div><dt>Vietnamese</dt><dd>Live conversations</dd></div><div><dt>English</dt><dd>Written rationales</dd></div></dl>
      </div>
      <div className="portfolio-outlier-contribution">
        <h4>Conversational AI evaluation</h4>
        <p>I compared two voice models in live Vietnamese conversations and wrote rationales in English to explain my ratings and preferences.</p>
        <ul aria-label="Evaluation criteria"><li>Naturalness & engagement</li><li>Audio quality</li><li>Helpfulness & conversational dynamics</li></ul>
      </div>
    </article>

    <article className="portfolio-cloud-work">
      <figure className="portfolio-cloud-figure">
        <Link href={cloud.href} className="portfolio-cloud-image" aria-label="Explore NutriTrack AI workflows">
          <Image src={cloud.cover || cloud.image} alt="NutriTrack workshop architecture linking AppSync, Lambda, Bedrock and DynamoDB" fill sizes="(max-width: 900px) 90vw, 46vw" />
          <span>Explore the architecture <Icon name="external" size={18} /></span>
        </Link>
        <figcaption>NutriTrack <span>Architecture from the internship workshop</span></figcaption>
      </figure>
      <div className="portfolio-cloud-copy">
        <p className="portfolio-work-context">First Cloud AI Journey · Jan–May 2026</p>
        <h3>NutriTrack.<br />Recipes & coaching.</h3>
        <p className="portfolio-work-role">FCAJ Cloud Intern · Team NeuraX</p>
        <p>I developed recipe-generation and coaching workflows for NutriTrack: user context goes in, structured responses come back to the app.</p>
        <ol className="portfolio-cloud-flow" aria-label="NutriTrack AI workflow"><li>DynamoDB<span>User context</span></li><li>Bedrock + Lambda<span>Generate & structure</span></li><li>AppSync<span>Back to the app</span></li></ol>
        <div className="portfolio-work-actions"><Link href={cloud.href}>My work & implementation <Icon name="external" /></Link><a href={cloud.source} target="_blank" rel="noreferrer">Internship report <Icon name="external" size={18} /></a></div>
        <p className="portfolio-training-note">OJT at AWS Vietnam · Certified training period, January–May 2026.</p>
      </div>
    </article>

    <div className="portfolio-builds-heading"><h3>Open-source tools.</h3><p>Small tools I made and tested. Each one lists its limits.</p></div>
    <div className="portfolio-builds portfolio-tools">
      {featuredTools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
    </div>

    <div className="portfolio-builds-heading"><h3>Two you can play.</h3><p>Both networks run in your own browser.</p></div>
    <div className="portfolio-builds portfolio-tools">
      {playableTools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
    </div>

    <div className="portfolio-builds-heading"><h3>An agent you can inspect.</h3><p>My own follow-on to NutriTrack. It shares no code or data with the team project.</p></div>
    <div className="portfolio-builds portfolio-tools">
      {featuredDemos.map(tool => <ToolCard key={tool.id} tool={tool} />)}
    </div>

    <div className="portfolio-builds-heading"><h3>Built with a team.</h3><p>Crop rotations, acoustic monitoring and stellar light curves.</p></div>
    <div className="portfolio-builds">
      {builds.map(project => <article key={project.id} className={`portfolio-build portfolio-build-${project.id}`}>
        <Link href={project.href} className="portfolio-build-visual" aria-label={`Explore ${project.name}`}>
          <Image src={project.cover || project.image} alt={project.visualCaption!} fill sizes="(max-width: 760px) 90vw, 46vw" />
          <span>{project.visualLabel || (project.id === "biolisten" ? "Hackathon demo interface" : "Synthetic light-curve illustration")}<Icon name="external" size={18} /></span>
        </Link>
        <div className="portfolio-build-copy"><p className="portfolio-build-status">{project.status}</p><h4><Link href={project.href}>{project.name}</Link></h4><p className="portfolio-work-role">{project.role}</p><p>{project.description}</p><ul className="portfolio-build-tools" aria-label={`${project.name} tools`}>{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul><div className="portfolio-work-actions"><Link href={project.href}>Inside {project.name} <Icon name="external" /></Link><a href={project.source} target="_blank" rel="noreferrer">Code <Icon name="external" size={18} /></a>{project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">Live demo <Icon name="external" size={18} /></a> : null}</div></div>
      </article>)}
    </div>
    <div className="portfolio-more-competitions"><h3>Also on the starting line.</h3><dl><div><dt>FPT Hackathon 2025</dt><dd>Algorithmic programming competition · Participant</dd></div><div><dt>AI Hackathon · FPT University</dt><dd>TeamFinder · A website for finding course teammates</dd></div></dl></div>
  </section>;
}
