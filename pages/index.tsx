import React from "react";
import Hero from "../components/Hero";
import Layout from "../components/Layout";
import Projects from "../components/Projects";
import Reveal from "../components/Reveal";
import Verdicts from "../components/Verdicts";
import Wins from "../components/Wins";
import { about, aboutIntro, person } from "../content/data";
import { faq, homeDescription, homeLd } from "../content/seo";

export default function Home() {
  return (
    <Layout title={`${person.name} | ${person.headline}`} description={homeDescription} path="/" image="home" ld={homeLd}>
      <Hero />
      <Verdicts />
      <Projects />
      <Wins />
      <section id="about">
        <h2 className="h2">About</h2>
        <Reveal>
          <div className="max-w-3xl space-y-4 text-lg mb-10">
            {aboutIntro.map((p) => <p key={p}>{p}</p>)}
          </div>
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
      <section id="answers">
        <h2 className="h2">Quick answers</h2>
        <Reveal className="max-w-3xl">
          {faq.map(([question, answer], i) => (
            <details key={question} open={i === 0} className="faq">
              <summary><h3>{question}</h3></summary>
              <p>{answer}</p>
            </details>
          ))}
        </Reveal>
      </section>
    </Layout>
  );
}
