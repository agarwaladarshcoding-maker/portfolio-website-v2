import { useReducedMotion } from "framer-motion";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { verdicts } from "../content/data";

// The results table: each row is "judged" in turn, like a contest submission queue.
export default function Verdicts() {
  const reduced = useReducedMotion();
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (reduced) return setDone(verdicts.length);
    const t = setInterval(() => setDone((d) => Math.min(d + 1, verdicts.length)), 550);
    return () => clearInterval(t);
  }, [reduced]);

  return (
    <div className="border border-line rounded-xl overflow-hidden font-mono text-sm bg-ink relative">
      <div className="vrow bg-panel text-muted" aria-hidden="true">
        <span>Work</span><span className="hidden md:block">What it is</span><span className="text-right">Result</span>
      </div>
      {verdicts.map((v, i) => (
        <Link key={v.work} href={v.href} className="vrow border-t border-line hover:bg-panel hover:pl-6 transition-all">
          <span>{v.work}</span>
          <span className="hidden md:block text-muted">{v.what}</span>
          <span className={`text-right ${i < done ? "text-teal" : "text-gold animate-pulse"}`}>
            {/* The result is always in the HTML, for screen readers and crawlers. */}
            <span className={i < done ? "" : "sr-only"}>✓ {v.result}</span>
            {i >= done && <span aria-hidden="true">Running…</span>}
          </span>
        </Link>
      ))}
    </div>
  );
}
