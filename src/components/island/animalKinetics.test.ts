/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import {
  advanceGaitPhase,
  footCycle,
  gaitPose,
  phaseMatchedTime,
  plantedTurnScale,
  strideLengthFor,
  turnRateFor,
  updateFatigue,
} from "./animalKinetics";

describe("animal kinetics", () => {
  test("stride grows continuously with speed and fatigue reduces it", () => {
    const slow = gaitPose("quad", { speed: 0.4, maxWalk: 1, maxRun: 2.5, yawRate: 0, acceleration: 0, fatigue: 0 });
    const fast = gaitPose("quad", { speed: 2, maxWalk: 1, maxRun: 2.5, yawRate: 0, acceleration: 0, fatigue: 0 });
    const tired = gaitPose("quad", { speed: 2, maxWalk: 1, maxRun: 2.5, yawRate: 0, acceleration: 0, fatigue: 1 });
    expect(fast.stride).toBeGreaterThan(slow.stride);
    expect(tired.stride).toBeLessThan(fast.stride);
  });

  test("large heavy animals turn more slowly", () => {
    expect(turnRateFor("heavy-quad", 4.4, false)).toBeLessThan(turnRateFor("biped", 0.6, false));
  });

  test("fatigue rises under effort and recovers at rest", () => {
    const worked = updateFatigue(0, 1, 10);
    expect(worked).toBeGreaterThan(0.5);
    expect(updateFatigue(worked, 0, 10)).toBeLessThan(worked);
  });

  test("gait phase advances by distance rather than frame time", () => {
    const stride = strideLengthFor("biped", 2, false);
    expect(advanceGaitPhase(0, stride / 2, stride)).toBeCloseTo(Math.PI);
    expect(advanceGaitPhase(1.2, 0, stride)).toBe(1.2);
  });

  test("stance is planted and swing lifts the foot", () => {
    expect(footCycle(0.2, 0.7).planted).toBe(true);
    const swing = footCycle(Math.PI * 2 * 0.85, 0.7);
    expect(swing.planted).toBe(false);
    expect(swing.lift).toBeGreaterThan(0.9);
  });

  test("heavy animals turn least while a foot bears weight", () => {
    expect(plantedTurnScale(0.2, "heavy-quad")).toBeLessThan(plantedTurnScale(0.2, "biped"));
  });

  test("clip changes retain footfall phase", () => {
    expect(phaseMatchedTime(0.75, 1, 2)).toBeCloseTo(1.5);
  });
});
import { agentVariation, breathScale, headStabilize } from "./animalKinetics";

test("breathing stays subtle and bigger animals breathe slower", () => {
  for (let t = 0; t < 10; t += 0.3) {
    const b = breathScale(t, 0.3, 4);
    expect(b).toBeGreaterThan(0.98);
    expect(b).toBeLessThan(1.02);
  }
  // At a quarter of a small animal's period it is near peak; a big one is not yet.
  const small = 2.2 + Math.sqrt(0.5) * 1.4;
  expect(breathScale(small / 4, 0, 0.5)).toBeGreaterThan(breathScale(small / 4, 0, 9));
});

test("head counters body lean and bob", () => {
  expect(headStabilize(0.2, 0)).toBeLessThan(0);
  expect(headStabilize(0, 0.05)).toBeLessThan(0);
  expect(headStabilize(0, 0)).toBe(-0);
});

test("per-animal variation stays within a few percent", () => {
  for (const s of [0, 0.25, 0.5, 1]) {
    const v = agentVariation(s);
    expect(Math.abs(v.size - 1)).toBeLessThanOrEqual(0.0600001);
    expect(Math.abs(v.cadence - 1)).toBeLessThanOrEqual(0.0800001);
  }
  expect(agentVariation(0).size).not.toBe(agentVariation(1).size);
});

import { approachSpeed, footStrike } from "./animalKinetics";

test("stopping tapers near a halt instead of a constant brake", () => {
  const fast = 2 - approachSpeed(2, 0, 1, 0.1, 2);
  const slow = 0.4 - approachSpeed(0.4, 0, 1, 0.1, 2);
  expect(slow).toBeLessThan(fast);
  expect(approachSpeed(0.05, 0, 1, 0.1, 2)).toBe(0);
  expect(approachSpeed(1, 2, 1, 0.1, 2)).toBeCloseTo(1.1);
});

test("a foot strikes twice per gait cycle", () => {
  let strikes = 0;
  for (let ph = 0; ph < Math.PI * 4; ph += 0.1) if (footStrike(ph, ph + 0.1)) strikes++;
  expect(strikes).toBe(4);
  expect(footStrike(1, 1.05)).toBe(false);
});
