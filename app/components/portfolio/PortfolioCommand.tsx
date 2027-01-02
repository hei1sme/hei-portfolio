"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { academicLinks, archivedProjectRecords, projectRecords } from "../../concepts/research/portfolioData";
import { openTools } from "../../../lib/open-tools";
import { usePortfolioMotion } from "./PortfolioMotion";
import { parseShell, shellCommands } from "./shell";

type Command = { group: string; label: string; hint?: string; keywords?: string; home?: boolean; run: () => void | string | Promise<string | void>; shell?: string };

const email = "heiontheway@gmail.com";
const openEvent = "portfolio:command";

/** A small header button that opens the palette; the palette also listens for Ctrl/⌘ K and "/". */
export function CommandTrigger() {
  const [mac, setMac] = useState(false);
  useEffect(() => { setMac(/Mac|iPhone|iPad/.test(navigator.platform)); }, []);
  return <button type="button" className="portfolio-command-trigger" onClick={() => window.dispatchEvent(new Event(openEvent))} aria-label="Open command palette" aria-keyshortcuts={mac ? "Meta+K" : "Control+K"}><kbd>{mac ? "⌘" : "Ctrl"}</kbd><kbd>K</kbd></button>;
}

export default function PortfolioCommand() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const { paused, setPaused, reduced } = usePortfolioMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [message, setMessage] = useState("");
  const [screen, setScreen] = useState<{ input: string; output: ReactNode } | null>(null);
  const listId = useId();
  const home = pathname === "/";

  const playDuck = useCallback(() => {
    if (home) window.dispatchEvent(new Event("portfolio:playground")); else router.push("/?play=duck");
  }, [home, router]);

  const commands = useMemo<Command[]>(() => {
    const section = (label: string, id: string, keywords = "") => ({
      group: "Go to", label, keywords, run: () => {
        if (!home) return router.push(`/#${id}`);
        const target = document.getElementById(id);
        if (target instanceof HTMLDetailsElement) target.open = true;
        target?.scrollIntoView({ behavior: reduced || paused ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", `#${id}`);
      },
    });
    const external = (group: string, label: string, href: string, keywords = "") => ({ group, label, hint: "↗", keywords, run: () => { window.open(href, "_blank", "noopener,noreferrer"); } });
    const list: Command[] = [
      section("Publications & manuscripts", "garden-publications", "papers research ajcai"),
      section("Selected projects", "garden-work", projectRecords.map(project => project.name).join(" ")),
      section("Experience & team builds", "garden-experience", "outlier nutritrack fcaj agrotwin biolisten cosmicoptic open source tools"),
      section("About me", "garden-person", "runner duck photography"),
      section("Research journey", "garden-journey", "speedylabx timeline"),
      section("Education & certifications", "garden-education", "fpt gpa degree"),
      section("Toolkit", "garden-toolkit", "python pytorch tools stack"),
      section("Writing", "garden-writing", "blog articles"),
      section("Contact", "garden-contact", "email hire"),
      { group: "Open", label: "Research page", hint: "/research", keywords: "publications bibtex citations interests news", run: () => router.push("/research") },
      { group: "Open", label: "All writing", hint: "/blog", keywords: "blog articles", run: () => router.push("/blog") },
      external("Open", "Research CV (2 pages)", "/HungLNG_Resume.pdf", "resume pdf download"),
      external("Open", "AI/ML résumé (1 page)", "/HungLNG_Resume_AI_ML.pdf", "resume cv pdf engineering"),
      // Generated from the project data, so new work is always searchable.
      ...[...projectRecords, ...archivedProjectRecords].map(project => ({ group: "Case studies", label: project.name, hint: project.category, keywords: `${project.id} ${project.question} ${project.stack.join(" ")}`, run: () => router.push(project.href) })),
      ...projectRecords.filter(project => project.interactive).map(project => ({ group: "Try a demo", label: project.interactive!, hint: project.name, keywords: `demo interactive play ${project.id}`, run: () => router.push(`${project.href}#demo`) })),
      ...openTools.flatMap(tool => tool.play ? [external("Try a demo", `Play ${tool.name}`, tool.play, `demo game browser ${tool.description}`)] : []),
      ...openTools.map(tool => external(tool.demo ? "Independent demos" : "Open-source tools", tool.name, tool.source, `${tool.description} ${tool.stack.join(" ")}`)),
      external("Profiles", "GitHub", "https://github.com/hei1sme/", "code repositories"),
      external("Profiles", "SpeedyLabX on GitHub", "https://github.com/SpeedyLabX", "lab code"),
      external("Profiles", "LinkedIn", "https://linkedin.com/in/le-nguyen-gia-hung/"),
      ...academicLinks.map(([label, href]) => external("Profiles", label, href, "scholar citations orcid scopus")),
      { group: "Actions", label: "Copy email address", hint: email, keywords: "contact mail", run: async () => { try { await navigator.clipboard.writeText(email); return "Email copied. Talk soon."; } catch { return `Email: ${email}`; } } },
      ...(reduced ? [] : [{ group: "Actions", label: paused ? "Resume motion" : "Pause motion", keywords: "animation reduce", run: () => { setPaused(value => !value); } }]),
      { group: "Actions", label: "Replay the boot screen", keywords: "intro welcome bios", home: true, run: () => { window.dispatchEvent(new Event("portfolio:replay-welcome")); } },
      { group: "Actions", label: "Run with the duck", keywords: "play game trail playground fun", run: playDuck },
      ...shellCommands.filter(command => ["help", "whoami", "papers"].includes(command.name)).map(command => ({ group: "Terminal", label: command.name, hint: command.about, shell: command.name, run: () => {} })),
    ];
    return list.filter(command => !command.home || (home && !(command.label.startsWith("Replay") && (reduced || paused))));
  }, [home, paused, playDuck, reduced, router, setPaused]);

  const term = query.trim().toLowerCase();
  const typed = parseShell(query);
  const matches = term ? commands.filter(command => `${command.group} ${command.label} ${command.keywords || ""}`.toLowerCase().includes(term)) : commands;
  // A typed terminal command goes first, so Enter runs it; the ordinary matches stay below.
  const results: Command[] = typed ? [{ group: "Terminal", label: term, hint: typed.command.about, shell: term, run: () => {} }, ...matches.filter(command => !command.shell)] : matches;
  // Easter eggs answer only when nothing real matches.
  const egg = results.length ? "" : /^(duck|quack)/.test(term) ? "Quack. The duck is out for a run; try “run duck”." : term.startsWith("sudo") ? `Permission granted. The fastest route is email: ${email}` : term === "hello" || term === "hi" ? "Hi! Try “whoami”, “papers” or “help”." : "";

  useEffect(() => {
    const show = () => { setQuery(""); setActive(0); setMessage(""); setScreen(null); setOpen(true); };
    const key = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLElement && (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName));
      if ((event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey)) {
        if (document.documentElement.dataset.portfolioIntro) return;
        event.preventDefault(); show();
      }
    };
    window.addEventListener(openEvent, show);
    document.addEventListener("keydown", key);
    return () => { window.removeEventListener(openEvent, show); document.removeEventListener("keydown", key); };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) { dialog.showModal(); inputRef.current?.focus(); }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const run = async (command: Command | undefined) => {
    if (!command) return;
    if (command.shell) {
      const { command: shell, argument } = parseShell(command.shell)!;
      const output = shell.run(argument, {
        go: href => { if (/\.pdf$/.test(href)) window.open(href, "_blank", "noopener,noreferrer"); else router.push(href); },
        playDuck, clear: () => setScreen(null), close: () => setOpen(false),
      });
      if (output) setScreen({ input: command.shell, output });
      setQuery(""); setActive(0); setMessage("");
      inputRef.current?.focus();
      return;
    }
    const result = await command.run();
    if (typeof result === "string") { setMessage(result); return; }
    setOpen(false);
  };

  const onKeyDown = (event: ReactKeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (results.length) setActive(index => (index + (event.key === "ArrowDown" ? 1 : -1) + results.length) % results.length);
    } else if (event.key === "Enter") { event.preventDefault(); void run(results[active]); }
  };

  useEffect(() => { document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" }); }, [active, listId]);

  let lastGroup = "";
  return <dialog ref={dialogRef} className="portfolio-command" aria-label="Command palette" onClose={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) setOpen(false); }}>
    <div className="portfolio-command-window">
      <div className="portfolio-command-bar" aria-hidden="true"><span>hei.sh</span><span>Esc to close</span></div>
      <label className="portfolio-command-prompt"><span aria-hidden="true">&gt;</span><span className="sr-only">Search commands</span>
        <input ref={inputRef} value={query} onChange={event => { setQuery(event.target.value); setActive(0); setMessage(""); }} onKeyDown={onKeyDown} role="combobox" aria-expanded="true" aria-controls={listId} aria-activedescendant={results.length ? `${listId}-${active}` : undefined} aria-autocomplete="list" placeholder="Search, or type help" autoComplete="off" spellCheck={false} />
      </label>
      <div className="portfolio-shell-screen" role="log" aria-label="Terminal output" tabIndex={screen ? 0 : undefined} hidden={!screen}>{screen ? <><p className="portfolio-shell-input"><span aria-hidden="true">&gt; </span>{screen.input}</p>{screen.output}</> : null}</div>
      <ul id={listId} role="listbox" aria-label="Commands" className="portfolio-command-list">
        {results.map((command, index) => {
          const heading = command.group !== lastGroup ? command.group : "";
          lastGroup = command.group;
          return <li key={`${command.group}-${command.label}`} role="presentation">
            {heading ? <p className="portfolio-command-group" aria-hidden="true">{heading}</p> : null}
            <div id={`${listId}-${index}`} role="option" aria-selected={index === active} className="portfolio-command-item" onMouseMove={() => setActive(index)} onClick={() => void run(command)}><span>{command.label}</span>{command.hint ? <small>{command.hint}</small> : null}</div>
          </li>;
        })}
        {!results.length ? <li role="presentation" className="portfolio-command-empty">{egg || `No command matches “${query}”.`}</li> : null}
      </ul>
      <p className="portfolio-command-status" role="status" aria-live="polite">{message}</p>
      <div className="portfolio-command-help" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></div>
    </div>
  </dialog>;
}
