"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { projectFilters, projects, type Project, type ProjectTag } from "@/content/profile";
import { cn } from "@/lib/cn";
import { Architecture } from "./Architecture";

type Filter = ProjectTag | "all";

const byFilter = (filter: Filter) => (filter === "all" ? projects : projects.filter((p) => p.tags.includes(filter)));

/** Filterable grid of project cards. The current (in-production) project is featured full-width. */
export function ProjectGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = byFilter(filter);

  // The command palette deep-links to a card; make sure it isn't filtered out.
  useEffect(() => {
    const onSelect = () => setFilter("all");
    window.addEventListener("portfolio:select-project", onSelect);
    return () => window.removeEventListener("portfolio:select-project", onSelect);
  }, []);

  return (
    <div>
      <div role="group" aria-label="Filter projects by technology" className="mb-8 flex flex-wrap gap-2">
        {projectFilters.map((f) => {
          const pressed = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => setFilter(f.id)}
              className={cn(
                "rounded-full border px-4 py-1.5 font-mono text-xs transition-colors",
                pressed
                  ? "border-signal bg-signal text-ink"
                  : "border-line-2 text-fg-2 hover:border-fg-3 hover:text-fg",
              )}
            >
              {f.label}
              <span className={cn("ml-2", pressed ? "text-ink/70" : "text-fg-3")}>
                {byFilter(f.id).length}
                <span className="sr-only"> projects</span>
              </span>
            </button>
          );
        })}
      </div>

      <p role="status" className="sr-only">
        {visible.length} project{visible.length === 1 ? "" : "s"} shown
      </p>

      <ul role="list" className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2">
        {visible.map((p) => (
          <li key={p.slug} className={cn(p.end === null && "lg:col-span-2")}>
            <ProjectCard project={p} index={projects.indexOf(p) + 1} featured={p.end === null} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ project, index, featured }: { project: Project; index: number; featured: boolean }) {
  return (
    <article
      id={`project-${project.slug}`}
      aria-labelledby={`project-${project.slug}-title`}
      className={cn(
        "flex h-full flex-col rounded-3xl border bg-panel/50 p-6 transition-colors md:p-8",
        featured ? "border-signal/30 hover:border-signal/50" : "border-line hover:border-line-2",
      )}
    >
      <header className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-fg-3">
        <span className="flex items-center gap-3">
          <span className="text-signal">{String(index).padStart(2, "0")}</span>
          <span>{project.period}</span>
        </span>
        {featured ? (
          <span className="flex items-center gap-2 rounded-full border border-signal/30 bg-signal/5 px-3 py-1 text-signal">
            <span className="animate-pulse-dot size-1.5 rounded-full bg-signal" aria-hidden />
            Currently building
          </span>
        ) : (
          <span className="rounded-full border border-line-2 px-3 py-1">{project.role}</span>
        )}
      </header>

      <div className={cn("mt-6", featured && "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10")}>
        <div>
          <h3
            id={`project-${project.slug}-title`}
            className="text-2xl font-semibold tracking-tight text-fg outline-none md:text-3xl"
          >
            {project.name}
          </h3>
          {featured && <p className="mt-1 font-mono text-xs text-fg-3">{project.role}</p>}
          <p className="mt-3 leading-relaxed text-fg-2">{project.summary}</p>
        </div>

        <div className={cn(featured ? "mt-6 lg:mt-0" : "mt-6")}>
          <h4 className="font-mono text-xs tracking-[0.2em] text-fg-3 uppercase">What I did</h4>
          <ul role="list" className="mt-3 space-y-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm leading-relaxed text-fg-2">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-signal" aria-hidden />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-auto pt-6">
        <ul role="list" className="flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.map((s) => (
            <li key={s} className="rounded-md bg-ink px-2.5 py-1 font-mono text-[11px] text-fg-2 ring-1 ring-line">
              {s}
            </li>
          ))}
        </ul>

        <details className="group/arch mt-5 border-t border-line pt-4">
          <summary className="flex cursor-pointer list-none items-center gap-2 font-mono text-xs text-fg-3 transition-colors hover:text-fg [&::-webkit-details-marker]:hidden">
            <ChevronDown size={14} className="transition-transform group-open/arch:rotate-180" aria-hidden />
            How it&apos;s built
          </summary>
          <Architecture project={project} />
        </details>
      </div>
    </article>
  );
}
