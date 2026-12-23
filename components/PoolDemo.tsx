import { motion } from "framer-motion";
import React from "react";
import Demo from "./Demo";
import useLoop from "./useLoop";

const workers = ["Claude Code", "OpenCode", "Antigravity", "Cline", "Muse Code"];

export default function PoolDemo() {
  const { ref, step, paused, toggle, moving } = useLoop(workers.length, 1600);
  return (
    <Demo ref={ref} title="One orchestrator, five kinds of worker" paused={paused} onToggle={toggle}>
      <svg viewBox="0 0 360 230" className="w-full" role="img" aria-label="An orchestrator agent delegating a task to one of five worker agents">
        {workers.map((w, i) => {
          const y = 25 + i * 45;
          const on = i === step;
          return (
            <g key={w}>
              <path d={`M 120 115 C 170 115, 170 ${y}, 222 ${y}`} fill="none" className={on ? "stroke-teal" : "stroke-line"} strokeWidth={on ? 2 : 1} />
              <rect x="222" y={y - 16} width="136" height="32" rx="7" className={on ? "fill-teal" : "fill-ink stroke-line"} />
              <text x="290" y={y + 4} textAnchor="middle" fontSize="12" className={on ? "fill-ink" : "fill-muted"}>{w}</text>
            </g>
          );
        })}
        <rect x="2" y="95" width="118" height="40" rx="8" className="fill-ink stroke-teal" />
        <text x="61" y="119" textAnchor="middle" fontSize="12" className="fill-text">orchestrator</text>
        {moving && (
          <motion.circle
            key={step}
            r="5"
            className="fill-gold"
            initial={{ cx: 120, cy: 115 }}
            animate={{ cx: [120, 170, 222], cy: [115, (115 + 25 + step * 45) / 2, 25 + step * 45] }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        )}
      </svg>
      <p className="mt-2 break-all"><span className="text-teal">$</span> pool spawn → {workers[step]}</p>
    </Demo>
  );
}
