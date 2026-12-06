"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { academicLinks } from "../../concepts/research/portfolioData";
import { usePortfolioMotion } from "./PortfolioMotion";

type Command = { group: string; label: string; hint?: string; keywords?: string; home?: boolean; run: () => void | string | Promise<string | void> };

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
  const listId = useId();
  const home = pathname === "/";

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
      section("Selected projects", "garden-work", "smokenet merr asr ppe"),
      section("Experience & team builds", "garden-experience", "outlier nutritrack fcaj agrotwin biolisten cosmicoptic"),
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
      external("Profiles", "GitHub", "https://github.com/hei1sme/", "code repositories"),
      external("Profiles", "SpeedyLabX on GitHub", "https://github.com/SpeedyLabX", "lab code"),
      external("Profiles", "LinkedIn", "https://linkedin.com/in/le-nguyen-gia-hung/"),
      ...academicLinks.map(([label, href]) => external("Profiles", label, href, "scholar citations orcid scopus")),
      { group: "Actions", label: "Copy email address", hint: email, keywords: "contact mail", run: async () => { try { await navigator.clipboard.writeText(email); return "Email copied. Talk soon."; } catch { return `Email: ${email}`; } } },
      ...(reduced ? [] : [{ group: "Actions", label: paused ? "Resume motion" : "Pause motion", keywords: "animation reduce", run: () => { setPaused(value => !value); } }]),
      { group: "Actions", label: "Replay the boot screen", keywords: "intro welcome bios", home: true, run: () => { window.dispatchEvent(new Event("portfolio:replay-welcome")); } },
      { group: "Actions", label: "Play with the duck", keywords: "game playground fun", home: true, run: () => { window.dispatchEvent(new Event("portfolio:playground")); } },
    ];
    return list.filter(command => !command.home || (home && !(command.label.startsWith("Replay") && (reduced || paused))));
  }, [home, paused, reduced, router, setPaused]);

  const term = query.trim().toLowerCase();
  const results = term ? commands.filter(command => `${command.group} ${command.label} ${command.keywords || ""}`.toLowerCase().includes(term)) : commands;
  // Easter eggs answer only when nothing real matches.
  const egg = results.length ? "" : /^(duck|quack)/.test(term) ? "Quack. The duck is out for a run; try “Play with the duck” on the homepage." : term.startsWith("sudo") ? `Permission granted. The fastest route is email: ${email}` : term === "hello" || term === "hi" ? "Hi! Try “research”, “cv” or “contact”." : "";

  useEffect(() => {
    const show = () => { setQuery(""); setActive(0); setMessage(""); setOpen(true); };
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
        <input ref={inputRef} value={query} onChange={event => { setQuery(event.target.value); setActive(0); setMessage(""); }} onKeyDown={onKeyDown} role="combobox" aria-expanded="true" aria-controls={listId} aria-activedescendant={results.length ? `${listId}-${active}` : undefined} aria-autocomplete="list" placeholder="Type a command: research, cv, duck…" autoComplete="off" spellCheck={false} />
      </label>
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
