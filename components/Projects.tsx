import React from "react";
import { projects, smallProjects } from "../content/data";
import { Project } from "../typings";
import GateDemo from "./GateDemo";
import MatchDemo from "./MatchDemo";
import PoolDemo from "./PoolDemo";
import Reveal from "./Reveal";
import Zoom from "./Zoom";

function Visual({ project }: { project: Project }) {
  if (project.visual === "match") return <MatchDemo />;
  if (project.visual === "pool") return <PoolDemo />;
  if (project.visual === "gate")
    return (
      <div className="space-y-4">
        <GateDemo />
        {project.image && <Zoom {...project.image} />}
      </div>
    );
  return project.image ? <Zoom {...project.image} className="aspect-[4/3] bg-white" /> : null;
}

export default function Projects() {
  return (
    <>
      <section id="work">
        <h2 className="h2">Projects</h2>
        {projects.map((p, i) => (
          <article key={p.id} id={p.id} className="grid md:grid-cols-[1fr_1.15fr] gap-8 md:gap-10 items-center py-10 border-t border-line">
            <Reveal x={i % 2 ? 32 : -32} className={i % 2 ? "md:order-2" : ""}>
              <h3 className="font-display font-bold text-3xl">{p.title}</h3>
              <p className="font-mono text-[13px] text-teal mt-2 mb-4">{p.stack}{p.note && ` · ${p.note}`}</p>
              <ul className="list-disc pl-5 text-muted space-y-1.5">
                {p.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {p.links.map((l) => (
                  <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="link">{l.label} ↗</a>
                ))}
              </p>
            </Reveal>
            <Reveal delay={0.1} className="min-w-0">
              <Visual project={p} />
            </Reveal>
          </article>
        ))}
      </section>

      <section>
        <h2 className="h2">More work</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {smallProjects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.05} className={`h-full ${p.image ? "lg:col-span-3 sm:col-span-2" : ""}`}>
              <div className="card spot h-full">
                <h3 className="font-medium">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="hover:text-teal">{p.title} ↗</a>
                </h3>
                <p className="text-muted text-sm mt-1.5 mb-3">{p.summary}</p>
                <p className="font-mono text-xs text-teal">{p.stack}</p>
                {p.image && <Zoom {...p.image} className="max-w-xl mt-4" />}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
