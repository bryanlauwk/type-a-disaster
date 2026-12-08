# Shrink the code without removing features

The earlier cleanup already removed every unused file, so this pass makes the existing game code more compact. No feature, visual or rule changes. Realistic result: about 10–15% fewer lines, not half. Getting to half would mean deleting whole features, which needs your go-ahead first.

## Steps
1. Measure the starting size and run all 33 tests as a baseline.
2. Compact the largest files one at a time, running the tests after each:
   - Dinos.tsx, Eruption.tsx, Settlement.tsx, Waters.tsx, Park.tsx, Tsunami.tsx, Acts.tsx
   - routes/index.tsx (repeated panel and button markup)
   - ecology.ts, worldgen.ts, powers.ts (repeated loops and lookup tables)
3. Run the type check, the build and all tests; open the island in the browser to confirm it still loads.
4. Report the lines saved.

## Technical details
- Follow the compact-code skill: remove duplication, turn repeated branches into data tables, reuse shared/geometry.ts helpers.
- Keep simulation code deterministic: no changes to RNG call order or tick math, so tests and saved worlds stay identical.
- Do not touch the shader text in fx/env.ts or the gait formulas in animalKinetics.ts beyond formatting.

## Optional ideas (need your approval)
- Remove whole features (tsunami, park, challenges, newsroom) to get close to half.
