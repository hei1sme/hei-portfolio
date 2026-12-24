import type { ReactNode } from "react";
import { manuscriptsInSubmission, projectRecords, publicationRecords } from "../../concepts/research/portfolioData";

/** What the terminal can do besides printing; the command menu supplies these. */
export type ShellActions = { go: (href: string) => void; playDuck: () => void; clear: () => void; close: () => void };
type ShellCommand = { name: string; about: string; run: (argument: string, actions: ShellActions) => ReactNode };

const cvHref = "/HungLNG_Resume.pdf";
const files: Record<string, string> = { "cv.pdf": cvHref, "research": "/research", "writing": "/blog", ...Object.fromEntries(projectRecords.map(project => [project.id, project.href])) };
const published = publicationRecords.filter(paper => paper.status === "Published");

export const shellCommands: ShellCommand[] = [
  { name: "help", about: "list the commands", run: () => <dl>{shellCommands.map(command => <div key={command.name}><dt>{command.name}</dt><dd>{command.about}</dd></div>)}</dl> },
  { name: "whoami", about: "who runs this machine", run: () => <><p>Le Nguyen Gia Hung (hei)</p><p>AI undergraduate researcher at FPT University, founder of SpeedyLabX. Explainable AI, computer vision, time-series forecasting.</p><p>Also: runner, gym, camera, ducks.</p></> },
  { name: "papers", about: "publications and their status", run: () => <ul>{[...published, ...manuscriptsInSubmission].map(paper => <li key={paper.id}><b>[{paper.status}]</b> {paper.href ? <a href={paper.href} target="_blank" rel="noreferrer">{paper.title}</a> : paper.title}</li>)}</ul> },
  { name: "ls", about: "files you can open", run: () => <p className="portfolio-shell-files">{Object.keys(files).map(file => <span key={file}>{file}</span>)}</p> },
  { name: "open", about: "open a file, e.g. open cv.pdf", run: (argument, { go, close }) => {
    if (!argument) return <p>Open what? Try <b>open cv.pdf</b>, or <b>ls</b> for the list.</p>;
    const file = Object.keys(files).find(name => name === argument) ?? Object.keys(files).find(name => name.startsWith(argument));
    if (!file) return <p>No file called “{argument}”. Try <b>ls</b>.</p>;
    go(files[file]); close();
    return null;
  } },
  { name: "run", about: "run duck", run: (argument, { playDuck, close }) => {
    if (argument.replace(".exe", "") !== "duck") return <p>{argument ? `Cannot run “${argument}”. ` : ""}The only program here is <b>run duck</b>.</p>;
    close(); playDuck();
    return null;
  } },
  { name: "clear", about: "clear the screen", run: (_, { clear }) => { clear(); return null; } },
  { name: "exit", about: "close the terminal", run: (_, { close }) => { close(); return null; } },
];

/** Matches “open cv.pdf” to its command; ordinary searches return nothing and keep working as before. */
export function parseShell(input: string) {
  const [name = "", ...rest] = input.trim().toLowerCase().split(/\s+/);
  const command = shellCommands.find(item => item.name === name);
  return command ? { command, argument: rest.join(" ") } : null;
}
