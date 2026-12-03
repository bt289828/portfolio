"use client";

import { useEffect, useMemo, useState } from "react";
import { projectFilters, projects, type Project, type ProjectTag } from "@/content/profile";
import { cn } from "@/lib/cn";
import { scrollBehavior } from "@/lib/scroll";
import { Architecture } from "./Architecture";

type Filter = ProjectTag | "all";

const byFilter = (filter: Filter) => (filter === "all" ? projects : projects.filter((p) => p.tags.includes(filter)));

export function ProjectExplorer() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<string>(projects[0].slug);

  const visible = useMemo(() => byFilter(filter), [filter]);
  const current: Project = visible.find((p) => p.slug === selected) ?? visible[0] ?? projects[0];

  const applyFilter = (next: Filter) => {
    setFilter(next);
    // Keep the selection honest: if it's filtered out, move it to the first visible project.
    const nextVisible = byFilter(next);
    if (!nextVisible.some((p) => p.slug === selected) && nextVisible[0]) setSelected(nextVisible[0].slug);
  };

  // The command palette can deep-link into a project.
  useEffect(() => {
    const onSelect = (e: Event) => {
      const slug = (e as CustomEvent<string>).detail;
      if (projects.some((p) => p.slug === slug)) {
        setFilter("all");
        setSelected(slug);
      }
    };
    window.addEventListener("portfolio:select-project", onSelect);
    return () => window.removeEventListener("portfolio:select-project", onSelect);
  }, []);

  return (
    <div>
      <div role="group" aria-label="Filter projects by technology" className="mb-8 flex flex-wrap gap-2">
        {projectFilters.map((f) => {
          const count = byFilter(f.id).length;
          const pressed = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => applyFilter(f.id)}
              className={cn(
                "rounded-full border px-4 py-1.5 font-mono text-xs transition-colors",
                pressed
                  ? "border-signal bg-signal text-ink"
                  : "border-line-2 text-fg-2 hover:border-fg-3 hover:text-fg",
              )}
            >
              {f.label}
              <span className={cn("ml-2", pressed ? "text-ink/70" : "text-fg-3")}>
                {count}
                <span className="sr-only"> projects</span>
              </span>
            </button>
          );
        })}
      </div>

      <p role="status" className="sr-only">
        {visible.length} project{visible.length === 1 ? "" : "s"} shown. Showing {current.name}.
      </p>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <ul role="list" className="flex flex-col divide-y divide-line border-y border-line" aria-label="Projects">
          {visible.map((p) => {
            const index = String(projects.indexOf(p) + 1).padStart(2, "0");
            const isActive = p.slug === current.slug;
            return (
              <li key={p.slug}>
                <button
                  type="button"
                  aria-current={isActive ? "true" : undefined}
                  onClick={(e) => {
                    setSelected(p.slug);
                    // Mobile: the previously open detail above collapses, so keep the tapped row in view.
                    if (!window.matchMedia("(min-width: 1024px)").matches) {
                      const row = e.currentTarget;
                      requestAnimationFrame(() => row.scrollIntoView({ behavior: scrollBehavior(), block: "start" }));
                    }
                  }}
                  className={cn(
                    "group flex w-full items-baseline gap-5 py-5 text-left transition-colors",
                    isActive ? "text-fg" : "text-fg-3 hover:text-fg-2",
                  )}
                >
                  <span className={cn("font-mono text-xs", isActive && "text-signal")}>{index}</span>
                  <span className="flex-1">
                    <span className="block text-xl font-medium tracking-tight md:text-2xl">{p.name}</span>
                    <span className="mt-1 block font-mono text-xs text-fg-3">
                      {p.period} · {p.role}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "font-mono text-lg transition-transform",
                      isActive
                        ? "translate-x-0 text-signal"
                        : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                    )}
                  >
                    →
                  </span>
                </button>
                {/* Mobile: the detail opens inline under the tapped project. */}
                {isActive && (
                  <div className="pb-6 lg:hidden">
                    <ProjectDetail project={p} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Desktop: sticky side panel. */}
        <div className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
          <ProjectDetail project={current} />
        </div>
      </div>
    </div>
  );
}

function ProjectDetail({ project }: { project: Project }) {
  return (
    // Keyed so each selection remounts and replays the CSS entrance animation.
    <article
      key={project.slug}
      className="animate-[rise_0.45s_var(--ease-out-expo)_both] overflow-hidden rounded-2xl border border-line-2 bg-panel/60"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 font-mono text-[11px] text-fg-3">
        <span className="truncate">projects/{project.slug}/README.md</span>
        <span className="flex shrink-0 items-center gap-1.5">
          {project.end === null ? (
            <>
              <span className="animate-pulse-dot size-1.5 rounded-full bg-signal" aria-hidden /> in production
            </>
          ) : (
            "shipped"
          )}
        </span>
      </div>

      <div className="p-5 md:p-8">
        <h3 data-project-title className="text-2xl font-medium tracking-tight text-fg outline-none md:text-3xl">
          {project.name}
        </h3>
        <p className="mt-3 leading-relaxed text-fg-2">{project.summary}</p>

        <Architecture project={project} />

        <h4 className="mt-8 font-mono text-xs tracking-[0.2em] text-fg-3 uppercase">What I built</h4>
        <ul role="list" className="mt-3 grid gap-2 sm:grid-cols-2">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm leading-relaxed text-fg-2">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-signal" aria-hidden />
              {h}
            </li>
          ))}
        </ul>

        <ul role="list" className="mt-8 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.map((s) => (
            <li key={s} className="rounded-md bg-ink px-2.5 py-1 font-mono text-[11px] text-fg-2 ring-1 ring-line">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
