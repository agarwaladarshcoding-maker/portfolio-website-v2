import { motion } from "framer-motion";
import React from "react";
import Demo from "./Demo";
import useLoop from "./useLoop";

const problems = [800, 900, 1000, 1100, 1200];
const winners = ["A", "B", "A", "B", "A"];

export default function MatchDemo() {
  const { ref, step, paused, toggle } = useLoop(problems.length + 3, 1100);
  const claimed = Math.min(step, problems.length);
  const score = (p: string) => winners.slice(0, claimed).filter((w) => w === p).length;
  return (
    <Demo ref={ref} title="First accepted solution locks the problem" paused={paused} onToggle={toggle}>
      <p className="flex justify-between mb-2">
        <span className="text-teal">Player A: {score("A")}</span>
        <span className="text-gold">Player B: {score("B")}</span>
      </p>
      <ul>
        {problems.map((p, i) => (
          <li key={p} className="flex justify-between border-b border-line py-2">
            <span>Problem {p}</span>
            {i < claimed ? (
              <motion.span
                initial={{ x: winners[i] === "A" ? -30 : 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className={winners[i] === "A" ? "text-teal" : "text-gold"}
              >
                🔒 Player {winners[i]}
              </motion.span>
            ) : (
              <span className="text-muted">open</span>
            )}
          </li>
        ))}
      </ul>
    </Demo>
  );
}
