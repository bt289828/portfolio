"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { certification, experience, profile, projects, journey, skillGroups } from "@/content/profile";

type Line = { id: number; node: ReactNode };

const PROMPT = (
  <span className="select-none" aria-hidden>
    <span className="text-signal">guest</span>
    <span className="text-fg-3">@</span>
    <span className="text-cyan">portfolio</span>
    <span className="text-fg-3"> ~ $ </span>
  </span>
);

const Muted = ({ children }: { children: ReactNode }) => <span className="text-fg-3">{children}</span>;
const Accent = ({ children }: { children: ReactNode }) => <span className="text-signal">{children}</span>;

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-cyan underline decoration-cyan/30 underline-offset-4 hover:decoration-cyan"
    >
      {children}
    </a>
  );
}

const HELP: readonly [string, string][] = [
  ["whoami", "who is behind this terminal"],
  ["ls", "list projects"],
  ["cat <project>", "read a project's README"],
  ["stack", "print the tech stack"],
  ["journey", "my tech journey, newest first"],
  ["experience", "career log"],
  ["contact", "ways to reach me"],
  ["history", "previous commands"],
  ["clear", "clear the screen"],
];

/** Every command `run` accepts, aliases included — the single list Tab-completion draws from. */
const COMMANDS = [
  "help",
  "whoami",
  "ls",
  "cat",
  "open",
  "stack",
  "skills",
  "journey",
  "angular",
  "experience",
  "contact",
  "socials",
  "history",
  "clear",
  "date",
  "echo",
  "sudo",
  "exit",
  "rm",
] as const;

function run(input: string, history: readonly string[]): ReactNode | "clear" {
  const [cmd = "", ...args] = input.trim().split(/\s+/);
  const arg = args.join(" ");

  switch (cmd.toLowerCase()) {
    case "":
      return null;
    case "help":
      return (
        <div className="grid gap-x-6 sm:grid-cols-[max-content_1fr]">
          {HELP.map(([c, d]) => (
            <div key={c} className="contents">
              <Accent>{c}</Accent>
              <Muted>{d}</Muted>
            </div>
          ))}
        </div>
      );
    case "whoami":
      return (
        <div className="space-y-1">
          <p>
            <Accent>{profile.name}</Accent> — {profile.role}, {profile.location}
          </p>
          <p className="max-w-2xl text-fg-2">{profile.summary}</p>
        </div>
      );
    case "ls":
      return (
        <div className="grid gap-x-6 sm:grid-cols-[max-content_1fr]">
          {projects.map((p) => (
            <div key={p.slug} className="contents">
              <span className="text-cyan">{p.slug}/</span>
              <Muted>{p.name}</Muted>
            </div>
          ))}
          <p className="col-span-full mt-2 text-fg-3">
            tip: <Accent>cat {projects[0].slug}</Accent>
          </p>
        </div>
      );
    case "cat":
    case "open": {
      const slug = arg.replace(/\/$/, "").replace(/\/README\.md$/i, "");
      const p = projects.find((x) => x.slug === slug);
      if (!p) return <span className="text-rose">cat: {arg || "<missing>"}: No such project. Try `ls`.</span>;
      return (
        <div className="space-y-1">
          <p>
            <Accent># {p.name}</Accent> <Muted>({p.period})</Muted>
          </p>
          <p className="max-w-2xl text-fg-2">{p.summary}</p>
          {p.highlights.map((h) => (
            <p key={h}>
              <Muted>- </Muted>
              {h}
            </p>
          ))}
          <p className="text-cyan">{p.stack.join(" · ")}</p>
        </div>
      );
    }
    case "stack":
    case "skills":
      return (
        <div className="space-y-1">
          {skillGroups.map((g) => (
            <p key={g.id}>
              <Accent>{g.title.padEnd(18, " ")}</Accent>
              <span className="text-fg-2">{g.items.join(", ")}</span>
            </p>
          ))}
        </div>
      );
    case "journey":
    case "angular":
      return (
        <div className="space-y-1">
          {journey.map((m) => (
            <p key={m.when + m.title}>
              <Accent>{m.when.padEnd(12, " ")}</Accent>
              {m.title} <Muted>— {[...m.front, ...m.back].slice(0, 5).join(", ")}</Muted>
            </p>
          ))}
        </div>
      );
    case "experience":
      return (
        <div className="space-y-1">
          {experience.map((j) => (
            <div key={j.hash}>
              <p>
                <span className="text-[#ffcc4d]">{j.hash}</span> {j.role} @ {j.company} <Muted>({j.period})</Muted>
              </p>
              {j.points.map((pt) => (
                <p key={pt.text} className="text-fg-2">
                  <Accent>+ </Accent>
                  {pt.text}
                </p>
              ))}
            </div>
          ))}
          <p>
            <Muted>cert: </Muted>
            {certification.name} — {certification.issuer} ({certification.date})
          </p>
        </div>
      );
    case "contact":
    case "socials":
      return (
        <div className="grid gap-x-6 sm:grid-cols-[max-content_1fr]">
          <Muted>email</Muted>
          <ExtLink href={`mailto:${profile.email}`}>{profile.email}</ExtLink>
          <Muted>github</Muted>
          <ExtLink href={profile.links.github}>{profile.links.github.replace("https://", "")}</ExtLink>
          <Muted>linkedin</Muted>
          <ExtLink href={profile.links.linkedin}>{profile.links.linkedin.replace("https://www.", "")}</ExtLink>
          <Muted>hackerrank</Muted>
          <ExtLink href={profile.links.hackerrank}>{profile.links.hackerrank.replace("https://www.", "")}</ExtLink>
        </div>
      );
    case "history":
      return history.length ? (
        <div>
          {history.map((h, i) => (
            <p key={`${h}-${i}`}>
              <Muted>{String(i + 1).padStart(3, " ")} </Muted>
              {h}
            </p>
          ))}
        </div>
      ) : (
        <Muted>no history yet</Muted>
      );
    case "date":
      return new Date().toLocaleString("en-IN", { timeZone: profile.timezone, dateStyle: "full", timeStyle: "long" });
    case "echo":
      return arg;
    case "sudo":
      return /hire/i.test(arg) ? (
        <p>
          <Accent>[sudo] access granted.</Accent> Excellent decision. Opening a line →{" "}
          <ExtLink href={`mailto:${profile.email}?subject=Let's%20work%20together`}>{profile.email}</ExtLink>
        </p>
      ) : (
        <span className="text-rose">
          guest is not in the sudoers file. This incident will be reported. (try: sudo hire-bharat)
        </span>
      );
    case "clear":
      return "clear";
    case "exit":
      return <Muted>There is no escape. Try `contact` instead.</Muted>;
    case "rm":
      return <span className="text-rose">rm: permission denied — this portfolio is immutable.</span>;
    default:
      return (
        <span>
          <span className="text-rose">zsh: command not found: {cmd}</span> <Muted>— type `help`</Muted>
        </span>
      );
  }
}

function complete(value: string): string {
  const parts = value.split(" ");
  const cmd = parts[0].toLowerCase();
  if (parts.length === 1) {
    const matches = COMMANDS.filter((c) => c.startsWith(cmd));
    return matches.length === 1 ? `${matches[0]} ` : value;
  }
  if (cmd === "cat" || cmd === "open") {
    const partial = parts.slice(1).join(" ");
    const matches = projects.filter((p) => p.slug.startsWith(partial));
    return matches.length === 1 ? `${cmd} ${matches[0].slug}` : value;
  }
  return value;
}

export function Terminal() {
  const [lines, setLines] = useState<Line[]>(() => [
    {
      id: 0,
      node: (
        <Muted>
          Last login: on this page · Type <Accent>help</Accent> to see commands, <Accent>Tab</Accent> to autocomplete,{" "}
          <Accent>↑/↓</Accent> for history.
        </Muted>
      ),
    },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const nextId = useRef(1);
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const submit = (raw: string) => {
    const result = run(raw, history);
    if (result === "clear") {
      setLines([{ id: nextId.current++, node: <span className="sr-only">Screen cleared</span> }]);
    } else {
      // Allocate ids up-front so the state updater stays pure (StrictMode double-invokes it).
      const echo: Line = {
        id: nextId.current++,
        node: (
          <p>
            {PROMPT}
            <span className="sr-only">Command: </span>
            <span className="text-fg">{raw}</span>
          </p>
        ),
      };
      const output: Line[] = result === null ? [] : [{ id: nextId.current++, node: result }];
      setLines((prev) => [...prev, echo, ...output]);
    }
    if (raw.trim()) setHistory((h) => [...h, raw.trim()]);
    setCursor(null);
    setValue("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // keyCode 229: Safari fires Enter-to-commit an IME composition with isComposing=false.
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (e.key === "Enter") {
      e.preventDefault();
      submit(value);
    } else if (e.key === "Tab" && !e.shiftKey) {
      // Only capture Tab when there's something to complete — otherwise let focus move on.
      const completed = complete(value);
      if (completed === value) return;
      e.preventDefault();
      setValue(completed);
    } else if (e.key === "ArrowUp") {
      if (!history.length) return;
      e.preventDefault();
      const next = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next]);
    } else if (e.key === "ArrowDown") {
      if (cursor === null) return;
      e.preventDefault();
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setValue("");
      } else {
        setCursor(next);
        setValue(history[next]);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([{ id: nextId.current++, node: <span className="sr-only">Screen cleared</span> }]);
    }
  };

  const suggestions = ["help", "whoami", "ls", `cat ${projects[0].slug}`, "journey", "sudo hire-bharat"];

  return (
    <div className="overflow-hidden rounded-2xl border border-line-2 bg-ink-2 shadow-[0_40px_140px_-60px_rgb(94_225_255/0.25)]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-rose/80" aria-hidden />
        <span className="size-2.5 rounded-full bg-[#ffcc4d]/80" aria-hidden />
        <span className="size-2.5 rounded-full bg-signal/80" aria-hidden />
        <span className="ml-3 font-mono text-[11px] text-fg-3">guest@portfolio — interactive</span>
      </div>

      {/* Clicking anywhere in the output focuses the prompt, like a real terminal. */}
      <div
        ref={scrollRef}
        onClick={(e) => {
          // Don't steal focus from a text selection, a link, or a touch tap (which would pop the keyboard).
          if (!window.getSelection()?.isCollapsed) return;
          if ((e.target as HTMLElement).closest("a")) return;
          if (window.matchMedia("(pointer: coarse)").matches) return;
          inputRef.current?.focus({ preventScroll: true });
        }}
        className="h-[420px] overflow-y-auto p-5 font-mono text-[13px] leading-relaxed text-fg md:h-[460px]"
      >
        <div role="log" aria-live="polite" aria-label="Terminal output" className="space-y-3">
          {lines.map((l) => (
            <div key={l.id} className="break-words">
              {l.node}
            </div>
          ))}
        </div>

        <form
          className="-mx-1 mt-3 flex items-center rounded-md px-1 ring-signal/60 focus-within:ring-1"
          onSubmit={(e) => {
            e.preventDefault();
            submit(value);
          }}
        >
          <label htmlFor={inputId} className="shrink-0">
            {PROMPT}
            <span className="sr-only">Terminal command</span>
          </label>
          <input
            id={inputId}
            data-terminal
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            className="min-w-0 flex-1 bg-transparent text-fg caret-signal outline-none"
          />
        </form>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
        <span className="py-1 font-mono text-[11px] text-fg-3">try →</span>
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => submit(s)}
            className="rounded-md border border-line-2 px-2.5 py-1 font-mono text-[11px] text-fg-2 transition-colors hover:border-signal/50 hover:text-signal"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
