import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import Demo from "./Demo";
import useLoop from "./useLoop";

const calls = [
  { call: "read_report(q3)", why: "within the agent's policy", verdict: "ALLOW", color: "text-teal border-teal" },
  { call: "search_tickets(all)", why: "allowed, but broad", verdict: "MONITOR", color: "text-sky border-sky" },
  { call: "send_payment(…)", why: "a human has to approve", verdict: "STEP UP", color: "text-gold border-gold" },
  { call: "email_file(outside)", why: "instruction hidden in a document", verdict: "BLOCK", color: "text-rose border-rose" },
];

export default function GateDemo() {
  const { ref, step, paused, toggle } = useLoop(calls.length, 2200);
  const c = calls[step];
  return (
    <Demo ref={ref} title="Every tool call passes the gate" paused={paused} onToggle={toggle}>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center text-xs sm:text-sm">
        <span className="box">AI agent</span>
        <span className="text-muted">→</span>
        <span className="box">Tools</span>
      </div>
      <div className="min-h-[132px] mt-4 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={c.call}
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 40, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <p className="break-all">{c.call}</p>
            <p className="text-muted text-xs mt-1">{c.why}</p>
            <motion.p
              initial={{ scale: 1.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.45, type: "spring", stiffness: 320, damping: 20 }}
              className={`inline-block mt-4 px-4 py-1 border-2 rounded-md font-medium tracking-widest ${c.color}`}
            >
              {c.verdict}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>
    </Demo>
  );
}
