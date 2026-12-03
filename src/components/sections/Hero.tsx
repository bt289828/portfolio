import Image from "next/image";
import { ArrowDown, Award, Briefcase, Download, GraduationCap, MapPin } from "lucide-react";
import { certification, profile, projectCount } from "@/content/profile";
import { GitHubIcon, GoogleIcon, HackerRankIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { LiveClock } from "@/components/ui/LiveClock";
import { TypeRotator } from "@/components/ui/TypeRotator";
import { HeroReveal } from "./HeroReveal";

const socials = [
  { href: profile.links.github, label: "GitHub", Icon: GitHubIcon },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: profile.links.hackerrank, label: "HackerRank", Icon: HackerRankIcon },
  { href: certification.url, label: `${certification.issuer} ${certification.name} certification`, Icon: GoogleIcon },
] as const;

/** Typed once, settling on the last entry. */
const buildsWith = ["Angular", "React", "Next.js", "Node.js", "NestJS", "AWS", "the whole stack."] as const;

const coreStack = ["Angular", "React", "Next.js", "Node.js", "NestJS", "PostgreSQL", "MongoDB", "AWS"];

const facts = [
  { Icon: Briefcase, label: "Currently", value: `${profile.currentRole.title} @ ${profile.currentRole.company}` },
  { Icon: MapPin, label: "Based in", value: "Noida, India" },
  { Icon: GraduationCap, label: "Education", value: "B.Tech, Computer Science" },
  { Icon: Award, label: "Certified", value: `${certification.issuer} ${certification.name}` },
] as const;

const LETTER_STAGGER_MS = 55;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-14 px-5 md:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
        <div>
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
          </HeroReveal>

          <h1 id="hero-title" className="mt-2 tracking-tight">
            <span className="sr-only">{profile.name}, </span>
            {/* Letter-by-letter entrance; the visual copy is hidden from assistive tech. */}
            <span aria-hidden className="block text-7xl leading-[0.9] font-semibold text-fg sm:text-8xl xl:text-[9rem]">
              {[...profile.name].map((ch, i) => (
                <span
                  key={i}
                  className="inline-block animate-[letter_0.7s_var(--ease-out-expo)_both]"
                  style={{ animationDelay: `${120 + i * LETTER_STAGGER_MS}ms` }}
                >
                  {ch}
                </span>
              ))}
            </span>
            <span className="mt-3 block animate-[rise_0.9s_var(--ease-out-expo)_both] font-serif text-4xl leading-tight text-signal italic [animation-delay:450ms] sm:text-5xl xl:text-6xl">
              {profile.role}
            </span>
          </h1>

          <HeroReveal delayMs={550}>
            <p className="mt-6 font-mono text-sm text-fg-2 md:text-base">
              <span className="text-fg-3">I build with </span>
              <TypeRotator words={buildsWith} />
            </p>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg-2">{profile.intro}</p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
              >
                See my projects
                <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" aria-hidden />
              </a>
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  download="Bharat-Resume.pdf"
                  className="group inline-flex items-center gap-2 rounded-full border border-line-2 px-6 py-3 text-sm text-fg transition-colors hover:border-signal/50"
                >
                  <Download size={16} className="transition-transform group-hover:translate-y-0.5" aria-hidden />
                  Download résumé
                </a>
              )}
            </div>

            <ul className="mt-6 flex items-center gap-1" aria-label="Profiles and certification">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    title={label}
                    className="grid size-11 place-items-center rounded-full text-fg-2 transition-[color,background-color,translate] hover:-translate-y-0.5 hover:bg-panel hover:text-signal"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </HeroReveal>
        </div>

        <HeroReveal delayMs={200}>
          <aside
            aria-label="Profile summary"
            className="group overflow-hidden rounded-3xl border border-line-2 bg-ink-2/90 shadow-[0_40px_120px_-40px_rgb(200_255_61/0.18)]"
          >
            <div className="flex items-center gap-2 border-b border-line px-5 py-3">
              <span className="size-2.5 rounded-full bg-rose/80" aria-hidden />
              <span className="size-2.5 rounded-full bg-[#ffcc4d]/80" aria-hidden />
              <span className="size-2.5 rounded-full bg-signal/80" aria-hidden />
              <span className="ml-3 font-mono text-[11px] text-fg-3">~/bharat/profile.json</span>
            </div>

            {profile.photo && (
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={profile.photo}
                  alt={`${profile.name} at a desk, with code on the monitor behind`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-[50%_30%] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/10 to-transparent" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 p-6 md:px-8">
                  <p className="text-2xl font-semibold tracking-tight text-fg">{profile.name}</p>
                  <p className="text-fg-2">{profile.role}</p>
                </div>
              </div>
            )}

            <div className="p-6 md:p-8">
              <p className="font-mono text-xs text-signal">
                {profile.yearsOfExperience} yrs experience · {projectCount} platforms shipped
              </p>

              <dl className="mt-5 space-y-3.5">
                {facts.map(({ Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3 text-sm">
                    <Icon size={16} className="mt-0.5 shrink-0 text-fg-3" aria-hidden />
                    <dt className="w-20 shrink-0 text-fg-3">{label}</dt>
                    <dd className="min-w-0 text-fg">{value}</dd>
                  </div>
                ))}
              </dl>

              <ul role="list" aria-label="Core stack" className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5">
                {coreStack.map((t, i) => (
                  <li
                    key={t}
                    className="animate-[pop_0.5s_var(--ease-out-expo)_both] rounded-md bg-panel px-2.5 py-1 font-mono text-[11px] text-fg-2 ring-1 ring-line"
                    style={{ animationDelay: `${700 + i * 60}ms` }}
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
