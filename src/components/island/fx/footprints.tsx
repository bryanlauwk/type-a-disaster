import { useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { env } from "./env";

/**
 * Footprints pressed into soft ground by large animals: flat dark ovals that
 * fade over about half a minute. The pool reuses the oldest print.
 */

const N = 480;
const LIFE = 28;

export const printBus = {
  buf: new Float32Array(N * 4),
  yaw: new Float32Array(N),
  born: new Float32Array(N).fill(-999),
  next: 0,
  dirty: false,
  now: 0,
  emit(x: number, y: number, z: number, size: number, yaw: number) {
    const k = this.next;
    this.next = (k + 1) % N;
    this.buf.set([x, y + 0.015, z, size], k * 4);
    this.yaw[k] = yaw;
    this.born[k] = this.now;
    this.dirty = true;
  },
};

const VERT = /* glsl */ `
attribute vec4 aPrint;
attribute float aYaw;
attribute float aBorn;
uniform float uNow;
varying vec2 vUv;
varying float vA;
void main() {
  float life = (uNow - aBorn) / ${LIFE.toFixed(1)};
  float alive = step(0.0, life) * step(life, 1.0);
  float c = cos(aYaw), s = sin(aYaw);
  vec2 p = position.xy * vec2(0.7, 1.0) * aPrint.w * alive;
  vec3 w = aPrint.xyz + vec3(p.x * c + p.y * s, 0.0, -p.x * s + p.y * c);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  vUv = uv;
  vA = alive * (1.0 - life);
}`;

const FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uLight;
varying vec2 vUv;
varying float vA;
void main() {
  float d = length((vUv - 0.5) * 2.0);
  float a = smoothstep(1.0, 0.55, d) * vA * 0.42;
  if (a < 0.005) discard;
  gl_FragColor = vec4(uColor * uLight, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function FootprintPool() {
  const geometry = useMemo(() => {
    const plane = new THREE.PlaneGeometry(1, 1);
    const g = new THREE.InstancedBufferGeometry();
    g.index = plane.index;
    g.setAttribute("position", plane.getAttribute("position"));
    g.setAttribute("uv", plane.getAttribute("uv"));
    const dyn = (a: Float32Array, n: number) =>
      new THREE.InstancedBufferAttribute(a, n).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute("aPrint", dyn(printBus.buf, 4));
    g.setAttribute("aYaw", dyn(printBus.yaw, 1));
    g.setAttribute("aBorn", dyn(printBus.born, 1));
    g.instanceCount = N;
    return g;
  }, []);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms: {
          uNow: { value: 0 },
          uColor: { value: new THREE.Color("#3b2e22") },
          uLight: { value: 1 },
        },
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      }),
    [],
  );
  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );
  useFrame(({ clock }) => {
    printBus.now = clock.elapsedTime;
    material.uniforms.uNow.value = clock.elapsedTime;
    material.uniforms.uLight.value = 0.35 + env.daylight * 0.65;
    if (printBus.dirty) {
      for (const n of ["aPrint", "aYaw", "aBorn"])
        (geometry.getAttribute(n) as THREE.InstancedBufferAttribute).needsUpdate = true;
      printBus.dirty = false;
    }
  });
  return <mesh geometry={geometry} material={material} frustumCulled={false} renderOrder={1} />;
}
