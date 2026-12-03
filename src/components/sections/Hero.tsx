import { ArrowDown, MapPin } from "lucide-react";
import { profile, skillGroups } from "@/content/profile";
import { GitHubIcon, HackerRankIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { LiveClock } from "@/components/ui/LiveClock";
import { BootLog } from "./BootLog";
import { HeroReveal } from "./HeroReveal";

const socials = [
  { href: profile.links.github, label: "GitHub", Icon: GitHubIcon },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: profile.links.hackerrank, label: "HackerRank", Icon: HackerRankIcon },
] as const;

const marquee = Array.from(new Set(skillGroups.flatMap((g) => g.items)));

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-14 px-5 md:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center">
        <HeroReveal>
          <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-fg-2">
            <span className="flex items-center gap-2 rounded-full border border-signal/30 bg-signal/5 px-3 py-1 text-signal">
              <span className="animate-pulse-dot size-1.5 rounded-full bg-signal" aria-hidden />
              {profile.availability}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={12} aria-hidden /> Noida, IN
            </span>
            <span className="text-fg-3">
              <span className="sr-only">Local time </span>
              <LiveClock /> IST
            </span>
          </div>

          <p className="mb-4 font-mono text-sm text-fg-3">
            <span className="text-signal">const</span> developer ={" "}
            <span className="text-cyan">&quot;{profile.name}&quot;</span>;
          </p>

          <h1
            id="hero-title"
            className="text-5xl leading-[0.98] font-medium tracking-tight text-balance text-fg sm:text-6xl xl:text-[5.4rem]"
          >
            Engineering the systems <em className="font-serif font-normal text-signal italic">behind</em> products
            people trust.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-fg-2">{profile.headline}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              View selected work
              <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" aria-hidden />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-line-2 px-6 py-3 text-sm text-fg transition-colors hover:border-fg-3"
            >
              Get in touch
            </a>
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
          <BootLog />
        </HeroReveal>
      </div>

      {/* Tech marquee — decorative duplicate of the Stack section, hidden from AT. */}
      <div className="mt-24 overflow-hidden border-y border-line mask-fade-x py-5 md:mt-32" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 font-mono text-sm text-fg-3 hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={`${t}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
              {t}
              <span className="text-signal/60">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
