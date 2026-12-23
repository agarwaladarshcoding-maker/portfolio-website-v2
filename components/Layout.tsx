import { MotionConfig, motion, useScroll } from "framer-motion";
import Head from "next/head";
import Link from "next/link";
import React from "react";
import { BASE, person, socials } from "../content/data";
import Contact from "./Contact";

const pages = [
  ["Projects", "/#work"],
  ["Achievements", "/#achievements"],
  ["About", "/#about"],
  ["Now", "/now"],
];

// Soft light that follows the pointer across any `.spot` surface.
const spotlight = (e: React.PointerEvent) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>(".spot");
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--x", `${e.clientX - r.left}px`);
  el.style.setProperty("--y", `${e.clientY - r.top}px`);
};

type Props = { title: string; description: string; children: React.ReactNode };

export default function Layout({ title, description, children }: Props) {
  const { scrollYProgress } = useScroll();
  return (
    <MotionConfig reducedMotion="user">
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta name="theme-color" content="#12161B" />
        <link rel="icon" type="image/svg+xml" href={`${BASE}/favicon.svg`} />
        <link rel="manifest" href={`${BASE}/site.webmanifest`} />
      </Head>

      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 btn bg-ink z-30">Skip to content</a>
      <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="fixed top-0 inset-x-0 h-0.5 bg-teal origin-left z-20" />

      <div onPointerMove={spotlight} className="max-w-6xl mx-auto px-6">
        <nav aria-label="Main" className="relative z-10 flex flex-wrap justify-between gap-x-6 gap-y-3 py-5 text-sm text-muted">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/" className="font-medium text-text hover:text-teal">{person.name}</Link>
            {pages.map(([label, href]) => (
              <Link key={href} href={href} className="hover:text-teal">{label}</Link>
            ))}
          </div>
          <div className="flex gap-5">
            {socials.map((s) => (
              <a key={s.label} className="hover:text-teal" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
            ))}
          </div>
        </nav>
        <main id="main">{children}</main>
        <Contact />
      </div>
    </MotionConfig>
  );
}
