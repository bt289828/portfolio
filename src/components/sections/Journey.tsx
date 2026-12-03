import { ArrowUpRight } from "lucide-react";
import { journey, projects } from "@/content/profile";
import { Serif } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

const projectName = (slug: string) => projects.find((p) => p.slug === slug)?.name ?? slug;

/** Tech journey timeline — newest at the top, scrolling down goes back in time. */
export function Journey() {
  return (
    <article
      aria-labelledby="journey-title"
      className="mt-4 rounded-2xl border border-line bg-[linear-gradient(135deg,rgb(200_255_61/0.06),transparent_40%)] p-6 md:p-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase">My journey</p>
          <h3 id="journey-title" className="mt-3 text-3xl font-medium tracking-tight text-fg md:text-4xl">
            From <Serif>AngularJS</Serif> to today&apos;s full stack.
          </h3>
          <p className="mt-3 text-fg-2">
            Newest first — scroll down to go back in time. Each stop shows what I built and the front-end and back-end
            tech behind it.
          </p>
        </div>
        <p className="flex gap-4 font-mono text-[11px] text-fg-3" aria-hidden>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-cyan" /> Front end
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-violet" /> Back end
          </span>
        </p>
      </div>

      <div className="relative mt-8">
        <span className="absolute top-2 bottom-2 left-[7px] w-px bg-line-2 md:left-[135px]" aria-hidden />
        <span
          className="absolute top-2 bottom-2 left-[7px] w-px draw-y bg-gradient-to-b from-signal via-cyan/60 to-violet/40 md:left-[135px]"
          aria-hidden
        />
        <ol role="list" className="space-y-5">
          {journey.map((m) => (
            <li
              key={m.when + m.title}
              className="relative grid reveal grid-cols-[16px_minmax(0,1fr)] gap-x-4 md:grid-cols-[104px_16px_minmax(0,1fr)] md:gap-x-6"
            >
              <p
                className={cn(
                  "col-start-2 font-mono text-xs md:col-start-1 md:pt-0.5 md:text-right",
                  m.now ? "text-signal" : "text-fg-3",
                )}
              >
                {m.when}
              </p>
              <span
                aria-hidden
                className={cn(
                  "relative z-10 col-start-1 row-span-2 row-start-1 mt-1 size-[15px] rounded-full border-2 bg-ink md:col-start-2",
                  m.now ? "animate-pulse-dot border-signal bg-signal" : "border-fg-3",
                )}
              />
              <div className="col-start-2 mt-1 md:col-start-3 md:row-start-1 md:mt-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h4 className="text-lg font-medium text-fg">{m.title}</h4>
                  {m.project && (
                    <a
                      href={`#project-${m.project}`}
                      className="group inline-flex items-center gap-1 font-mono text-[11px] text-fg-3 transition-colors hover:text-signal"
                    >
                      {projectName(m.project)}
                      <ArrowUpRight
                        size={12}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden
                      />
                    </a>
                  )}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-fg-2">{m.text}</p>
                <ul role="list" aria-label="Technologies" className="mt-3 flex flex-wrap gap-1.5">
                  {m.front.map((t) => (
                    <li
                      key={t}
                      className="rounded-md bg-cyan/10 px-2 py-0.5 font-mono text-[11px] text-cyan ring-1 ring-cyan/20"
                    >
                      <span className="sr-only">Front end: </span>
                      {t}
                    </li>
                  ))}
                  {m.back.map((t) => (
                    <li
                      key={t}
                      className="rounded-md bg-violet/10 px-2 py-0.5 font-mono text-[11px] text-violet ring-1 ring-violet/20"
                    >
                      <span className="sr-only">Back end: </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}
