# bharat.dev — portfolio

Personal portfolio of **Bharat**, Full Stack Developer (Angular · React · Next.js · Node.js · NestJS · AWS).

Built from scratch — no templates, no UI kits.

## Highlights

- **⌘K command palette** — keyboard-first navigation built on the native `<dialog>` (focus trap, Esc, inert background for free).
- **Interactive terminal** — a working shell over the portfolio data: `help`, `ls`, `cat <project>`, `stack`, `angular`, tab-completion and history.
- **Personal first** — hero with profile card, About me, project cards with what I built, and a career timeline.
- **Project cards** — filter by technology; expand "How it's built" to see each project's request flow as a live architecture pipeline.
- **Data-driven** — every word lives in [`src/content/profile.ts`](src/content/profile.ts); skill "×N" badges are computed from project data, not self-rated.
- **Angular lineage** — AngularJS → v10 … v18 → today's signals-first, zoneless Angular.
- **Static by default** — every route is prerendered (`○`) under Cache Components; OG image, sitemap, robots and JSON-LD generated at build.
- **Accessible** — skip link, semantic landmarks, reduced-motion support, visible focus, screen-reader labels.

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript (strict) · Tailwind CSS v4 · Motion · Vercel

## Run locally

Requires Node.js ≥ 20.9.

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # typecheck + lint + format check
npm run build      # production build
```

## Structure

```
src/
├── app/                 # layout, page, OG image, sitemap, robots, icon, 404
├── components/
│   ├── site/            # Nav, Footer, CommandPalette, Providers
│   ├── sections/        # Hero, About, Stack (Skills), Projects, Architecture, Experience, Terminal, Contact
│   └── ui/              # Counter, Reveal, SectionHeading, LiveClock, TypeRotator, BrandIcons
├── content/profile.ts   # single source of truth for all content
└── lib/                 # site URL resolution, className helper
```

## Deploy

Deployed on Vercel. Set `NEXT_PUBLIC_SITE_URL` once a custom domain is attached; otherwise the production
Vercel URL is used for canonical links and OG metadata.

## Personalising

- **Photo:** `public/bharat.webp`, referenced by `photo` in `src/content/profile.ts`. The social card uses a
  square crop at `assets/og-photo.jpg`.
- **Resume:** `public/bharat-resume.pdf`, referenced by `resumeUrl`. It is public, so keep personal details you
  don't want indexed out of it.
- **Certification & domains:** `certification` and `domains` in `src/content/profile.ts` drive the Skills section.
