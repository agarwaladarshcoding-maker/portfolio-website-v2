import React from "react";
import { achievements, certificate } from "../content/data";
import Reveal from "./Reveal";
import Zoom from "./Zoom";

export default function Wins() {
  return (
    <section id="achievements">
      <h2 className="h2">Achievements</h2>
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <ul>
          {achievements.map((a, i) => (
            <li key={a.title} className="border-b border-line">
              <Reveal delay={i * 0.05} x={-24} className="py-3.5">
                <b className="text-gold font-medium block">{a.title}</b>
                <span className="text-muted">{a.detail}</span>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal x={32}>
          <Zoom {...certificate} />
        </Reveal>
      </div>
    </section>
  );
}
