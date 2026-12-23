import Link from "next/link";
import React from "react";
import { projects } from "../content/projects";
import { Project } from "../typings";
import ProjectDemo from "./ProjectDemo";
import Reveal from "./Reveal";

function Links({ project: p }: { project: Project }) {
  return (
    <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
      <Link href={`/projects/${p.slug}`} className="btn group">
        How it works<span className="sr-only">: {p.title}</span>{" "}
        <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
      </Link>
      {p.links.map((l) => (
        <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="link">{l.label} ↗</a>
      ))}
    </p>
  );
}

const Stack = ({ project: p }: { project: Project }) => (
  <p className="font-mono text-[13px] text-teal mt-2 mb-4">{p.stack}{p.note && ` · ${p.note}`}</p>
);

export default function Projects() {
  return (
    <section id="work">
      <h2 className="h2">Projects</h2>
      {projects.filter((p) => p.featured).map((p, i) => (
        <article key={p.slug} id={p.slug} className="grid md:grid-cols-[1fr_1.15fr] gap-8 md:gap-10 items-center py-10 border-t border-line">
          <Reveal x={i % 2 ? 32 : -32} className={i % 2 ? "md:order-2" : ""}>
            <h3 className="font-display font-bold text-3xl">{p.title}</h3>
            <Stack project={p} />
            <ul className="list-disc pl-5 text-muted space-y-1.5">
              {p.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <Links project={p} />
          </Reveal>
          <Reveal delay={0.1} className="min-w-0"><ProjectDemo demo={p.demo} /></Reveal>
        </article>
      ))}
      <div className="grid md:grid-cols-2 gap-x-10 border-t border-line">
        {projects.filter((p) => !p.featured).map((p, i) => (
          <article key={p.slug} id={p.slug} className="py-10 min-w-0">
            <Reveal delay={i * 0.08}>
              <h3 className="font-display font-bold text-2xl">{p.title}</h3>
              <Stack project={p} />
              <ProjectDemo demo={p.demo} />
              <p className="text-muted mt-5">{p.points[0]}</p>
              <Links project={p} />
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}
