import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import React, { useEffect, useState } from "react";
import { Cursor, useTypewriter } from "react-simple-typewriter";
import { person } from "../content/data";
import GateField from "./GateField";

const ease = [0.23, 1, 0.32, 1];
const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};
const letter = {
  hidden: { y: "110%", rotate: 8 },
  show: { y: 0, rotate: 0, transition: { duration: 0.7, ease } },
};

function Portrait() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(x, { stiffness: 150, damping: 18 });
  const rotateX = useSpring(y, { stiffness: 150, damping: 18 });
  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    y.set(((e.clientY - r.top) / r.height - 0.5) * -14);
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <motion.div variants={rise} onPointerMove={tilt} onPointerLeave={reset} className="order-1 md:order-2 md:justify-self-end w-40 md:w-full md:max-w-[340px] [perspective:900px]">
      <motion.div style={{ rotateX, rotateY }} className="photo-ring">
        <img src={person.photo} alt={person.name} width={720} height={900} className="w-full aspect-[4/5] object-cover rounded-[13px]" />
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const [typed] = useTypewriter({ words: person.typed, loop: true, delaySpeed: 1800 });
  const reducedPref = useReducedMotion();
  // Applied after mount so the first render matches the server HTML.
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(!!reducedPref), [reducedPref]);
  return (
    <header className="relative">
      <GateField />
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.03 } } }}
        className="relative grid md:grid-cols-[1.6fr_1fr] gap-8 md:gap-12 items-center pt-2 md:pt-6 pb-14"
      >
        <div className="order-2 md:order-1">
          <h1 aria-label={person.name} className="font-display font-bold text-[clamp(44px,8vw,92px)] leading-[1.02] tracking-tight">
            {person.name.split(" ").map((word) => (
              // The trailing space keeps the words apart for crawlers reading plain text.
              <span key={word} aria-hidden="true" className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                {word.split("").map((c, i) => (
                  <motion.span key={i} variants={letter} className="inline-block origin-bottom-left">{c}</motion.span>
                ))}{" "}
              </span>
            ))}
          </h1>
          <motion.p variants={rise} className="font-mono text-teal mt-4 min-h-[1.6em]">
            <span className="sr-only">{person.typed.join(" ")}</span>
            <span aria-hidden="true">{reduced ? person.typed.join(" ") : <>{typed}<Cursor cursorColor="#68B2A0" /></>}</span>
          </motion.p>
          <motion.p variants={rise} className="text-lg text-muted max-w-xl mt-4 mb-6">
            <b className="text-text font-medium">{person.headline}</b> {person.intro}
          </motion.p>
          <motion.div variants={rise} className="flex flex-wrap gap-2">
            <a className="btn btn-primary" href={`mailto:${person.email}`}>Email me</a>
            <a className="btn bg-ink" href={person.resume} target="_blank" rel="noopener noreferrer">Download resume</a>
          </motion.div>
        </div>
        <Portrait />
      </motion.div>
    </header>
  );
}
