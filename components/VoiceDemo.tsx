import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import Demo from "./Demo";
import useLoop from "./useLoop";

type Stage = {
  pill: string;
  dot: string;
  badge: string;
  sub: string;
  log: string;
  tone: string;
};

const stages: Stage[] = [
  {
    pill: "Speak now",
    dot: "bg-teal",
    badge: "right Option",
    sub: "“…open Calculator and delete the old digest”",
    log: "mic ready · cutting at 200 ms pauses",
    tone: "text-teal border-teal",
  },
  {
    pill: "Opening Calculator",
    dot: "bg-sky",
    badge: "mid-speech",
    sub: "Acting before you finish talking.",
    log: "step 1: open(Calculator) → ok (305 ms decision)",
    tone: "text-sky border-sky",
  },
  {
    pill: "Delete “Weekly Digest”?",
    dot: "bg-gold",
    badge: "asks first",
    sub: "Plain Rust guard stops destructive steps until you say yes.",
    log: "Keep it  ·  Delete   (never guesses)",
    tone: "text-gold border-gold",
  },
  {
    pill: "Checking proof",
    dot: "bg-sky",
    badge: "pad.rs",
    sub: "Goals tick only from the log, screen, or page — never a claim.",
    log: "2 / 2 goals verified from action log",
    tone: "text-sky border-sky",
  },
  {
    pill: "Done · Undo, 10 s",
    dot: "bg-teal",
    badge: "undo.jsonl",
    sub: "Last job recorded for rollback. Local log saved on this Mac.",
    log: "done · total under a second per step",
    tone: "text-teal border-teal",
  },
];

export default function VoiceDemo() {
  const { ref, step, paused, toggle, moving } = useLoop(stages.length, 2100);
  const s = stages[step];
  const listening = step === 0;

  return (
    <Demo ref={ref} title="Hold a key, talk, it acts mid-speech" paused={paused} onToggle={toggle}>
      <div className="flex items-center justify-between gap-3 rounded-full border border-line bg-ink px-4 py-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          {listening ? (
            <span className="flex items-center gap-0.5 h-4 w-5 shrink-0" aria-hidden="true">
              {[0.45, 1, 0.72, 0.35].map((h, i) => (
                <motion.span
                  key={i}
                  className="w-0.5 h-3.5 rounded-full bg-teal"
                  animate={{ scaleY: moving ? [0.25, h, 0.25] : h }}
                  transition={{ duration: 0.5 + i * 0.08, repeat: moving ? Infinity : 0 }}
                />
              ))}
            </span>
          ) : (
            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${s.dot}`} aria-hidden="true" />
          )}
          <span className="text-text truncate">{s.pill}</span>
        </div>
        <span className="text-[11px] px-2 py-0.5 rounded-md border border-line text-muted shrink-0">{s.badge}</span>
      </div>

      <div className="min-h-[104px] mt-4 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.pill}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <p className="text-text text-xs sm:text-sm leading-6">{s.sub}</p>
            <p className={`inline-block mt-3 text-xs px-3 py-1.5 rounded-md border ${s.tone}`}>{s.log}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-5 gap-1.5 mt-2" aria-hidden="true">
        {stages.map((item, i) => (
          <span key={item.pill} className={`h-1 rounded-full transition-colors duration-300 ${i <= step ? "bg-teal" : "bg-line"}`} />
        ))}
      </div>
    </Demo>
  );
}
