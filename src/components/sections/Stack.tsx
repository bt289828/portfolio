import { Cloud, Database, GitBranch, Layers, Server, Sparkles } from "lucide-react";
import type { ComponentType } from "react";
import {
  angularLineage,
  angularProjectCount,
  numberWord,
  projectCountFor,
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
  workflow: GitBranch,
};

/** Bento placement — frontend & backend get the big tiles. */
const span: Record<SkillGroupId, string> = {
  frontend: "md:col-span-2",
  backend: "",
  data: "",
  cloud: "md:col-span-2",
  integrations: "",
  workflow: "md:col-span-2 lg:col-span-1",
};

export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading
        index="01"
        file="stack.ts"
        title={
          <span id="stack-title">
            A full-stack toolkit, <Serif>battle-tested</Serif> in production.
          </span>
        }
      >
        Numbers beside a technology show how many of the projects below shipped with it — counted from the project data,
        not self-rated.
      </SectionHeading>

      <div className="grid gap-4 md:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = icons[group.id];
          return (
            <Reveal key={group.id} className={cn("group", span[group.id])}>
              <article className="h-full rounded-2xl border border-line bg-panel/50 p-6 transition-colors hover:border-line-2 md:p-7">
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
                        className="flex items-center gap-2 rounded-lg border border-line bg-ink/70 px-3 py-1.5 font-mono text-xs text-fg-2"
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
