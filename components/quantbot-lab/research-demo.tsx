"use client";

import { useId, useState, useSyncExternalStore, type PointerEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "motion/react";
import { demoPeriods, demoRows, type DemoPhase } from "@/lib/quantbot-lab/demo";
import base from "./research-landing.module.css";
import s from "./research-hero.module.css";

const px = (step: number) => 16 + step * 26.6;
const py = (value: number) => 170 - (value - 41) * 5.03;
const split = demoRows.filter((point) => point.phase === "adjust").length;
const boundary = px(split - 0.5);
const graph = demoRows.map(({ step, value }) => px(step) + "," + py(value)).join(" ");
const noSubscribe = () => () => {};
const connected = () => true;
const notConnected = () => false;
export function ResearchDemo() {
  const reduced = useReducedMotion();
  const attached = useSyncExternalStore(noSubscribe, connected, notConnected);
  const reduce = attached && Boolean(reduced);
  const [phase, setPhase] = useState<DemoPhase>("adjust");
  const id = useId();
  const mouseX = useMotionValue("50%");
  const mouseY = useMotionValue("45%");
  const light = useMotionValue(0);
  const pointerGlow = useMotionTemplate`radial-gradient(430px circle at ${mouseX} ${mouseY}, #4de3ea40, #308a9b16 42%, transparent 72%)`;
  const selected = demoPeriods.find((period) => period.id === phase) ?? demoPeriods[0];
  const evaluate = phase === "evaluate";

  function inspectPointer(event: PointerEvent<HTMLElement>) {
    if (reduce || event.pointerType !== "mouse" || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left).toFixed(1) + "px");
    mouseY.set((event.clientY - rect.top).toFixed(1) + "px");
    light.set(1);
  }

  return (
    <section id="demo" aria-labelledby="demo-title" className={s.instrument}
      onPointerMove={inspectPointer} onPointerLeave={() => light.set(0)}>
      <motion.div aria-hidden="true" className={s.pointerLight} style={{ background: pointerGlow, opacity: light }} data-hero-pointer />
      <div className={s.instrumentContent}>
        <header className={s.instrumentBar}>
          <span className={s.brandSignal}><i aria-hidden="true" /> QUANTBOT / SESIÓN 01</span>
          <span className={s.synthetic}>DATOS SINTÉTICOS</span>
        </header>

        <div className={s.chartHeader}>
          <div>
            <p>CUADERNO DE INVESTIGACIÓN</p>
            <h2 id="demo-title">Una serie, dos tramos</h2>
          </div>
          <div className={s.chartLegend}>SERIE ILUSTRATIVA</div>
        </div>

        <figure className={s.visual}>
          <div className={s.chart}>
            <svg role="img" aria-label="Serie sintética separada en ajuste y evaluación, sin escala de rendimientos" viewBox="0 0 432 200" preserveAspectRatio="none">
              <defs>
                  <linearGradient id={id+"-area"} x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="#55d9e0" stopOpacity="0.16"/>
                  <stop offset="100%" stopColor="#55d9e0" stopOpacity="0.01"/>
                </linearGradient>
              </defs>
              <motion.rect y="0" height="200" fill="#4cbed0" opacity=".105" initial={false}
                animate={{ x: evaluate ? boundary : 0, width: evaluate ? 432 - boundary : boundary }}
                transition={{ duration: reduce ? 0 : 0.32, ease: "easeInOut" }} data-hero-focus />
              {[30,66,102,138,174].map((level) => <line key={level} x1="0" y1={level} x2="432" y2={level} stroke="#283e50" vectorEffect="non-scaling-stroke" />)}
              {[72,144,216,288,360].map((level) => <line key={level} x1={level} y1="0" x2={level} y2="200" stroke="#24384b" vectorEffect="non-scaling-stroke" />)}
              <line x1={boundary} y1="0" x2={boundary} y2="200" stroke="#729eac" strokeDasharray="5 6" vectorEffect="non-scaling-stroke"/>
              <polygon points={"16,199 "+graph+" 415,199"} fill={"url(#"+id+"-area)"} />
              <polyline data-hero-curve points={graph} stroke="#75e1e1" strokeWidth="2.1" strokeLinecap="round"
                strokeLinejoin="round" fill="none" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className={s.axis} aria-hidden="true"><span>A · AJUSTE</span><span>B · EVALUACIÓN</span></div>
          </div>

          <figcaption>Ejemplo sintético. No representa rendimientos reales.</figcaption>
        </figure>

        <div className={s.demoDetail}>
          <div className={base.phaseControls+" "+s.phaseControls} role="group" aria-label="Elegí qué tramo revisar">
            {demoPeriods.map((period) => (
              <button type="button" key={period.id} aria-pressed={phase === period.id}
                aria-controls="lab-phase-explanation" onClick={() => setPhase(period.id)}>
                {period.label}
              </button>
            ))}
          </div>
          <div id="lab-phase-explanation" className={s.phaseExplanation} aria-live="polite">
            <motion.div key={phase} initial={reduce ? false : { opacity: 0.72, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.25 }}>
              <h3>{selected.title}</h3><p>{selected.description}</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
