import { academicLinks, archivedProjectRecords, certificationRecords, projectRecords, publicationRecords, skillGroups, type ResearchProject } from "../app/concepts/research/portfolioData";
import { appliedProjects } from "./applied-work";
import { openTools, type OpenTool } from "./open-tools";
import { siteUrl } from "./site";

// Facts that are not already a publication, project or skill record.
// Everything here is published at /profile.json: public information only.
export const education = {
  school: "FPT University",
  degree: "B.Eng. in Artificial Intelligence",
  location: "Ho Chi Minh City, Vietnam",
  period: "2023–Present",
  gpa: "8.62 / 10",
  honours: "Certificate of Merit · Spring, Summer & Fall 2025",
};

const experience = [
  { organization: "SpeedyLabX", role: "Founder & Student Lead", period: "Jun 2025–Present", summary: "Student-led AI research group at FPT University, Vietnam." },
  { organization: "Outlier (Scale AI platform)", role: "AI Evaluation Contributor", period: "Aug–Oct 2026", summary: "Compared two voice models in live Vietnamese conversations and wrote rationales in English." },
  { organization: "First Cloud AI Journey (FCAJ)", role: "FCAJ Cloud Intern · Team NeuraX", period: "Jan–May 2026", summary: "Certified on-the-job training: recipe-generation and coaching workflows for NutriTrack." },
];

const absolute = (href?: string) => (href ? new URL(href, siteUrl).href : null);

const publicProject = (project: ResearchProject) => ({
  id: project.id,
  name: project.name,
  category: project.category,
  status: project.status,
  myRole: project.role,
  summary: project.description,
  limitation: project.limitation,
  stack: project.stack,
  page: absolute(project.href),
  paper: absolute(project.paper),
  code: absolute(project.source),
  demo: absolute(project.demo),
});

const publicTool = (tool: OpenTool) => ({
  id: tool.id,
  name: tool.name,
  category: tool.demo ? "Independent demo" : "Open-source tool",
  status: tool.demo ? "Public repository" : `Public repository · ${tool.licence ?? "MIT licence"}`,
  myRole: "Author",
  summary: `${tool.description} ${tool.result}`,
  limitation: tool.limitation,
  stack: tool.stack,
  page: null,
  paper: null,
  code: tool.source,
  demo: tool.play ?? null,
  ...(tool.model && { model: tool.model }),
});

/** The public profile other sites, repositories and agents read. Fields are listed one by one, so new internal fields never leak. */
export function getPublicProfile() {
  return {
    about: "Public facts about Le Nguyen Gia Hung, generated from the records behind heiisme.me. Keep names, author order, roles and statuses exactly as written. null means not public: do not guess it.",
    builtAt: new Date().toISOString(),
    name: "Le Nguyen Gia Hung",
    publishedAs: "Gia-Hung Nguyen Le",
    nickname: "hei",
    headline: "AI undergraduate researcher at FPT University",
    location: "Ho Chi Minh City, Vietnam",
    interests: ["Explainable AI", "Computer vision", "Time-series forecasting", "Reliability on held-out data"],
    links: {
      website: siteUrl,
      email: "heiontheway@gmail.com",
      github: "https://github.com/hei1sme",
      researchGroup: "https://github.com/SpeedyLabX",
      linkedin: "https://linkedin.com/in/le-nguyen-gia-hung/",
      ...Object.fromEntries(academicLinks),
    },
    cv: {
      research: absolute("/HungLNG_Resume.pdf"),
      researchText: absolute("/HungLNG_Resume.md"),
      aiMl: absolute("/HungLNG_Resume_AI_ML.pdf"),
      aiMlText: absolute("/HungLNG_Resume_AI_ML.md"),
    },
    education: [education],
    experience,
    papers: publicationRecords.map(paper => ({
      id: paper.id,
      title: paper.title,
      status: paper.status,
      venue: paper.venue || null,
      year: paper.status === "Published" ? paper.year : null,
      authors: paper.authors.split(", "),
      myRole: paper.role,
      summary: paper.note,
      doi: paper.href || null,
      code: paper.source || null,
      page: absolute(paper.caseStudy),
    })),
    projects: [...[...projectRecords, ...archivedProjectRecords, ...appliedProjects].map(publicProject), ...openTools.map(publicTool)],
    skills: Object.fromEntries(skillGroups.map(group => [group.title, group.items])),
    certifications: certificationRecords.map(([title, provider]) => ({ title, provider })),
  };
}
