import { motion } from "framer-motion";
import React from "react";

type Props = { children: React.ReactNode; className?: string; id?: string; delay?: number; x?: number };

export default function Reveal({ children, className, id, delay = 0, x = 0 }: Props) {
  return (
    <motion.div
      id={id}
      className={className}
      initial={{ opacity: 0, x, y: x ? 0 : 32 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}
