import { MotionConfig, motion, useScroll } from "framer-motion";
import Head from "next/head";
import Link from "next/link";
import React from "react";
import { BASE, person, socials } from "../content/data";
import { SITE } from "../content/seo";
import Contact from "./Contact";
import Logo from "./Logo";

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

type Props = {
  title: string;
  description: string;
  path: string; // "/" or "/now", used for the canonical link
  image: string; // file name in public/images/og
  ld: object[]; // schema.org data
  children: React.ReactNode;
};

export default function Layout({ title, description, path, image, ld, children }: Props) {
  const { scrollYProgress } = useScroll();
  const url = SITE + (path === "/" ? "" : path);
  const card = `${SITE}/images/og/${image}.jpg`;
  return (
    <MotionConfig reducedMotion="user">
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta name="author" content={person.name} />
        <meta property="og:type" content={path === "/" ? "profile" : "article"} />
        <meta property="og:site_name" content={person.name} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={card} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={title} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta name="theme-color" content="#12161B" />
        <link rel="icon" href={`${BASE}/favicon.ico`} sizes="48x48" />
        <link rel="icon" type="image/svg+xml" href={`${BASE}/favicon.svg`} />
        <link rel="apple-touch-icon" href={`${BASE}/apple-touch-icon.png`} />
        <link rel="manifest" href={`${BASE}/site.webmanifest`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": ld }).replace(/</g, "\\u003c") }}
        />
      </Head>

      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 btn bg-ink z-30">Skip to content</a>
      <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="fixed top-0 inset-x-0 h-0.5 bg-teal origin-left z-20" />

      <div onPointerMove={spotlight} className="max-w-6xl mx-auto px-6">
        <nav aria-label="Main" className="relative z-10 flex flex-wrap justify-between gap-x-6 gap-y-3 py-5 text-sm text-muted">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/" className="logo-link flex items-center gap-2 font-medium text-text hover:text-teal"><Logo className="w-6 h-6" />{person.name}</Link>
            {pages.map(([label, href]) => (
              <Link key={href} href={href} className="hover:text-teal">{label}</Link>
            ))}
          </div>
          <div className="flex items-center gap-5">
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
