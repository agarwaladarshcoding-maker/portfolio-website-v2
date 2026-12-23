import { MotionConfig, motion, useScroll } from "framer-motion";
import Head from "next/head";
import React from "react";
import Contact from "../components/Contact";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import Reveal from "../components/Reveal";
import Verdicts from "../components/Verdicts";
import Wins from "../components/Wins";
import { BASE, about, person, socials } from "../content/data";

// Soft light that follows the pointer across any `.spot` surface.
const spotlight = (e: React.PointerEvent) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>(".spot");
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--x", `${e.clientX - r.left}px`);
  el.style.setProperty("--y", `${e.clientY - r.top}px`);
};

export default function Home() {
  const { scrollYProgress } = useScroll();
  return (
    <MotionConfig reducedMotion="user">
      <Head>
        <title>{`${person.name} | ${person.headline}`}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={`${person.headline} ${person.intro}`} />
        <meta name="theme-color" content="#12161B" />
        <link rel="icon" type="image/svg+xml" href={`${BASE}/favicon.svg`} />
        <link rel="manifest" href={`${BASE}/site.webmanifest`} />
      </Head>

      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 btn bg-ink z-30">Skip to projects</a>
      <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="fixed top-0 inset-x-0 h-0.5 bg-teal origin-left z-20" />

      <div onPointerMove={spotlight} className="max-w-6xl mx-auto px-6">
        <nav className="flex flex-wrap justify-between gap-3 py-5 text-sm text-muted">
          <div className="flex gap-5">
            <a className="hover:text-teal" href="#work">Projects</a>
            <a className="hover:text-teal" href="#achievements">Achievements</a>
            <a className="hover:text-teal" href="#about">About</a>
            <a className="hover:text-teal" href="#contact">Contact</a>
          </div>
          <div className="flex gap-5">
            {socials.map((s) => (
              <a key={s.label} className="hover:text-teal" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
            ))}
          </div>
        </nav>

        <main>
          <Hero />
          <Verdicts />
          <Projects />
          <Wins />
          <section id="about">
            <h2 className="h2">About</h2>
            <Reveal>
              <dl className="grid md:grid-cols-[160px_1fr] gap-x-6 gap-y-1 md:gap-y-3">
                {about.map(([term, detail]) => (
                  <React.Fragment key={term}>
                    <dt className="text-muted mt-3 md:mt-0">{term}</dt>
                    <dd>{detail}</dd>
                  </React.Fragment>
                ))}
              </dl>
            </Reveal>
          </section>
        </main>
        <Contact />
      </div>
    </MotionConfig>
  );
}
