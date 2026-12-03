import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * Section header styled like a file path in an editor tab:
 *   02 — ~/bharat/stack.ts
 */
export function SectionHeading({
  index,
  file,
  title,
  children,
}: {
  index: string;
  file: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="mb-5 flex items-center gap-3 font-mono text-xs text-fg-3">
        <span className="text-signal">{index}</span>
        <span className="h-px w-8 reveal-grow-x bg-signal/60" aria-hidden />
        <span>~/bharat/{file}</span>
      </p>
      <h2 className="max-w-3xl text-4xl font-medium tracking-tight text-balance text-fg md:text-6xl">{title}</h2>
      {children && <div className="mt-5 max-w-2xl text-base leading-relaxed text-fg-2 md:text-lg">{children}</div>}
    </Reveal>
  );
}

export function Serif({ children }: { children: ReactNode }) {
  return <em className="font-serif font-normal text-signal italic">{children}</em>;
}
