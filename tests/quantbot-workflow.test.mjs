import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
const source = (name) => readFileSync(new URL("../" + name, import.meta.url), "utf8");

test("four public research stages make the workflow and its boundaries clear", async () => {
  const { workflowStages } = await import("../lib/quantbot-lab/workflow.ts");
  assert.deepEqual(workflowStages.map(stage => stage.id), ["datos", "backtesting", "robustez", "validacion"]);
  assert.equal(new Set(workflowStages.map(stage => stage.title)).size, 4);
  assert.ok(workflowStages.every(stage => stage.title && stage.copy && stage.marker && stage.detail));
  const copy = JSON.stringify(workflowStages);
  assert.match(copy, /spot y futuros/i);
  assert.match(copy, /costos/i);
  assert.match(copy, /fuera de muestra/i);
});
test("landed sections expose the engine story without internal strategy details or live-market claims", () => {
  const main = source("components/quantbot-lab/research-landing.tsx");
  const detail = source("components/quantbot-lab/research-story.tsx");
  for (const id of ["flujo", "simulacion", "preguntas"]) assert.match(main + detail, new RegExp('id="' + id + '"'));
  assert.match(detail, /paper trading/i);
  assert.match(detail, /sin dinero real/i);
  assert.match(detail, /esta (web|página)/i);
  assert.doesNotMatch(main + detail, /funding_rate|strategy [a-z]\b|api_key|demo-fapi|github\.com|smart routing|rendimiento garantizado/i);
});
test("Motion interactions respect accessibility and visible stage status", () => {
  const detail = source("components/quantbot-lab/research-story.tsx");
  assert.match(detail, /useReducedMotion\(\)/);
  assert.match(detail, /useScroll\(/);
  assert.match(detail, /motion\.path/);
  assert.match(detail, /aria-pressed/);
  assert.match(detail, /aria-live/);
  assert.match(detail, /<details/);
  assert.doesNotMatch(detail, /repeat\s*:\s*Infinity/);
});

test("the progress node is server-stable and hidden by media query, not removed during hydration", () => {
  const detail = source("components/quantbot-lab/research-story.tsx");
  const css = source("components/quantbot-lab/research-story.module.css");
  assert.doesNotMatch(detail, /!reduce\s*&&\s*<motion\.div[^>]*data-read-progress/);
  assert.match(css, /prefers-reduced-motion:reduce[^\n]*\.readProgress\{display:none/);
});
