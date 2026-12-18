import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
const file = (rel) => readFileSync(new URL("../" + rel, import.meta.url), "utf8");
test("home renders the dedicated public QuantBot research landing", () => {
  const home = file("app/page.tsx");
  assert.match(home, /<ResearchLanding\b/);
  assert.doesNotMatch(home, /<HeroSection\b|<CTASection\b/);
  assert.match(home, /quantbot\.operia\.website/);
});
test("visual entry communicates the demo boundary and does not offer a fake sign-up", () => {
  const landing = file("components/quantbot-lab/research-landing.tsx");
  assert.match(landing, /Test trading ideas/);
  assert.match(landing, /before risking capital/);
  assert.match(landing, /illustrative data/i);
  assert.match(landing, /No live trading/);
  assert.doesNotMatch(landing, /href=["']\/(request-access|login|dashboard)["']|Request Access|System Online/);
});
test("synthetic exercise keeps adjustment and unseen evaluation periods disjoint and ordered", async () => {
  const { demoPeriods, demoRows } = await import("../lib/quantbot-lab/demo.ts");
  assert.deepEqual(demoPeriods.map((p) => p.id), ["adjust", "evaluate"]);
  const training = demoRows.filter((row) => row.phase === "adjust");
  const testRows = demoRows.filter((row) => row.phase === "evaluate");
  assert.ok(training.length >= 3 && testRows.length >= 3);
  assert.ok(training.at(-1).step < testRows[0].step);
  assert.equal(new Set(demoRows.map((p) => p.step)).size, demoRows.length);
  assert.ok(demoRows.every((point) => Number.isFinite(point.value)));
});

test("landing introduces animation through Motion and retains a reduced-motion path", () => {
  const pkg=JSON.parse(file("package.json"));
  assert.match(pkg.dependencies.motion, /^\d+\.\d+\.\d+$/);
  const reveal = file("components/quantbot-lab/reveal.tsx");
  const chart = file("components/quantbot-lab/research-demo.tsx");
  for(const source of [reveal,chart]){
    assert.match(source, /from "motion\/react"/);
    assert.match(source, /useReducedMotion\(\)/);
  }
  assert.match(chart, /motion\.rect/);
  assert.match(chart, /data-hero-focus/);
  assert.match(reveal, /once:\s*true/);
});
test("English landing and social card retain the approved three-stage Method", () => {
  assert.match(file("app/page.tsx"), /locale: "en_US"/);
  assert.match(file("app/page.tsx"), /quantbot-lab-og-en\.png/);
  const landing = file("components/quantbot-lab/research-landing.tsx");
  assert.match(landing, /<div lang="en"/);
  assert.match(landing, /<MethodFlow steps=\{method\}/);
  const method = file("components/quantbot-lab/method-flow.tsx");
  for (const pattern of [/useInView\(ref, \{ once: true/, /useReducedMotion\(\)/, /data-method-trace/, /Out of sample/]) assert.match(method, pattern);
});
