import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "404 — Not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-5">
      <div className="max-w-lg font-mono">
        <p className="text-sm text-fg-3">$ curl -I {"<this-page>"}</p>
        <p className="mt-2 text-sm text-rose">HTTP/2 404 — route not found</p>
        <h1 className="mt-8 font-sans text-5xl font-medium tracking-tight text-fg">
          This route was <em className="font-serif text-signal italic">never deployed.</em>
        </h1>
        <Link
          href="/"
          className="mt-10 inline-flex rounded-full bg-signal px-6 py-3 font-sans text-sm font-medium text-ink"
        >
          cd ~
        </Link>
      </div>
    </main>
  );
}
