import Link from "next/link";
import React from "react";
import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import { now, person } from "../content/data";
import { nowLd } from "../content/seo";

export default function Now() {
  return (
    <Layout title={`Now | ${person.name}`} description={`What ${person.name} is working on now: agentic AI, competitive programming, a new research project and hackathons.`} path="/now" image="now" ld={nowLd}>
      <header className="pt-10 pb-12">
        <h1 className="page-title flex items-center gap-5">
          Now <span aria-hidden="true" className="pulse-dot" />
        </h1>
        <p className="text-lg text-muted mt-5 max-w-xl">What I&apos;m spending my time on at the moment. Last updated {now.updated}.</p>
      </header>
      {now.items.map((item) => (
        <Reveal key={item.title}>
          <section className="grid md:grid-cols-[1fr_1.4fr] gap-x-10 gap-y-3 py-8 border-t border-line">
            <h2 className="font-display font-bold text-2xl">{item.title}</h2>
            <div>
              <p className="text-muted text-lg">{item.text}</p>
              {item.link && (
                <p className="mt-3">
                  {item.link.href.startsWith("http") ? (
                    <a href={item.link.href} target="_blank" rel="noopener noreferrer" className="link">{item.link.label} ↗</a>
                  ) : (
                    <Link href={item.link.href} className="link">{item.link.label}</Link>
                  )}
                </p>
              )}
            </div>
          </section>
        </Reveal>
      ))}
    </Layout>
  );
}
