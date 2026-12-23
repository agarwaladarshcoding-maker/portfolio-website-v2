import { motion } from "framer-motion";
import React from "react";
import { Project } from "../typings";

function Bar({ name, value, color, delay }: { name: string; value: [number, number]; color: string; delay: number }) {
  return (
    <div className="grid grid-cols-[110px_1fr_72px] sm:grid-cols-[140px_1fr_80px] items-center gap-3 text-sm mt-2">
      <span className="text-muted">{name}</span>
      <span className="h-3 rounded-full bg-panel overflow-hidden">
        <motion.span
          className={`block h-full origin-left ${color}`}
          style={{ width: `${(value[0] / value[1]) * 100}%` }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay, ease: [0.23, 1, 0.32, 1] }}
        />
      </span>
      <span className="font-mono text-right tabular-nums">{value[0]} / {value[1]}</span>
    </div>
  );
}

export default function Results({ results: r }: { results: NonNullable<Project["results"]> }) {
  return (
    <div>
      <h2 className="font-display font-bold text-2xl mb-5">{r.title}</h2>
      {r.bars.map((b, i) => (
        <div key={b.label} className="py-4 border-t border-line">
          <h3 className="font-medium">{b.label}</h3>
          <Bar name={r.before} value={b.before} color="bg-rose" delay={i * 0.12} />
          <Bar name={r.after} value={b.after} color="bg-teal" delay={i * 0.12} />
        </div>
      ))}
      <p className="text-muted text-sm mt-3">{r.note}</p>
    </div>
  );
}
