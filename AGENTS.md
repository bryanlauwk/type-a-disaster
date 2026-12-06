# Architecture rules

- Keep deterministic ecology in the daily world reducer and visual animal kinetics in the frame loop, because rendering speed must never change simulation outcomes.
- Put testable animal motion formulas in pure helpers and keep Three.js object mutation inside the renderer, because gait tuning needs fast regression tests.
- Share unit primitives and the hidden-instance matrix through src/components/island/shared/geometry.ts, because three renderers had drifting copies.
- Share coat wetness through the WET uniform in fx/env.ts so primitive and skinned animal shaders dry and soak in step.
