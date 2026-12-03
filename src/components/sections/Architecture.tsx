import { Fragment } from "react";
import type { Project } from "@/content/profile";

/**
 * Renders a project's request path as a live pipeline diagram:
 *   client → api → orm → database, with integrations on a shared bus.
 * Pure CSS — no canvas, no SVG maths — so it reflows from row to column on mobile.
 */
export function Architecture({ project }: { project: Project }) {
  const { architecture, services } = project;

  return (
    <figure className="mt-8 rounded-xl border border-line bg-ink/80 p-4 md:p-5">
      <figcaption className="mb-4 flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-fg-3 uppercase">
        <span>request flow</span>
        <span className="text-signal/80">
          <span aria-hidden>● </span>live
        </span>
      </figcaption>

      <ol role="list" className="flex flex-col items-stretch md:flex-row md:items-center" aria-label="Request path">
        {architecture.map((node, i) => (
          <Fragment key={node.label}>
            {i > 0 && (
              <li aria-hidden className="flex shrink-0 items-center justify-center md:w-6 lg:w-8">
                <span className="h-5 w-px wire-v md:hidden" />
                <span className="hidden h-px w-full overflow-hidden md:block">
                  <span className="block h-px wire animate-flow" />
                </span>
              </li>
            )}
            <li className="min-w-0 flex-1 self-stretch rounded-lg border border-line-2 bg-panel px-3 py-2.5">
              <p className="truncate font-mono text-[13px] text-fg">{node.label}</p>
              <p className="text-[11px] leading-snug text-fg-3">{node.detail}</p>
            </li>
          </Fragment>
        ))}
      </ol>

      {services && services.length > 0 && (
        <div className="mt-4">
          <div className="mx-auto mb-3 h-4 w-px wire-v" aria-hidden />
          <ul role="list" className="flex flex-wrap justify-center gap-2" aria-label="Integrated services">
            {services.map((s) => (
              <li key={s.label} className="rounded-lg border border-dashed border-line-2 px-3 py-1.5 text-center">
                <span className="font-mono text-xs text-cyan">{s.label}</span>
                <span className="ml-2 text-[11px] text-fg-3">{s.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </figure>
  );
}
