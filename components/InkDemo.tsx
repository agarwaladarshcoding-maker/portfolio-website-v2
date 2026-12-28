import { motion } from "framer-motion";
import React from "react";
import Demo from "./Demo";
import useLoop from "./useLoop";

// A hand-drawn loop round the word it wraps, drawn when `on`.
function Circled({ on, color, children }: { on: boolean; color: string; children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg aria-hidden="true" viewBox="0 0 100 32" preserveAspectRatio="none" className={`absolute -left-[12%] -top-1.5 w-[124%] h-[calc(100%+12px)] overflow-visible pointer-events-none ${color}`}>
        <motion.path
          d="M20 4C50-1 96 3 98 15S72 31 46 31 2 27 2 17 14 4 38 3"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
          transition={{ duration: on ? 0.7 : 0 }}
        />
      </svg>
    </span>
  );
}

const show = (on: boolean) => ({ initial: false, animate: { opacity: on ? 1 : 0, y: on ? 0 : 8 } });

export default function InkDemo() {
  // 0 code, 1 your circle, 2 your question, 3 Slate's circle, 4 its note, 5 and 6 hold
  const { ref, step, paused, toggle } = useLoop(7, 1200);
  return (
    <Demo ref={ref} title="Circle it, ask, see the answer" paused={paused} onToggle={toggle}>
      <pre className="text-xs sm:text-sm leading-8 overflow-x-auto py-1 px-2">
        {"func Checkout(cart Cart) error {\n  order := NewOrder(cart)\n  err := "}
        <Circled on={step >= 1} color="text-sky">pay.Charge</Circled>
        {"(order)\n  …\n  err = "}
        <Circled on={step >= 3} color="text-rose">db.Save</Circled>
        {"(order)\n  …\n}"}
      </pre>
      <motion.p {...show(step >= 2)} className="mt-3 text-sky">“What if saving fails after this?”</motion.p>
      <motion.p {...show(step >= 4)} className="mt-3 border border-rose text-rose rounded-md px-3 py-2">
        If this fails, the customer has paid and there is no order.
      </motion.p>
    </Demo>
  );
}
