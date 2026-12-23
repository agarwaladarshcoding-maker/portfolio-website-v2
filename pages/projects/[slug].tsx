import { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import React from "react";
import Layout from "../../components/Layout";
import ProjectDemo from "../../components/ProjectDemo";
import Results from "../../components/Results";
import Reveal from "../../components/Reveal";
import Zoom from "../../components/Zoom";
import { person } from "../../content/data";
import { projects } from "../../content/projects";
import { projectLd } from "../../content/seo";

export default function ProjectPage({ slug }: { slug: string }) {
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    // key: remount on project change so demos and reveals start fresh
    <Layout key={slug} title={`${p.seo.title} | ${person.name}`} description={p.seo.description} path={`/projects/${p.slug}`} image={p.slug} ld={projectLd(p)}>
      <header className="grid md:grid-cols-[1.2fr_1fr] gap-10 items-center pt-8 pb-12">
        <Reveal x={-32}>
          <Link href="/#work" className="text-sm text-muted hover:text-teal">← All projects</Link>
          <h1 className="page-title mt-4">{p.title}</h1>
          <p className="text-xl mt-5 max-w-xl">{p.tagline}</p>
          <p className="font-mono text-[13px] text-teal mt-4">{p.stack}{p.note && ` · ${p.note}`}</p>
          <div className="flex flex-wrap gap-2 mt-6">
            {p.links.map((l, n) => (
              <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className={`btn ${n ? "" : "btn-primary"}`}>{l.label} ↗</a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0"><ProjectDemo demo={p.demo} /></Reveal>
      </header>

      <dl className={`grid grid-cols-2 gap-x-8 gap-y-6 border-y border-line py-7 ${p.facts.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
        {p.facts.map((f) => (
          <div key={f.label} className="flex flex-col-reverse justify-end">
            <dt className="text-muted text-sm mt-1">{f.label}</dt>
            <dd className="font-mono text-2xl text-teal">{f.value}</dd>
          </div>
        ))}
      </dl>

      {p.sections.map((s, n) => (
        <React.Fragment key={s.title}>
          <Reveal>
            <section className="grid md:grid-cols-[1fr_2fr] gap-x-10 gap-y-3 py-10">
              <h2 className="font-display font-bold text-2xl">{s.title}</h2>
              <div className="text-lg text-muted max-w-2xl">
                {s.text && <p>{s.text}</p>}
                {s.list && <ul className="list-disc pl-5 space-y-2">{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
                {s.steps && (
                  <ol className="steps">{s.steps.map((t) => <li key={t}>{t}</li>)}</ol>
                )}
              </div>
            </section>
          </Reveal>
          {n === 1 && p.image && (
            <Reveal className="py-4">
              <figure>
                <Zoom src={p.image.src} alt={p.image.alt} className="max-h-[720px]" />
                <figcaption className="text-muted text-sm mt-2">{p.image.caption}. Select to enlarge.</figcaption>
              </figure>
            </Reveal>
          )}
          {n === 2 && p.results && <Reveal className="py-8"><Results results={p.results} /></Reveal>}
        </React.Fragment>
      ))}

      <Link href={`/projects/${next.slug}`} className="card spot group flex items-center justify-between gap-6 mt-8">
        <span>
          <span className="text-muted text-sm block">Next project</span>
          <span className="font-display font-bold text-2xl">{next.title}</span>
        </span>
        <span aria-hidden="true" className="text-3xl text-teal transition-transform duration-200 group-hover:translate-x-2">→</span>
      </Link>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: projects.map((p) => ({ params: { slug: p.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = ({ params }) => ({ props: { slug: params?.slug } });
