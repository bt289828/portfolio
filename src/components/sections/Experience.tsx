import { Award, Briefcase, GraduationCap } from "lucide-react";
import type { ReactNode } from "react";
import { certification, education, experience, projects } from "@/content/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Serif } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

/** Career timeline: work first, then certification and education. */
export function Experience() {
  const chronological = [...projects].sort((a, b) => b.start.localeCompare(a.start));

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32"
    >
      <SectionHeading
        index="04"
        file="experience.log"
        title={
          <span id="experience-title">
            Where I&apos;ve <Serif>worked &amp; learned.</Serif>
          </span>
        }
      />

      <div className="relative">
        <span className="absolute top-3 bottom-3 left-[19px] w-px bg-line-2 md:left-[23px]" aria-hidden />
        <ol role="list" className="relative space-y-6 md:space-y-8">
          {experience.map((job) => (
            <TimelineItem key={job.hash} icon={<Briefcase size={16} />} current>
              <article className="rounded-3xl border border-line bg-panel/50 p-6 md:p-8">
                <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-fg md:text-3xl">{job.role}</h3>
                    <p className="mt-1 text-lg text-signal">{job.company}</p>
                  </div>
                  <p className="font-mono text-sm text-fg-3">{job.period}</p>
                </header>

                <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                  <ul role="list" className="space-y-3">
                    {job.points.map((pt) => (
                      <li key={pt.text} className="flex gap-3 leading-relaxed">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-signal" aria-hidden />
                        <span className="text-fg-2">
                          {pt.text}
                          {pt.impact && <span className="mt-1 block font-mono text-xs text-signal">{pt.impact}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div>
                    <h4 className="font-mono text-xs tracking-[0.2em] text-fg-3 uppercase">Projects delivered</h4>
                    <ol role="list" className="mt-4 space-y-3">
                      {chronological.map((p) => (
                        <li key={p.slug}>
                          <a
                            href={`#project-${p.slug}`}
                            className="group flex items-baseline justify-between gap-4 rounded-lg py-1 text-sm"
                          >
                            <span className="text-fg transition-colors group-hover:text-signal">{p.name}</span>
                            <span className="shrink-0 font-mono text-xs text-fg-3">{p.period.split(" — ")[0]}</span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </article>
            </TimelineItem>
          ))}

          <TimelineItem icon={<Award size={16} />}>
            <a
              href={certification.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-3xl border border-line bg-panel/30 p-6 transition-colors hover:border-signal/40 md:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-xl font-semibold text-fg">{certification.name} Certification</h3>
                <p className="font-mono text-sm text-fg-3">{certification.date}</p>
              </div>
              <p className="mt-1 text-fg-2">{certification.issuer}</p>
              <p className="mt-3 font-mono text-xs text-signal opacity-80 transition-opacity group-hover:opacity-100">
                Verify credential <span aria-hidden>↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </p>
            </a>
          </TimelineItem>

          {education.map((e) => (
            <TimelineItem key={e.school} icon={<GraduationCap size={16} />}>
              <div className="rounded-3xl border border-line bg-panel/30 p-6 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-xl font-semibold text-fg">{e.degree}</h3>
                  <p className="font-mono text-sm text-fg-3">{e.period}</p>
                </div>
                <p className="mt-1 text-fg-2">{e.school}</p>
                <p className="mt-2 font-mono text-xs text-fg-3">{e.score}</p>
              </div>
            </TimelineItem>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TimelineItem({ icon, current, children }: { icon: ReactNode; current?: boolean; children: ReactNode }) {
  return (
    <li className="relative flex gap-4 md:gap-6">
      <span
        aria-hidden
        className={cn(
          "relative z-10 mt-6 grid size-10 shrink-0 place-items-center rounded-full border bg-ink md:size-12",
          current ? "border-signal text-signal" : "border-line-2 text-fg-3",
        )}
      >
        {icon}
      </span>
      <Reveal className="min-w-0 flex-1">{children}</Reveal>
    </li>
  );
}
