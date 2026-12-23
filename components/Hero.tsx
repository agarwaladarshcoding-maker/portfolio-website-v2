import { motion, useReducedMotion } from "framer-motion";
import React from "react";
import { Cursor, useTypewriter } from "react-simple-typewriter";
import { person } from "../content/data";

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } },
};

export default function Hero() {
  const [typed] = useTypewriter({ words: person.typed, loop: true, delaySpeed: 1800 });
  const reduced = useReducedMotion();
  return (
    <motion.header
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      className="grid md:grid-cols-[1.6fr_1fr] gap-10 md:gap-12 items-center pt-8 pb-12"
    >
      <div className="order-2 md:order-1">
        <h1 className="font-display font-bold text-[clamp(44px,8vw,88px)] leading-[1.02] tracking-tight">
          {person.name.split(" ").map((w) => (
            <motion.span key={w} variants={rise} className="block">{w}</motion.span>
          ))}
        </h1>
        <motion.p variants={rise} className="font-mono text-teal mt-4 min-h-[1.6em]" aria-label={person.typed.join(" ")}>
          <span aria-hidden="true">{reduced ? person.typed.join(" ") : <>{typed}<Cursor cursorColor="#68B2A0" /></>}</span>
        </motion.p>
        <motion.p variants={rise} className="text-lg text-muted max-w-xl mt-4 mb-6">
          <b className="text-text font-medium">{person.headline}</b> {person.intro}
        </motion.p>
        <motion.div variants={rise} className="flex flex-wrap gap-2">
          <a className="btn btn-primary" href={`mailto:${person.email}`}>Email me</a>
          <a className="btn" href={person.resume} target="_blank" rel="noopener noreferrer">Download resume</a>
        </motion.div>
      </div>
      <motion.div variants={rise} className="order-1 md:order-2 md:justify-self-end photo-ring w-52 md:w-full md:max-w-[340px]">
        <img src={person.photo} alt={person.name} width={720} height={900} className="w-full aspect-[4/5] object-cover rounded-[13px]" />
      </motion.div>
    </motion.header>
  );
}
