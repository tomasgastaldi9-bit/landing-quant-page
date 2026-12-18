"use client";

import { useState } from "react";
import { motion, useInView, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";
import { workflowStages } from "@/lib/quantbot-lab/workflow";
import { Reveal } from "./reveal";
import base from "./research-landing.module.css";
import s from "./research-story.module.css";

const ease = [0.22, 1, 0.36, 1] as const;
const questions = [
  ["Will the bot trade for me?", "No. QuantBot is a research and simulation project. This page does not place orders or connect to accounts."],
  ["How do backtesting and paper trading differ?", "Backtesting applies a rule to historical data. Paper trading lets you observe it in a practice environment without risking real money."],
  ["Do these charts show real results?", "No. They are illustrations and synthetic series. They do not show actual performance or predict future results."],
] as const;
type Stage = (typeof workflowStages)[number];

export function LabMotion() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  return <>
    <motion.div aria-hidden="true" className={s.readProgress} style={{ scaleX: scrollYProgress }} data-read-progress />
    <motion.div aria-hidden="true" className={s.heroGlow}
      initial={reduce ? false : { opacity: 0.14, scale: 0.87, x: 38 }}
      animate={{ opacity: 0.59, scale: 1, x: 0 }}
      transition={{ duration: reduce ? 0 : 1.45, ease }} />
  </>;
}

function StageDiagram({ stage }: { stage: Stage }) {
  const reduce = useReducedMotion();
  return <div className={s.diagram} data-stage-visual={stage.id} aria-hidden="true">
    <p className={s.diagramLabel}>ILLUSTRATIVE CHART</p>
    <svg viewBox="0 0 350 143" fill="none">
      {[26,55,84,113].map(level => <path key={level} d={"M17 "+level+" H334"} stroke="#2a4051" strokeWidth="1" />)}
      {[55,114,173,232,291].map(level => <path key={level} d={"M"+level+" 15 V122"} stroke="#203343" strokeWidth="1" />)}
      {stage.id === "validacion" && <>
        <rect x="173" y="14" width="162" height="109" rx="5" fill="#68e7e1" opacity=".07" />
        <path d="M173 15 V123" stroke="#a5c6d0" strokeDasharray="4 5" />
      </>}
      <path d={stage.path} stroke="#3c697b" strokeWidth="1" strokeLinejoin="round" />
      <motion.path d={stage.path} stroke="#71e5df" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0.06 }} animate={{ pathLength: 1 }}
        transition={{ duration: reduce ? 0 : 0.73, ease }} data-story-path />
      {stage.points.map(([x,y],n) => <motion.circle key={x} cx={x} cy={y} r="3.8" fill="#79e6e1"
        initial={reduce ? false : { opacity: 0.12 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduce ? 0 : 0.26, delay: reduce ? 0 : 0.14 + n * 0.085 }} />)}
    </svg>
  </div>;
}

export function WorkflowExplorer() {
  const [index,setIndex] = useState(0);
  const stage = workflowStages[index];
  const reduce = useReducedMotion();
  return <section id="flujo" className={s.workflow} aria-labelledby="workflow-title">
    <div className={base.width}>
      <Reveal onScroll>
        <p className={base.kicker}><i aria-hidden="true" /> HOW THE ENGINE WORKS</p>
        <div className={s.sectionHeading}>
          <h2 id="workflow-title">One test is not enough.</h2>
          <p>Follow an idea from raw data through to evaluation on a period held out from tuning.</p>
        </div>
      </Reveal>
      <Reveal onScroll delay={0.10}>
        <div className={s.console}>
          <div className={s.consoleTop}><span><b aria-hidden="true" /> RESEARCH NOTEBOOK / 02</span><span>ILLUSTRATIVE WORKFLOW</span></div>
          <div className={s.controls} role="group" aria-label="Research stages">
            {workflowStages.map((item,n) => <motion.button key={item.id}
              className={s.stageButton} type="button" aria-pressed={n === index} aria-controls="workflow-stage-panel"
              onClick={() => setIndex(n)}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.16 }}>
              <span>{item.letter}</span>{item.title}
            </motion.button>)}
          </div>
          <div id="workflow-stage-panel" className={s.stageContent} aria-live="polite" aria-atomic="true">
            <motion.div key={stage.id} className={s.stagePanel}
              initial={reduce ? false : { opacity: 0.76, y: 9 }}
              animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.31, ease }}>
              <div className={s.stageCopy}>
                <p className={s.stageMarker}>{stage.marker}</p>
                <h3>{stage.headline}</h3>
                <p>{stage.copy}</p>
                <small>{stage.detail}</small>
              </div>
              <StageDiagram stage={stage}/>
            </motion.div>
          </div>
          <noscript><ol className={s.noScript}>{workflowStages.map(item => <li key={item.id}><strong>{item.title}:</strong> {item.copy}</li>)}</ol></noscript>
        </div>
      </Reveal>
    </div>
  </section>;
}

function PaperTrace() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref,{ once:true, amount:0.42 });
  const points = ["Rules", "Simulation", "Observation"];
  return <div ref={ref} className={s.paperTrace} aria-hidden="true">
    <div className={s.traceTrack}>
      <svg viewBox="0 0 420 20" preserveAspectRatio="none" fill="none">
        <path d="M3 10H417" stroke="#345264" strokeWidth="1" />
        <motion.path d="M3 10H417" stroke="#73ded9" strokeWidth="2" vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength:0.04 }}
          animate={{ pathLength: reduce || shown ? 1 : 0.04 }}
          transition={{ duration: reduce ? 0 : 1.05, ease }} />
      </svg>
    </div>
    <div className={s.traceNodes}>{points.map((point,n) => <motion.div key={point}
      initial={reduce ? false : { opacity:0.78, y:7 }} animate={reduce || shown ? { opacity:1, y:0 } : undefined}
      transition={{ duration:reduce ? 0 : 0.44, delay:reduce ? 0 : n * 0.15, ease }}>
      <i />{point}
    </motion.div>)}</div>
  </div>;
}

export function SimulationStory() {
  return <section id="simulacion" className={s.simulation} aria-labelledby="sim-title">
    <div className={base.width+" "+s.simulationInner}>
      <div>
        <Reveal onScroll><p className={base.kicker}><i aria-hidden="true" /> PAPER TRADING</p>
          <h2 id="sim-title">Simulation is not live trading.</h2></Reveal>
        <Reveal onScroll delay={0.1}><p className={s.simLede}>Beyond historical tests, the engine has a practice mode for observing its decisions without real money.</p>
          <a className={s.textLink} href="#demo">Back to the demo <span aria-hidden="true">↑</span></a></Reveal>
      </div>
      <Reveal onScroll delay={0.14}>
        <div className={s.simPanel}>
          <div className={s.simBadge}><i aria-hidden="true"/> SIMULATED ENVIRONMENT</div>
          <PaperTrace/>
          <div className={s.simBoundary}>
            <div><h3>In the engine</h3><p>Observe how a rule behaves in a test environment.</p></div>
            <div><h3>On this site</h3><p>Explore illustrative examples. This site does not connect accounts, activate the bot, or place orders.</p></div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>;
}

export function ResearchFaq() {
  return <section id="preguntas" className={s.faq} aria-labelledby="faq-title">
    <div className={base.width+" "+s.faqInner}>
      <Reveal onScroll><p className={base.kicker}><i aria-hidden="true" /> WHAT TO EXPECT</p><h2 id="faq-title">Before you get started.</h2></Reveal>
      <div>{questions.map(([question,answer],n) => <Reveal key={question} onScroll delay={n * 0.07}><details className={s.question}>
        <summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p>
      </details></Reveal>)}</div>
    </div>
  </section>;
}
