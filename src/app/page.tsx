import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Stack } from "@/components/sections/Stack";
import { ProjectGrid } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Terminal } from "@/components/sections/Terminal";
import { TicTacToe } from "@/components/sections/TicTacToe";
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
          className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20"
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
          className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20"
        >
          <SectionHeading
            index="05"
            file="playground"
            title={
              <span id="terminal-title">
                Take a <Serif>break</Serif> — explore or play.
              </span>
            }
          >
            A working shell for exploring my portfolio (start with <code className="font-mono text-signal">help</code>),
            and a quick game of tic-tac-toe against a bot I wrote. Try beating the unbeatable one.
          </SectionHeading>
          <Reveal className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <Terminal />
            <TicTacToe />
          </Reveal>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
