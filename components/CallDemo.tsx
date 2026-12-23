import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import Demo from "./Demo";
import useLoop from "./useLoop";

const lines = [
  { who: "Line", text: "Hello. Talk to me, or press 6 for keys.", left: 51 },
  { who: "Caller", text: "I'm a farmer.", left: 24 },
  { who: "Line", text: "Which state do you live in?", left: 24 },
  { who: "Caller", text: "Maharashtra.", left: 9 },
  { who: "Line", text: "I found schemes that fit you.", left: 3 },
];

export default function CallDemo() {
  const { ref, step, paused, toggle, moving } = useLoop(lines.length, 2000);
  const l = lines[step];
  return (
    <Demo ref={ref} title="Each answer narrows the list" paused={paused} onToggle={toggle}>
      <div className="flex items-center justify-center gap-1 h-16" aria-hidden="true">
        {Array.from({ length: 28 }, (_, i) => (
          <motion.span
            key={i}
            className={`w-1 h-12 rounded-full ${l.who === "Line" ? "bg-teal" : "bg-gold"}`}
            animate={{ scaleY: moving ? [0.12, 0.25 + ((i * 37) % 70) / 100, 0.12] : 0.15 }}
            transition={{ duration: 0.55 + (i % 5) * 0.09, repeat: moving ? Infinity : 0 }}
          />
        ))}
      </div>
      <div className="min-h-[72px] mt-3 text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={step} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.2 }}>
            <span className={`block text-xs mb-1 ${l.who === "Line" ? "text-teal" : "text-gold"}`}>{l.who}</span>
            {l.text}
          </motion.p>
        </AnimatePresence>
      </div>
      <div className="grid grid-cols-[repeat(17,1fr)] gap-1 mt-3" aria-hidden="true">
        {Array.from({ length: 51 }, (_, i) => (
          // 20 is coprime with 51, so this scatters the survivors across the grid
          <span key={i} className={`h-2.5 rounded-sm transition-colors duration-500 ${(i * 20) % 51 < l.left ? "bg-teal" : "bg-line"}`} />
        ))}
      </div>
      <p className="mt-3"><span className="text-teal">{l.left}</span> of 51 schemes still possible</p>
    </Demo>
  );
}
