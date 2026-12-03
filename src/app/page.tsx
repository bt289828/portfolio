import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/sections/Hero";
import { Metrics } from "@/components/sections/Metrics";
import { Stack } from "@/components/sections/Stack";
import { ProjectExplorer } from "@/components/sections/Projects";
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
        <Metrics />
        <Stack />

        <section id="work" aria-labelledby="work-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <SectionHeading
            index="02"
            file="projects/"
            title={
              <span id="work-title">
                Selected work — <Serif>architected,</Serif> not just assembled.
              </span>
            }
          >
            {numberWord(projectCount)} production platforms, from multi-tenant SaaS to fintech and AI. Pick one to
            inspect its request flow, what I built, and the stack it shipped on.
          </SectionHeading>
          <Reveal>
            <ProjectExplorer />
          </Reveal>
        </section>

        <Experience />

        <section
          id="terminal"
          aria-labelledby="terminal-title"
          className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32"
        >
          <SectionHeading
            index="04"
            file="terminal"
            title={
              <span id="terminal-title">
                Prefer the <Serif>command line?</Serif> So do I.
              </span>
            }
          >
            A real, working shell over this portfolio&apos;s data. Start with{" "}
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
