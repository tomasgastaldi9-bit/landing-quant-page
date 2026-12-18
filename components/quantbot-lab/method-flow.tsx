"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import s from "./research-landing.module.css";

type Step = { number: string; title: string; copy: string };
const labels = [["Tuning data", "Holdout"], ["Rules + costs", "Simulated run"], ["Frozen rules", "Out of sample"]];
const paths = ["M16 69 L39 58 58 62 79 38 103 47 127 28 147 43 171 34 199 53 222 31", "M16 74 H45 V61 H72 V68 H107 V50 H143 V56 H172 V34 H199 V41 H222", "M16 68 L42 61 69 48 94 54 118 41 140 49 159 35 186 50 204 30 222 37"];
const points = [[45,61], [107,50], [172,34]];
const ease = [0.22, 1, 0.36, 1] as const;

function MethodStep({ step, index }: { step: Step; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const shown = useInView(ref, { once: true, amount: 0.28 });
  const reduce = useReducedMotion();
  const duration = reduce ? 0 : 0.9;
  const delay = reduce ? 0 : index * 0.13;
  return <li ref={ref}>
    <span aria-hidden="true" className={s.stepNumber}>{step.number}</span>
    <div className={s.methodVisual} aria-hidden="true">
      <svg viewBox="0 0 240 98" fill="none">
        {[27, 49, 71].map(y => <path key={y} d={`M14 ${y}H226`} stroke="#2b4350" />)}
        {[48, 84, 120, 156, 192].map(x => <path key={x} d={`M${x} 14V82`} stroke="#223643" />)}
        {index !== 1 && <>
          <rect x="127" y="13" width="99" height="69" rx="4" fill="#76ded5" fillOpacity={index === 2 ? ".14" : ".07"} />
          <path d="M127 13V82" stroke="#7bb7c1" strokeDasharray="3 4" />
        </>}
        <path d={paths[index]} stroke="#4f7484" strokeWidth="1.2" />
        <motion.path d={paths[index]} stroke="#8eece2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          data-method-trace={step.number} initial={false} animate={{ pathLength: reduce || shown ? 1 : 0 }}
          transition={{ duration, delay, ease }} />
        {index === 1 && points.map(([x,y], n) => <motion.circle key={x} cx={x} cy={y} r="3.5" fill="#bdf8f0"
          initial={false} animate={{ opacity: reduce || shown ? 1 : 0 }} transition={{ duration: reduce ? 0 : .25, delay: reduce ? 0 : delay + .2 + n * .15 }} />)}
      </svg>
      <div className={s.methodVisualLabels}><span>{labels[index][0]}</span><span>{labels[index][1]}</span></div>
    </div>
    <h3>{step.title}</h3>
    <p>{step.copy}</p>
  </li>;
}

export function MethodFlow({ steps }: { steps: readonly Step[] }) {
  return <ol className={s.steps} aria-label="Research steps">
    {steps.map((step, index) => <MethodStep key={step.number} step={step} index={index} />)}
  </ol>;
}
