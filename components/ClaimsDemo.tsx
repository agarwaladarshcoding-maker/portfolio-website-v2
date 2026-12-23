import { motion } from "framer-motion";
import React from "react";
import Demo from "./Demo";
import useLoop from "./useLoop";

const claims = [
  { why: "A passage states this", verdict: "Supported", color: "text-teal" },
  { why: "A passage leans this way", verdict: "Weak", color: "text-sky" },
  { why: "Nothing in the sources says so", verdict: "Unsupported", color: "text-gold" },
  { why: "A passage says the opposite", verdict: "Contradicted", color: "text-rose" },
];

export default function ClaimsDemo() {
  const { ref, step, paused, toggle } = useLoop(claims.length + 2, 1300);
  return (
    <Demo ref={ref} title="Every claim gets a verdict" paused={paused} onToggle={toggle}>
      <ul>
        {claims.map((c, i) => (
          <li key={c.verdict} className="flex justify-between gap-3 border-t border-line py-2.5 first:border-0">
            <span className="text-muted">{c.why}</span>
            {i < step ? (
              <motion.span initial={{ scale: 1.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={c.color}>{c.verdict}</motion.span>
            ) : (
              <span className="text-muted">{i === step ? "Checking…" : "Waiting"}</span>
            )}
          </li>
        ))}
      </ul>
    </Demo>
  );
}
