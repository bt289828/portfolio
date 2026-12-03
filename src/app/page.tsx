import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Stack } from "@/components/sections/Stack";
import { ProjectGrid } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Terminal } from "@/components/sections/Terminal";
import { Contact } from "@/components/sections/Contact";
import { SectionHeading, Serif } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { numberWord, projectCount } from "@/content/profile";

export default function Home() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 bg-blueprint" aria-hidden />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Stack />

        <section
          id="projects"
          aria-labelledby="projects-title"
          className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32"
        >
          <SectionHeading
            index="03"
            file="projects/"
            title={
              <span id="projects-title">
                Things I&apos;ve <Serif>built.</Serif>
              </span>
            }
          >
            {numberWord(projectCount)} production platforms I&apos;ve worked on — multi-tenant SaaS, fintech, AI tools
            and business apps — and what I personally built on each.
          </SectionHeading>
          <Reveal>
            <ProjectGrid />
          </Reveal>
        </section>

        <Experience />

        <section
          id="terminal"
          aria-labelledby="terminal-title"
          className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32"
        >
          <SectionHeading
            index="05"
            file="terminal"
            title={
              <span id="terminal-title">
                Prefer the <Serif>command line?</Serif> So do I.
              </span>
            }
          >
            A small easter egg: a working shell for exploring my portfolio. Start with{" "}
            <code className="font-mono text-signal">help</code>.
          </SectionHeading>
          <Reveal>
            <Terminal />
          </Reveal>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
