"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { useAnimate, useReducedMotion } from "motion/react";
import s from "./research-hero.module.css";

const arc = "M84.24 94.31A45.5 45.5 0 1 1 95.22 32.06";
const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

/** A single brand cue. It never animates the research chart. */
export function HeroOrbit() {
  const [scope, animate] = useAnimate();
  const playback = useRef<ReturnType<typeof animate> | undefined>(undefined);
  const reduced = useReducedMotion();
  const ready = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const reduce = ready && Boolean(reduced);

  const replay = useCallback(() => {
    if (!ready || reduce || !scope.current) return;
    const trace = scope.current.querySelector("[data-orbit-trace]");
    const tail = scope.current.querySelector("[data-orbital-tail]");
    if (!trace || !tail) return;
    playback.current?.stop();
    playback.current = animate([
      [trace, { strokeDashoffset: [1, 0] }, { at: 0, duration: 1.42, ease: "easeOut" }],
      [trace, { opacity: [0.16, 0.95, 0.88, 0] }, { at: 0, duration: 1.62, times: [0, 0.14, 0.75, 1] }],
      [tail, { x: [18, 0], y: [12, 0], opacity: [0.28, 0.97, 0.88] },
        { at: 0.47, duration: 0.91, ease: [0.18, 0.76, 0.28, 1] }],
    ]);
  }, [animate, ready, reduce, scope]);

  useEffect(() => {
    replay();
    return () => playback.current?.stop();
  }, [replay]);

  return <>
    <svg id="quantbot-orbit" ref={scope} viewBox="0 0 120 120" aria-hidden="true" focusable="false" fill="none"
      className={s.orbitMark} data-hero-orbit>
      <path d={arc} stroke="#668b9d" strokeWidth="1.03" strokeLinecap="round" opacity=".66" />
      <path d={arc} pathLength="1" stroke="#a2fff4" strokeWidth="1.25" strokeLinecap="round"
        className={s.orbitTrace} data-orbit-trace />
      <g className={s.orbitalTail} data-orbital-tail opacity=".88">
        <path d="M73 69 94 90 110 106" stroke="#80d8dc" strokeWidth="1.17" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
    <button type="button" className={s.orbitReplay} data-orbit-replay hidden={!ready} disabled={reduce}
      aria-controls="quantbot-orbit" aria-label="Repetir animación de la Q" onClick={replay}>
      <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" fill="none">
        <path d="M12.9 6A5.1 5.1 0 1 0 12.5 11m.5-8.1v3.3H9.6" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Repetir animación
    </button>
  </>;
}
