import { metrics } from "@/content/profile";
import { Counter } from "@/components/ui/Counter";

export function Metrics() {
  return (
    <section aria-label="Impact in numbers" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3 lg:grid-cols-6">
        {metrics.map((m) => (
          <div key={m.label} className="flex flex-col-reverse gap-3 bg-ink p-6 md:p-7">
            <dt className="text-sm leading-snug text-fg-3">{m.label}</dt>
            <dd className="font-mono text-4xl font-medium tracking-tight text-fg md:text-5xl">
              <Counter value={m.value} prefix={m.prefix} suffix={m.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
