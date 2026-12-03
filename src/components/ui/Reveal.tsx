import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Scroll-reveal wrapper. Pure CSS (scroll-driven animation, see `.reveal` in
 * globals.css) — a Server Component that ships zero JavaScript and never hides
 * content from no-JS visitors, crawlers or reduced-motion users.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("reveal", className)}>{children}</div>;
}
