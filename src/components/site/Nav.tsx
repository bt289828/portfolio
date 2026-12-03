"use client";

import { Command, Pause, Play } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { sections, type SectionId } from "@/content/profile";
import { cn } from "@/lib/cn";
import { usePalette } from "./Providers";

const MOTION_KEY = "portfolio:motion";

/**
 * One rAF-throttled scroll reader drives both the header background and the
 * active section (the last section whose top has crossed 40% of the viewport).
 * Deterministic even on big jumps (anchor links, ⌘K) where IntersectionObserver
 * can skip intermediate sections.
 */
function useScrollState() {
  const [state, setState] = useState<{ active: SectionId; scrolled: boolean }>({ active: "top", scrolled: false });

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      const line = window.innerHeight * 0.4;
      let active: SectionId = "top";
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) active = s.id;
      }
      const scrolled = window.scrollY > 12;
      setState((prev) => (prev.active === active && prev.scrolled === scrolled ? prev : { active, scrolled }));
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return state;
}

/* ── Platform-aware shortcut label (⌘K on Apple, Ctrl K elsewhere) ── */
const noopSubscribe = () => () => {};
const isApple = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/* ── Motion pause (WCAG 2.2.2), persisted per visitor and mirrored on <html data-motion> ── */
function subscribeMotion(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
  return () => observer.disconnect();
}
const getMotionPaused = () => document.documentElement.dataset.motion === "paused";

function setMotionPaused(paused: boolean) {
  if (paused) document.documentElement.dataset.motion = "paused";
  else delete document.documentElement.dataset.motion;
  try {
    localStorage.setItem(MOTION_KEY, paused ? "paused" : "running");
  } catch {
    // Storage can be unavailable (private mode) — the toggle still works for this visit.
  }
}

export function Nav() {
  const { active, scrolled } = useScrollState();
  const { open } = usePalette();
  const apple = useSyncExternalStore(noopSubscribe, isApple, () => true);
  const motionPaused = useSyncExternalStore(subscribeMotion, getMotionPaused, () => false);

  // Restore the visitor's saved preference (DOM-only; the store above picks it up).
  useEffect(() => {
    try {
      if (localStorage.getItem(MOTION_KEY) === "paused") document.documentElement.dataset.motion = "paused";
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled ? "border-b border-line bg-ink/85 backdrop-blur-md" : "border-b border-transparent",
      )}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 md:px-8">
        <a href="#top" className="group flex items-center gap-2 font-mono text-sm" aria-label="Bharat — back to top">
          <span className="grid size-7 place-items-center rounded-md border border-line-2 bg-panel text-signal transition-colors group-hover:border-signal/60">
            ~/
          </span>
          <span className="text-fg">bharat</span>
        </a>

        <ul className="hidden items-center gap-1 rounded-full border border-line bg-panel p-1 md:flex">
          {sections
            .filter((s) => s.nav)
            .map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? "location" : undefined}
                  className={cn(
                    "relative block rounded-full px-4 py-1.5 font-mono text-xs transition-colors",
                    active === s.id ? "bg-fg text-ink" : "text-fg-2 hover:text-fg",
                  )}
                >
                  {s.label}
                </a>
              </li>
            ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMotionPaused(!motionPaused)}
            aria-pressed={motionPaused}
            aria-label="Pause animations"
            title={motionPaused ? "Resume animations" : "Pause animations"}
            className="grid size-9 place-items-center rounded-full border border-line-2 bg-panel text-fg-2 transition-colors hover:border-signal/50 hover:text-fg"
          >
            {motionPaused ? <Play size={13} aria-hidden /> : <Pause size={13} aria-hidden />}
          </button>
          <button
            type="button"
            onClick={open}
            className="flex h-9 items-center gap-2 rounded-full border border-line-2 bg-panel px-3 font-mono text-xs text-fg-2 transition-colors hover:border-signal/50 hover:text-fg"
            aria-label="Open command palette"
            aria-keyshortcuts="Meta+K Control+K"
          >
            <Command size={13} aria-hidden />
            <span className="sm:hidden">Menu</span>
            <span className="max-sm:hidden">Command</span>
            <kbd className="rounded bg-line px-1.5 py-0.5 text-[10px] text-fg-2 max-sm:hidden">
              {apple ? "⌘K" : "Ctrl K"}
            </kbd>
          </button>
        </div>
      </nav>
    </header>
  );
}
