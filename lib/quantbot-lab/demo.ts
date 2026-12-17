export const demoPeriods = [
  {
    id: "adjust",
    label: "Ajuste",
    title: "Ajustar con el tramo A",
    description: "En este tramo definís y ajustás las reglas. Todavía no usás los datos que reservaste para evaluar.",
  },
  {
    id: "evaluate",
    label: "Evaluación",
    title: "Evaluar con el tramo B",
    description: "En este tramo medís las reglas sin volver a ajustarlas. Así la prueba no reutiliza los datos con los que diseñaste la estrategia.",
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
