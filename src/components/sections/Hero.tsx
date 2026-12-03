import { ArrowDown, Award, Briefcase, Download, GraduationCap, MapPin } from "lucide-react";
import { certification, profile, projectCount } from "@/content/profile";
import { GitHubIcon, HackerRankIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Avatar } from "@/components/ui/Avatar";
import { LiveClock } from "@/components/ui/LiveClock";
import { HeroReveal } from "./HeroReveal";

const socials = [
  { href: profile.links.github, label: "GitHub", Icon: GitHubIcon },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: profile.links.hackerrank, label: "HackerRank", Icon: HackerRankIcon },
] as const;

const coreStack = ["Angular", "React", "Next.js", "Node.js", "NestJS", "PostgreSQL", "MongoDB", "AWS"];

const facts = [
  { Icon: Briefcase, label: "Currently", value: `${profile.currentRole.title} @ ${profile.currentRole.company}` },
  { Icon: MapPin, label: "Based in", value: "Noida, India" },
  { Icon: GraduationCap, label: "Education", value: "B.Tech, Computer Science" },
  { Icon: Award, label: "Certified", value: `${certification.issuer} ${certification.name}` },
] as const;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-14 px-5 md:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
        <HeroReveal>
          <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-fg-2">
            <span className="flex items-center gap-2 rounded-full border border-signal/30 bg-signal/5 px-3 py-1 text-signal">
              <span className="animate-pulse-dot size-1.5 rounded-full bg-signal" aria-hidden />
              {profile.availability}
            </span>
            <span className="text-fg-3">
              <span className="sr-only">Local time </span>
              <LiveClock /> IST
            </span>
          </div>

          <p className="font-mono text-base text-fg-2 md:text-lg">
            <span className="text-signal" aria-hidden>
              &gt;{" "}
            </span>
            Hi, I&apos;m
          </p>
          <h1 id="hero-title" className="mt-2 tracking-tight">
            <span className="block text-7xl leading-[0.9] font-semibold text-fg sm:text-8xl xl:text-[9rem]">
              {profile.name}
            </span>
            <span className="sr-only">, </span>
            <span className="mt-3 block font-serif text-4xl leading-tight text-signal italic sm:text-5xl xl:text-6xl">
              {profile.role}
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-fg-2">{profile.intro}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              See my projects
              <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" aria-hidden />
            </a>
            {profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-full border border-line-2 px-6 py-3 text-sm text-fg transition-colors hover:border-fg-3"
              >
                <Download size={16} aria-hidden />
                Download résumé
              </a>
            ) : (
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-line-2 px-6 py-3 text-sm text-fg transition-colors hover:border-fg-3"
              >
                Contact me
              </a>
            )}
            <ul className="ml-1 flex items-center gap-1" aria-label="Profiles">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    className="grid size-11 place-items-center rounded-full text-fg-2 transition-colors hover:bg-panel hover:text-signal"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </HeroReveal>

        <HeroReveal delayMs={150}>
          <aside
            aria-label="Profile summary"
            className="overflow-hidden rounded-3xl border border-line-2 bg-ink-2/90 shadow-[0_40px_120px_-40px_rgb(200_255_61/0.18)]"
          >
            <div className="flex items-center gap-2 border-b border-line px-5 py-3">
              <span className="size-2.5 rounded-full bg-rose/80" aria-hidden />
              <span className="size-2.5 rounded-full bg-[#ffcc4d]/80" aria-hidden />
              <span className="size-2.5 rounded-full bg-signal/80" aria-hidden />
              <span className="ml-3 font-mono text-[11px] text-fg-3">~/bharat/profile.json</span>
            </div>

            <div className="p-6 md:p-8">
              <div className="flex items-center gap-5">
                <Avatar size={88} />
                <div className="min-w-0">
                  <p className="text-2xl font-semibold tracking-tight text-fg">{profile.name}</p>
                  <p className="text-fg-2">{profile.role}</p>
                  <p className="mt-1 font-mono text-xs text-signal">
                    {profile.yearsOfExperience} yrs experience · {projectCount} platforms shipped
                  </p>
                </div>
              </div>

              <dl className="mt-7 space-y-3.5">
                {facts.map(({ Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3 text-sm">
                    <Icon size={16} className="mt-0.5 shrink-0 text-fg-3" aria-hidden />
                    <dt className="w-20 shrink-0 text-fg-3">{label}</dt>
                    <dd className="min-w-0 text-fg">{value}</dd>
                  </div>
                ))}
              </dl>

              <ul role="list" aria-label="Core stack" className="mt-7 flex flex-wrap gap-1.5 border-t border-line pt-6">
                {coreStack.map((t) => (
                  <li
                    key={t}
                    className="rounded-md bg-panel px-2.5 py-1 font-mono text-[11px] text-fg-2 ring-1 ring-line"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </HeroReveal>
      </div>
    </section>
  );
}
