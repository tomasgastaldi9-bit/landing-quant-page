export const demoPeriods = [
  {
    id: "adjust",
    label: "Tuning",
    title: "Tune on period A",
    description: "Define and tune the rules on this period. Keep the evaluation data untouched.",
  },
  {
    id: "evaluate",
    label: "Evaluation",
    title: "Evaluate on period B",
    description: "Test the rules without tuning them again. This keeps the evaluation separate from the data used to design the strategy.",
  },
] as const;

export type DemoPhase = (typeof demoPeriods)[number]["id"];

const sample = [47, 54, 51, 59, 53, 64, 61, 64, 60, 54, 56, 52, 60, 58, 63, 57];
const split = 9;

export const demoRows = sample.map((value, step) => ({
  step,
  value,
  phase: step < split ? "adjust" as const : "evaluate" as const,
}));
