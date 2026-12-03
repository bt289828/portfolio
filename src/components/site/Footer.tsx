import { profile } from "@/content/profile";
import { sourceRepo } from "@/lib/site";

const BUILD_YEAR = 2026;

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 font-mono text-xs text-fg-3 md:flex-row md:items-center md:justify-between md:px-8">
        <p>
          © {BUILD_YEAR} {profile.name}. Designed &amp; engineered from scratch.
        </p>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>Next.js 16 · React 19 · TypeScript · Tailwind v4 · Vercel</span>
          <a
            href={sourceRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg-2 underline-offset-4 hover:text-signal hover:underline"
          >
            view source<span aria-hidden> ↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
