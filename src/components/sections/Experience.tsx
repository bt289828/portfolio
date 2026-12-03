import { Award, GraduationCap } from "lucide-react";
import { certification, education, experience, numberWord, profile, projects } from "@/content/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Serif } from "@/components/ui/SectionHeading";

/** Experience rendered as `git log --graph`, because that's what a career is. */
export function Experience() {
  const chronological = [...projects].sort((a, b) => b.start.localeCompare(a.start));

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32"
    >
      <SectionHeading
        index="03"
        file="experience.log"
        title={
          <span id="experience-title">
            {numberWord(profile.yearsOfExperience)} years of commits, <Serif>no force-pushes.</Serif>
          </span>
        }
      />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        {experience.map((job) => (
          <Reveal key={job.hash}>
            <article className="h-full overflow-hidden rounded-2xl border border-line bg-panel/50">
              <div className="border-b border-line px-6 py-4 font-mono text-xs text-fg-3">
                <span className="text-[#ffcc4d]">commit {job.hash}</span> <span className="text-cyan">(HEAD → </span>
                <span className="text-signal">main</span>
                <span className="text-cyan">)</span>
              </div>
              <div className="p-6 md:p-8">
                <p className="font-mono text-xs text-fg-3">{job.period}</p>
                <h3 className="mt-2 text-2xl font-medium tracking-tight text-fg md:text-3xl">{job.role}</h3>
                <p className="mt-1 text-fg-2">{job.company}</p>

                <ul role="list" className="mt-8 space-y-3 font-mono text-[13px]">
                  {job.points.map((pt) => (
                    <li key={pt.text} className="flex gap-3 rounded-md bg-signal/[0.03] px-3 py-2 leading-relaxed">
                      <span className="text-signal select-none" aria-hidden>
                        +
                      </span>
                      <span className="text-fg-2">
                        {pt.text}
                        {pt.impact && (
                          <span className="ml-2 inline-block text-signal">
                            {"// "}
                            {pt.impact}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}

        <Reveal>
          <div className="h-full rounded-2xl border border-line bg-panel/30 p-6 md:p-8">
            <p className="mb-6 font-mono text-xs text-fg-3">$ git log --oneline --graph</p>
            <div className="relative">
              <span className="absolute top-2 bottom-2 left-[5px] w-px bg-line-2" aria-hidden />
              <ol role="list" className="relative space-y-5 font-mono text-[13px]" aria-label="Project timeline">
                {chronological.map((p) => (
                  <li key={p.slug} className="relative flex gap-4">
                    <span
                      aria-hidden
                      className={
                        p.end === null
                          ? "animate-pulse-dot relative mt-1.5 size-[11px] shrink-0 rounded-full bg-signal"
                          : "relative mt-1.5 size-[11px] shrink-0 rounded-full border border-fg-3 bg-ink"
                      }
                    />
                    <div className="min-w-0">
                      <p className="truncate text-fg">{p.name}</p>
                      <p className="text-xs text-fg-3">{p.period}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Reveal>
          <a
            href={certification.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full gap-5 rounded-2xl border border-line bg-panel/30 p-6 transition-colors hover:border-signal/40 md:p-8"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line-2 bg-ink text-signal">
              <Award size={20} aria-hidden />
            </span>
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-fg-3 uppercase">
                Certification · {certification.date}
              </p>
              <h3 className="mt-2 text-xl font-medium text-fg">{certification.name}</h3>
              <p className="text-fg-2">{certification.issuer}</p>
              <p className="mt-3 font-mono text-xs text-signal opacity-70 transition-opacity group-hover:opacity-100">
                Verify credential ↗<span className="sr-only"> (opens in a new tab)</span>
              </p>
            </div>
          </a>
        </Reveal>

        <Reveal>
          <div className="flex h-full gap-5 rounded-2xl border border-line bg-panel/30 p-6 md:p-8">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line-2 bg-ink text-cyan">
              <GraduationCap size={20} aria-hidden />
            </span>
            <ul role="list" className="space-y-4">
              {education.map((e) => (
                <li key={e.school}>
                  <p className="font-mono text-xs tracking-[0.2em] text-fg-3 uppercase">
                    {e.period} · {e.score}
                  </p>
                  <h3 className="mt-1 text-lg font-medium text-fg">{e.degree}</h3>
                  <p className="text-sm text-fg-2">{e.school}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
