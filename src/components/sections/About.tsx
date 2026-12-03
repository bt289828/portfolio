import { metrics, profile } from "@/content/profile";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Serif } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
      <SectionHeading
        index="01"
        file="about.md"
        title={
          <span id="about-title">
            A developer who owns the <Serif>whole feature.</Serif>
          </span>
        }
      />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <Reveal className="space-y-5 text-lg leading-relaxed text-fg-2">
          {profile.about.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </Reveal>

        <Reveal>
          <ul role="list" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {profile.strengths.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-2xl border border-line bg-panel/50 p-5">
                <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-medium text-fg">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-fg-3">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal className="mt-10">
        <dl
          aria-label="Impact in numbers"
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3 lg:grid-cols-6"
        >
          {metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse gap-3 bg-ink p-6 md:p-7">
              <dt className="text-sm leading-snug text-fg-3">{m.label}</dt>
              <dd className="font-mono text-4xl font-medium tracking-tight text-fg md:text-5xl">
                <Counter value={m.value} prefix={m.prefix} suffix={m.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
