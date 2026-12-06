# Cleanup of the largest game files + more realistic animals and visuals

## Goal
1. Finish the skipped cleanup: merge repeated code in the biggest game files without changing behaviour.
2. Make the island look and move more realistically, without slowing it down or changing the ecology results.

## Part 1 — Low-risk cleanup (no visible change)
- One shared set of basic shapes (sphere, capsule, cone, box, cylinder, ring) used by animals, buildings and people, instead of three near-identical copies.
- One shared set of reusable scratch math objects and the "hidden instance" helper used by animals, buildings and the eruption.
- One shared helper for "write a batch of instanced parts" (position, rotation, scale, colour), used by animals, buildings and people.
- Merge repeated per-frame clock/fade code in the eruption and tsunami effects into one small helper.
- Keep every exported name, every value and every shape detail level exactly as now.
- Checks: tests (28), typecheck, build log, and a screenshot of the island before and after for comparison.

## Part 2 — More realistic animation
- Feet: short ground-contact dust and small footprints on soft ground for large animals; foot plant gets a brief settle so steps feel weighted.
- Body: breathing swell on idle animals, slight head stabilisation while walking (head stays level while body bobs), tail lag that follows turns with a delay.
- Turns and stops: lean into turns, a short brake-and-settle when an animal stops instead of an instant halt.
- Variety: small per-animal differences in size, stride and timing so herds don't move in lockstep.
- Distance detail: full motion close to the camera, simplified motion far away, to keep frame rate.

## Part 3 — More realistic visuals
- Softer contact shadows under animals and buildings so they sit on the ground.
- Light colour grading and gentle bloom on sun, lava and fire only; subtle ambient occlusion in creases (off on small screens).
- Animal shading: slightly varied skin tones, darker backs and lighter bellies, a faint wet sheen after rain.
- Atmospheric haze that deepens with distance and weather.

## Technical details
- New `src/components/island/shared/geometry.ts` (unit geometries, scratch objects, HIDDEN matrix, instance writer); Dinos.tsx, Settlement.tsx, Eruption.tsx, Tsunami.tsx import from it.
- Motion formulas (head stabilisation, tail lag, brake settle, breathing, per-agent variation) go in `animalKinetics.ts` as pure functions with bun tests; Three.js mutation stays in Dinos.tsx (per AGENTS.md).
- Post effects via existing `@react-three/postprocessing` in IslandScene.tsx, gated by the existing `small` flag; no new packages; local Lightformer environment only.
- Ecology reducer untouched; all motion is frame-loop only.
- Verify: `bun test src`, build log, Playwright screenshot of the island.
