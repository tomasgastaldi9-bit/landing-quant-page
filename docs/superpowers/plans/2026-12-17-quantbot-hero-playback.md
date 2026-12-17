# QuantBot hero: visible playback and pointer
The previous entrance finished before a person reviewing the browser could see it. Keep the approved logo and portrait framing, but present the hero as an instrument with a visibly moving cursor and a labelled synthetic replay, not a return chart.
- Add a bounded interpolation helper and visual replay for the existing series. Add Play/Pause + Replay and retain Adjustment/Evaluation. Offscreen/hidden tabs pause, and reduced motion offers the complete static view.
- The actual mouse position moves a distinct light across the instrument only for fine mouse input. No pointer capture or global listeners. Pause the effect on touch/reduced motion.
- Keep the rest of the landing and engine unchanged. First write failing tests. Then exercise playback after 5+ seconds, pause, restart, keyboard, pointer coordinates, touch and reduced motion in Chromium. Capture real before/current frames, save patch, deploy protected preview only.
