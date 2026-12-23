import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Steps 0..length-1 while on screen. Reduced motion holds the last step.
export default function useLoop(length: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced) return setStep(length - 1);
    if (!inView || paused) return;
    const t = setInterval(() => setStep((s) => (s + 1) % length), ms);
    return () => clearInterval(t);
  }, [inView, paused, reduced, length, ms]);

  return { ref, step, paused, toggle: () => setPaused((p) => !p), moving: inView && !paused && !reduced };
}
