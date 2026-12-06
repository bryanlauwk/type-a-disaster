import * as THREE from "three";

export type UnitGeo = "sphere" | "capsule" | "cone" | "box" | "cyl" | "torus";

/** A unit-sized primitive; sphere detail differs between animals and buildings. */
export function unitGeometry(g: UnitGeo, sphere: [number, number] = [10, 8]): THREE.BufferGeometry {
  switch (g) {
    case "sphere":
      return new THREE.SphereGeometry(0.5, sphere[0], sphere[1]);
    case "capsule":
      return new THREE.CapsuleGeometry(0.5, 1, 3, 8).scale(1, 0.5, 1);
    case "cone":
      return new THREE.ConeGeometry(0.5, 1, 8);
    case "box":
      return new THREE.BoxGeometry(1, 1, 1);
    case "cyl":
      return new THREE.CylinderGeometry(0.5, 0.5, 1, 7);
    case "torus":
      return new THREE.TorusGeometry(0.5, 0.12, 5, 14);
  }
}

/** Zero-scale matrix that hides an unused instance slot. */
export const HIDDEN = new THREE.Matrix4().makeScale(0, 0, 0);
