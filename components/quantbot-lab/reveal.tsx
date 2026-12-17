"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import s from "./research-landing.module.css";

const resting = { opacity: 1, y: 0 };
const entrance = { opacity: 0.8, y: 17 };
const curve: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  delay = 0,
  onScroll = false,
}: {
  children: ReactNode;
  delay?: number;
  onScroll?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={s.reveal}
      initial={reduce ? false : entrance}
      animate={reduce || !onScroll ? resting : undefined}
      whileInView={onScroll && !reduce ? resting : undefined}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reduce ? 0 : 0.67, delay: reduce ? 0 : delay, ease: curve }}
    >
      {children}
    </motion.div>
  );
}
