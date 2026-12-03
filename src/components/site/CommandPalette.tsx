"use client";

import { ArrowUpRight, Copy, CornerDownLeft, Download, Hash, Search } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { certification, profile, projects, sections } from "@/content/profile";
import { GitHubIcon, GoogleIcon, HackerRankIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { copyText } from "@/lib/clipboard";
import { cn } from "@/lib/cn";
import { goToSection } from "@/lib/scroll";

type Group = "Navigate" | "Projects" | "Actions" | "Links";

interface Command {
  id: string;
  group: Group;
  label: string;
  hint?: string;
  icon: ReactNode;
  run: () => void | Promise<void>;
}

const GROUP_ORDER: readonly Group[] = ["Navigate", "Projects", "Actions", "Links"];

function openExternal(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

/**
 * Keyboard-first navigation on the native <dialog> element: focus trap, Esc and an
 * inert background come from the platform. ARIA follows the combobox + listbox pattern.
 */
export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pointerDownOnBackdrop = useRef(false);
  const baseId = useId();
  const listId = `${baseId}-list`;
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [closeSoon, setCloseSoon] = useState(false);

  // Auto-close after a successful copy. Owned by an effect so the timer is always
  // cancelled if the palette closes/reopens first.
  useEffect(() => {
    if (!closeSoon) return;
    const t = setTimeout(onClose, 700);
    return () => clearTimeout(t);
  }, [closeSoon, onClose]);

  const commands = useMemo<Command[]>(
    () => [
      ...sections.map((s) => ({
        id: `nav-${s.id}`,
        group: "Navigate" as const,
        label: `Go to ${s.label}`,
        icon: <Hash size={15} />,
        run: () => goToSection(s.id),
      })),
      ...projects.map((p) => ({
        id: `project-${p.slug}`,
        group: "Projects" as const,
        label: p.name,
        hint: p.stack.slice(0, 3).join(" · "),
        icon: <ArrowUpRight size={15} />,
        run: () => {
          window.dispatchEvent(new CustomEvent("portfolio:select-project", { detail: p.slug }));
          // Let the grid clear any active filter before scrolling to the card.
          requestAnimationFrame(() => goToSection("projects", document.getElementById(`project-${p.slug}-title`)));
        },
      })),
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: profile.email,
        icon: <Copy size={15} />,
        run: async () => {
          const ok = await copyText(profile.email);
          setStatus(ok ? "Email copied to clipboard" : `Couldn't copy — email is ${profile.email}`);
          if (ok) setCloseSoon(true);
        },
      },
      ...(profile.resumeUrl
        ? [
            {
              id: "resume",
              group: "Actions" as const,
              label: "Download Resume",
              hint: "PDF",
              icon: <Download size={15} />,
              run: () => {
                const a = document.createElement("a");
                a.href = profile.resumeUrl!;
                a.download = "Bharat-Resume.pdf";
                a.click();
              },
            },
          ]
        : []),
      {
        id: "github",
        group: "Links",
        label: "Open GitHub",
        icon: <GitHubIcon size={15} />,
        run: () => openExternal(profile.links.github),
      },
      {
        id: "linkedin",
        group: "Links",
        label: "Open LinkedIn",
        icon: <LinkedInIcon size={15} />,
        run: () => openExternal(profile.links.linkedin),
      },
      {
        id: "hackerrank",
        group: "Links",
        label: "Open HackerRank",
        icon: <HackerRankIcon size={15} />,
        run: () => openExternal(profile.links.hackerrank),
      },
      {
        id: "certification",
        group: "Links",
        label: "View Google Cloud certification",
        hint: certification.name,
        icon: <GoogleIcon size={15} />,
        run: () => openExternal(certification.url),
      },
    ],
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.hint ?? ""} ${c.group}`.toLowerCase().includes(q));
  }, [commands, query]);

  const grouped = useMemo(
    () =>
      GROUP_ORDER.map((g) => ({ group: g, items: filtered.filter((c) => c.group === g) })).filter(
        (g) => g.items.length,
      ),
    [filtered],
  );

  // Active option tracked by id (not index) so the active descendant changes when results change.
  const active = filtered.find((c) => c.id === activeId) ?? filtered[0];
  const optionId = (cmd: Command) => `${baseId}-opt-${cmd.id}`;

  // Sync React state → native dialog.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    setCloseSoon(false);
    if (open && !dialog.open) {
      setQuery("");
      setActiveId(null);
      setStatus("");
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (active) document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- optionId is a pure function of baseId
  }, [active]);

  const execute = (cmd: Command | undefined) => {
    if (!cmd) return;
    if (cmd.id === "copy-email") {
      // Stays open to show feedback; it closes itself on success.
      void cmd.run();
      return;
    }
    // Close first: <dialog> restores focus to the opener on close, which would
    // otherwise scroll the page back and cancel the navigation we're about to start.
    onClose();
    requestAnimationFrame(() => void cmd.run());
  };

  const move = (delta: 1 | -1) => {
    if (!filtered.length) return;
    const index = active ? filtered.indexOf(active) : -1;
    setActiveId(filtered[(index + delta + filtered.length) % filtered.length].id);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // keyCode 229: Safari fires Enter-to-commit an IME composition with isComposing=false.
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      move(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      move(-1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(active);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette"
      onClose={onClose}
      // Close on a genuine backdrop click only — not when a text-selection drag ends outside.
      onPointerDown={(e) => {
        pointerDownOnBackdrop.current = e.target === dialogRef.current;
      }}
      onClick={(e) => {
        if (pointerDownOnBackdrop.current && e.target === dialogRef.current) onClose();
      }}
      className="fixed inset-0 m-auto mt-[12vh] w-[min(640px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-line-2 bg-panel p-0 text-fg shadow-[0_30px_120px_-20px_rgb(0_0_0/0.9)] backdrop:bg-ink/80"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search size={16} className="text-fg-3" aria-hidden />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveId(null);
          }}
          onKeyDown={onKeyDown}
          placeholder="Type a command or search…"
          aria-label="Search commands"
          role="combobox"
          aria-expanded={filtered.length > 0}
          aria-controls={listId}
          aria-activedescendant={active ? optionId(active) : undefined}
          aria-autocomplete="list"
          autoComplete="off"
          spellCheck={false}
          className="h-14 flex-1 bg-transparent font-mono text-sm outline-none placeholder:text-fg-3"
        />
        <kbd className="rounded border border-line-2 px-1.5 py-0.5 font-mono text-[10px] text-fg-2">ESC</kbd>
      </div>

      <div id={listId} role="listbox" aria-label="Commands" className="max-h-[50vh] overflow-y-auto p-2">
        {grouped.map(({ group, items }) => {
          const headerId = `${baseId}-group-${group}`;
          return (
            <div key={group} role="group" aria-labelledby={headerId}>
              <div id={headerId} className="px-3 pt-3 pb-1 font-mono text-[11px] tracking-[0.2em] text-fg-3 uppercase">
                {group}
              </div>
              {items.map((cmd) => {
                const selected = cmd === active;
                return (
                  <div
                    key={cmd.id}
                    id={optionId(cmd)}
                    role="option"
                    aria-selected={selected}
                    onMouseMove={() => setActiveId(cmd.id)}
                    onClick={() => execute(cmd)}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                      selected ? "bg-signal/10 text-fg" : "text-fg-2",
                    )}
                  >
                    <span aria-hidden className={cn("shrink-0", selected ? "text-signal" : "text-fg-3")}>
                      {cmd.icon}
                    </span>
                    <span className="flex-1 truncate">{cmd.label}</span>
                    {cmd.hint && (
                      <span className="hidden truncate font-mono text-xs text-fg-3 sm:block">{cmd.hint}</span>
                    )}
                    {selected && <CornerDownLeft size={14} className="text-signal" aria-hidden />}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="px-3 pt-4 pb-8 text-center font-mono text-sm text-fg-3">No results for “{query}”</p>
      )}

      <p role="status" className="sr-only">
        {status || (query ? `${filtered.length} result${filtered.length === 1 ? "" : "s"}` : "")}
      </p>

      <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[11px] text-fg-3">
        <span aria-hidden>↑↓ navigate · ↵ select</span>
        <span className={cn(status && "text-signal")}>{status || `${profile.handle}@portfolio`}</span>
      </div>
    </dialog>
  );
}
