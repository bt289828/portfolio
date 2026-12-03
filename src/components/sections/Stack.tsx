import { ArrowUpRight, Cloud, Database, GitBranch, Layers, Network, Server, Sparkles } from "lucide-react";
import { GoogleIcon } from "@/components/ui/BrandIcons";
import type { ComponentType } from "react";
import {
  angularLineage,
  angularProjectCount,
  certification,
  domains,
  numberWord,
  projectCountFor,
  projects,
  skillGroups,
  type SkillGroupId,
} from "@/content/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Serif } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

const icons: Record<SkillGroupId, ComponentType<{ size?: number; className?: string; "aria-hidden"?: boolean }>> = {
  frontend: Layers,
  backend: Server,
  data: Database,
  cloud: Cloud,
  integrations: Sparkles,
  architecture: Network,
  workflow: GitBranch,
};

/** Bento placement — frontend & backend get the big tiles. */
const span: Record<SkillGroupId, string> = {
  frontend: "md:col-span-2",
  backend: "",
  data: "",
  cloud: "md:col-span-2",
  integrations: "",
  architecture: "md:col-span-2",
  workflow: "md:col-span-3",
};

export function Stack() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading
        index="02"
        file="skills.ts"
        title={
          <span id="skills-title">
            Skills &amp; tools I <Serif>use every day.</Serif>
          </span>
        }
      >
        The languages, frameworks, cloud services and patterns I use to ship real products. The ×N next to a technology
        is how many of my projects below were built with it.
      </SectionHeading>

      <div className="grid gap-4 md:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = icons[group.id];
          return (
            <Reveal key={group.id} className={cn("group", span[group.id])}>
              <article className="h-full card-lift rounded-2xl border border-line bg-panel/50 p-6 md:p-7">
                <header className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-medium text-fg">{group.title}</h3>
                    <p className="mt-1 text-sm text-fg-3">{group.caption}</p>
                  </div>
                  <span className="grid size-10 place-items-center rounded-xl border border-line-2 bg-ink text-fg-2 transition-colors group-hover:text-signal">
                    <Icon size={18} aria-hidden />
                  </span>
                </header>
                <ul role="list" className="flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const count = projectCountFor(item);
                    return (
                      <li
                        key={item}
                        className="flex reveal-pop items-center gap-2 rounded-lg border border-line bg-ink/70 px-3 py-1.5 font-mono text-xs text-fg-2 transition-colors hover:border-signal/40 hover:text-fg"
                      >
                        {item}
                        {count > 0 && (
                          <span
                            className="rounded bg-signal/10 px-1.5 text-[10px] text-signal"
                            title={`Used in ${count} project${count > 1 ? "s" : ""}`}
                          >
                            <span className="sr-only">used in </span>
                            <span aria-hidden>×</span>
                            {count}
                            <span className="sr-only"> project{count > 1 ? "s" : ""}</span>
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Certification />
      <Domains />
      <AngularLineage />
    </section>
  );
}

function AngularLineage() {
  const { versions, modern } = angularLineage;
  return (
    <Reveal className="mt-4">
      <article
        aria-labelledby="angular-title"
        className="relative overflow-hidden rounded-2xl border border-line bg-[linear-gradient(135deg,rgb(221_0_49/0.10),transparent_45%)] p-6 md:p-10"
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="font-mono text-xs tracking-[0.2em] text-[#ff4f6e] uppercase">Deep dive</p>
            <h3 id="angular-title" className="mt-3 text-3xl font-medium tracking-tight text-fg md:text-4xl">
              Angular, from <Serif>AngularJS</Serif> to today.
            </h3>
            <p className="mt-4 text-fg-2">
              {numberWord(angularProjectCount)} production Angular platforms shipped, hands-on with every major from v10
              to v18 — and keeping pace with today&apos;s signals-first, zoneless Angular.
            </p>
          </div>
          <p className="font-mono text-6xl font-medium tracking-tighter text-fg/10 md:text-8xl" aria-hidden>
            ng
          </p>
        </div>

        {/* Version rail */}
        <ol
          role="list"
          // Scrollable below lg — focusable so keyboard users can scroll it.
          tabIndex={0}
          className="relative mt-10 flex [scrollbar-width:thin] gap-2 overflow-x-auto mask-fade-x pb-4 lg:overflow-visible lg:[mask-image:none]"
          aria-label="Angular versions used"
        >
          {versions.map((v, i) => {
            const last = i === versions.length - 1;
            const shipped = "shipped" in v && v.shipped;
            return (
              <li key={v.id} className="w-40 shrink-0 lg:w-auto lg:min-w-0 lg:flex-1 lg:shrink">
                <div className="mb-3 flex items-center gap-2">
                  <span
                    className={cn(
                      "size-2.5 shrink-0 rounded-full border",
                      last
                        ? "animate-pulse-dot border-signal bg-signal"
                        : shipped
                          ? "border-[#ff4f6e] bg-[#ff4f6e]"
                          : "border-fg-3 bg-ink",
                    )}
                    aria-hidden
                  />
                  <span className="h-px flex-1 bg-line-2" aria-hidden />
                </div>
                <p className={cn("font-mono text-sm", last ? "text-signal" : "text-fg")}>{v.id}</p>
                <p className="mt-1 text-xs leading-snug text-fg-3">{v.note}</p>
              </li>
            );
          })}
        </ol>

        <ul role="list" className="mt-6 flex flex-wrap gap-2" aria-label="Modern Angular capabilities">
          {modern.map((m) => (
            <li key={m} className="rounded-full border border-line-2 bg-ink/60 px-3 py-1 font-mono text-xs text-fg-2">
              {m}
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}

function Certification() {
  return (
    <Reveal className="mt-4">
      <a
        href={certification.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex card-lift flex-col gap-6 rounded-2xl border border-line bg-[linear-gradient(120deg,rgb(66_133_244/0.10),transparent_40%,rgb(52_168_83/0.06))] p-6 sm:flex-row sm:items-center md:p-8"
      >
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-line-2 bg-fg/95 transition-transform duration-500 group-hover:rotate-[8deg]">
          <GoogleIcon size={34} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs tracking-[0.2em] text-fg-3 uppercase">Certification · {certification.date}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-fg">
            {certification.issuer} — {certification.name}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-2">{certification.summary}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line-2 px-4 py-2 font-mono text-xs text-fg-2 transition-colors group-hover:border-signal/50 group-hover:text-signal">
          Verify credential <ArrowUpRight size={14} aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </span>
      </a>
    </Reveal>
  );
}

function Domains() {
  return (
    <div className="mt-20">
      <Reveal>
        <h3 className="text-3xl font-medium tracking-tight text-fg md:text-4xl">
          Domains I&apos;ve <Serif>shipped in.</Serif>
        </h3>
        <p className="mt-3 max-w-2xl text-fg-2">
          Different industries, different problems — the same end-to-end ownership. Here&apos;s where my experience
          comes from and what I used.
        </p>
      </Reveal>
      <ul role="list" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {domains.map((d, i) => (
          <li key={d.id} className="reveal">
            <article className="flex h-full card-lift flex-col rounded-2xl border border-line bg-panel/40 p-6">
              <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
              <h4 className="mt-3 text-lg font-medium text-fg">{d.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-fg-3">{d.text}</p>
              <ul role="list" aria-label="Technologies" className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {d.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-md bg-ink px-2 py-0.5 font-mono text-[11px] text-fg-2 ring-1 ring-line"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-mono text-[11px] text-fg-3">
                {d.projects.map((slug, j) => {
                  const p = projects.find((x) => x.slug === slug);
                  if (!p) return null;
                  return (
                    <span key={slug}>
                      {j > 0 && " · "}
                      <a href={`#project-${slug}`} className="underline-offset-4 hover:text-signal hover:underline">
                        {p.name}
                      </a>
                    </span>
                  );
                })}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
