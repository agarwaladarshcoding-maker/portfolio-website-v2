import { motion } from "framer-motion";
import React from "react";
import Demo from "./Demo";
import useLoop from "./useLoop";

// The three rows recorded in the fork's README, 22 December 2026.
const log = [
  { time: "18:37:04", step: "Pause", runs: 1, held: true },
  { time: "18:39:40", step: "Still paused", runs: 1, held: true },
  { time: "18:39:50", step: "Resumed", runs: 2, held: false },
];

export default function PauseDemo() {
  const { ref, step, paused, toggle, moving } = useLoop(log.length, 2000);
  const now = log[step];
  return (
    <Demo ref={ref} title="A job due every minute, held" paused={paused} onToggle={toggle} note="Times and run counts from a real test run, 22 December 2026">
      <div className="flex items-center gap-4 mb-4">
        <motion.span
          className={`grid place-items-center w-14 h-14 rounded-full border-2 text-lg ${now.held ? "border-gold text-gold" : "border-teal text-teal"}`}
          animate={{ scale: moving && !now.held ? [1, 1.12, 1] : 1 }}
          transition={{ duration: 0.6 }}
          aria-hidden="true"
        >
          {now.held ? "II" : "▶"}
        </motion.span>
        <p>Completed runs: <span className={now.held ? "text-gold" : "text-teal"}>{now.runs}</span></p>
      </div>
      <ul>
        {log.map((l, i) => (
          <li key={l.time} className={`flex justify-between gap-3 border-t border-line py-2 transition-opacity duration-300 ${i <= step ? "" : "opacity-40"}`}>
            <span className="text-muted">{l.time}</span><span>{l.step}</span>
          </li>
        ))}
      </ul>
    </Demo>
  );
}
