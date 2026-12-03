import { ArrowUpRight, Mail } from "lucide-react";
import { certification, profile } from "@/content/profile";
import { GitHubIcon, GoogleIcon, HackerRankIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { CopyEmailButton } from "./CopyEmailButton";

const links = [
  { label: "GitHub", sub: `@${profile.handle}`, href: profile.links.github, Icon: GitHubIcon },
  { label: "LinkedIn", sub: "in/bharatsinghdev", href: profile.links.linkedin, Icon: LinkedInIcon },
  { label: "HackerRank", sub: profile.handle, href: profile.links.hackerrank, Icon: HackerRankIcon },
  { label: "Google Cloud", sub: `${certification.name} cert`, href: certification.url, Icon: GoogleIcon },
] as const;

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36"
    >
      <Reveal>
        <p className="mb-6 flex items-center gap-3 font-mono text-xs text-fg-3">
          <span className="text-signal">06</span>
          <span className="h-px w-8 bg-line-2" aria-hidden />
          <span>~/bharat/contact.sh</span>
        </p>
        <h2
          id="contact-title"
          className="text-5xl leading-[0.95] font-medium tracking-tight text-balance text-fg md:text-8xl"
        >
          Let&apos;s build something
          <br />
          <em className="font-serif font-normal text-signal italic">together.</em>
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-2">
          I&apos;m open to senior full-stack roles. If you&apos;re hiring or have a project in mind, my inbox is open —
          I usually reply within a day.
        </p>
      </Reveal>

      <Reveal className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={`mailto:${profile.email}`}
          className="group inline-flex max-w-full min-w-0 items-center justify-center gap-2.5 rounded-full bg-signal px-5 py-4 text-[15px] font-medium text-ink transition-transform hover:-translate-y-0.5 sm:gap-3 sm:px-6 sm:text-base"
        >
          <Mail size={18} className="shrink-0" aria-hidden />
          <span className="min-w-0 [overflow-wrap:anywhere]">{profile.email}</span>
          <ArrowUpRight
            size={18}
            className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 max-[379px]:hidden"
            aria-hidden
          />
        </a>
        <CopyEmailButton email={profile.email} />
      </Reveal>

      <Reveal>
        <ul
          role="list"
          className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
        >
          {links.map(({ label, sub, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 bg-ink p-6 transition-colors hover:bg-panel"
              >
                <span className="flex items-center gap-4">
                  <Icon size={22} className="text-fg-2 transition-colors group-hover:text-signal" />
                  <span>
                    <span className="block text-fg">{label}</span>
                    <span className="block font-mono text-xs text-fg-3">{sub}</span>
                  </span>
                </span>
                <ArrowUpRight size={18} className="text-fg-3 transition-colors group-hover:text-signal" aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
