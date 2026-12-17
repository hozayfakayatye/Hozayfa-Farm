/**
 * Shared, mutable game state. Kept outside React on purpose: it is read/written
 * every frame by the 3D scene, the HUD mini-map and the audio engine.
 */

export type LocId = "entrance" | "house" | "greenhouse" | "fields" | "irrigation" | "market";

export interface Loc {
  id: LocId;
  /** Name of the place on the farm */
  name: string;
  /** Name of the portfolio section it holds */
  section: string;
  x: number;
  z: number;
  /** Discovery radius */
  r: number;
  /** Cinematic camera offset from the location centre */
  cam: [number, number, number];
}

export const LOCATIONS: Loc[] = [
  { id: "entrance", name: "Farm Entrance", section: "Home", x: 0, z: 52, r: 11, cam: [11, 5.5, 17] },
  { id: "house", name: "Farmer's House", section: "About", x: -44, z: 20, r: 15, cam: [20, 7, 13] },
  { id: "greenhouse", name: "Greenhouse", section: "Skills", x: 44, z: 20, r: 15, cam: [-20, 8, 14] },
  { id: "fields", name: "Crop Fields", section: "Projects", x: 0, z: -26, r: 19, cam: [24, 15, 20] },
  { id: "irrigation", name: "Irrigation Canal", section: "Experience & Education", x: 50, z: -58, r: 13, cam: [-15, 7, 12] },
  { id: "market", name: "Village Market", section: "Contact", x: -46, z: -46, r: 14, cam: [16, 7, 16] },
];

export const LOC_MAP = Object.fromEntries(LOCATIONS.map((l) => [l.id, l])) as Record<LocId, Loc>;

export const WORLD_HALF = 90;
export const CANAL_Z = -70;
export const CANAL_HALF_WIDTH = 3.3;
export const BRIDGE_HALF_WIDTH = 4.2;

export const START = { x: 0, z: 68, heading: Math.PI };

export const tractor = {
  x: START.x,
  z: START.z,
  heading: START.heading,
  speed: 0,
  steer: 0,
  accel: 0,
};

export const input = { forward: false, back: false, left: false, right: false, brake: false };

export function resetInput() {
  input.forward = input.back = input.left = input.right = input.brake = false;
}

export function resetTractor() {
  tractor.x = START.x;
  tractor.z = START.z;
  tractor.heading = START.heading;
  tractor.speed = 0;
  tractor.steer = 0;
  tractor.accel = 0;
}

/** Solid obstacles: [x, z, radius] */
export const OBSTACLES: Array<[number, number, number]> = [
  [-44, 20, 8.8], // farmer's house
  [-51.5, 14, 2], // dovecote
  [44, 20, 9.6], // greenhouse
  [50, -64.5, 4.6], // water wheel
  [-6, 52, 0.9], // gate posts
  [6, 52, 0.9],
  [-52, -50, 2.6], // market stalls
  [-46, -53, 2.6],
  [-40, -50, 2.6],
  [-54, -42, 2.6],
  [-38, -42, 2.6],
];

export function blocked(x: number, z: number): boolean {
  if (Math.abs(x) > WORLD_HALF || Math.abs(z) > WORLD_HALF) return true;
  // canal: only crossable over the bridge
  if (Math.abs(z - CANAL_Z) < CANAL_HALF_WIDTH + 0.4 && Math.abs(x) > BRIDGE_HALF_WIDTH) return true;
  for (let i = 0; i < OBSTACLES.length; i++) {
    const [ox, oz, r] = OBSTACLES[i];
    const dx = x - ox;
    const dz = z - oz;
    if (dx * dx + dz * dz < (r + 1.1) * (r + 1.1)) return true;
  }
  return false;
}

/** Deterministic pseudo-random generator so the farm looks the same every visit. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
