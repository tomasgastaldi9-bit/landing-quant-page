import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
const source = (name) => readFileSync(new URL("../" + name, import.meta.url), "utf8");

test("the approved orbital mark gets a finite diagonal entrance and a static reduced-motion fallback", () => {
  const orbit = source("components/quantbot-lab/hero-orbit.tsx");
  const landing = source("components/quantbot-lab/research-landing.tsx");
  const css = source("components/quantbot-lab/research-hero.module.css");
  assert.match(landing, /<HeroOrbit\s*\/>/);
  assert.match(orbit, /M84\.24 94\.31A45\.5 45\.5 0 1 1 95\.22 32\.06/);
  assert.match(orbit, /M73 69 94 90 110 106/);
  assert.match(orbit, /useAnimate\(/);
  assert.match(orbit, /useReducedMotion\(/);
  assert.match(orbit, /data-orbital-tail/);
  assert.match(orbit, /duration:\s*(?:0|1)\.[1-9]\d*/);
  assert.doesNotMatch(orbit, /repeat\s*:/);
  assert.match(css, /orbitMark[^\n]*pointer-events:\s*none/);
  assert.match(css, /prefers-reduced-motion:\s*reduce[^\n]*orbitalTail/);
});

test("the orbital cue can be replayed after page load without ever animating the chart", () => {
  const orbit = source("components/quantbot-lab/hero-orbit.tsx");
  const css = source("components/quantbot-lab/research-hero.module.css");
  assert.match(orbit, /Repetir animación de la Q/);
  assert.match(orbit, /disabled=\{reduce\}/);
  assert.match(orbit, /data-orbit-trace/);
  assert.match(orbit, /strokeDashoffset: \[1, 0\]/);
  assert.match(orbit, /duration:\s*1\.62/);
  assert.doesNotMatch(orbit, /repeat\s*:|data-hero-curve|data-hero-focus/);
  assert.match(css, /prefers-reduced-motion:\s*reduce[^\n]*\.orbitTrace\{display:none/);
});
