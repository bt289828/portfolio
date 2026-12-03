import type { ReactNode } from "react";

/**
 * Mount animation for above-the-fold content (CSS only). Starts at non-zero
 * opacity so the hero headline still qualifies as the LCP element on first paint.
 */
export function HeroReveal({ children, delayMs = 0 }: { children: ReactNode; delayMs?: number }) {
  return (
    <div className="animate-rise" style={delayMs ? { animationDelay: `${delayMs}ms` } : undefined}>
      {children}
    </div>
  );
}
