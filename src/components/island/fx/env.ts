/** Global lighting/weather state, written by <Sky> every frame and read by other systems. */
export const env = {
  hour: 10,
  /** Direction towards the sun (world space, normalised). */
  sunDir: null as null | { x: number; y: number; z: number },
  night: false,
  raining: false,
  /** 0 at night, 1 at noon. */
  daylight: 1,
  /** 1 around sunrise and sunset. */
  dusk: 0,
  hazy: false,
  /** 1 on a lightning flash, fading to 0. */
  flash: 0,
  /** A big fire lighting the land (an erupting crater): strength and where. */
  actLight: 0,
  actLightPos: [0, 0, 0] as [number, number, number],
  /** 0 = the island as it is; 1 = the park-map view (dark blue, contour lines, zones). */
  blueprint: 0,
  /** Looking at the Upside Down rather than the town. */
  upside: false,
  /** 0–100: how far the Upside Down has broken through. */
  rift: 0,
};

/** 0 dry to 1 soaked: rises in rain and dries slowly after. Shared by animal shaders. */
export const WET = { value: 0 };
