import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
const source = (name) => readFileSync(new URL("../" + name, import.meta.url), "utf8");

test("hero keeps actual mouse spotlight but has no independent chart sweep or transport controls", () => {
  const demo = source("components/quantbot-lab/research-demo.tsx");
  const css = source("components/quantbot-lab/research-hero.module.css");
  for (const pattern of [/useReducedMotion\(/,/onPointerMove/,/pointerType/,/pointer:\s*fine/,/useMotionTemplate/,/DATOS SINTÉTICOS/,/430px circle/]) assert.match(demo,pattern);
  assert.doesNotMatch(demo, /data-hero-playhead|repeat:\s*Infinity|Pausar recorrido|Reiniciar recorrido/);
  assert.match(css,/prefers-reduced-motion:\s*reduce/);
  assert.match(css,/pointer-events:\s*none/);
});
test("the two manual phases retain accessibility and an animated focus area", () => {
  const demo=source("components/quantbot-lab/research-demo.tsx");
  assert.match(demo,/aria-pressed/);
  assert.match(demo,/aria-live/);
  assert.match(demo,/<motion\.rect[\s\S]*?data-hero-focus/);
});