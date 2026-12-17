"use client";

import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { LOC_MAP, tractor } from "@/lib/game";
import { useStore } from "@/lib/store";

const shortestAngle = (from: number, to: number) => {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
};

/**
 * One camera, four behaviours, all blended by exponential damping:
 *  - panoramic orbit (intro / start screen, or chosen manually)
 *  - third-person follow
 *  - isometric exploration
 *  - cinematic discovery shot when close to a location
 */
export function CameraRig() {
  const { camera } = useThree();
  const pos = useRef(new THREE.Vector3(0, 60, 120));
  const look = useRef(new THREE.Vector3(0, 0, 0));
  const fov = useRef(48);
  const camHeading = useRef(tractor.heading);
  const dp = useMemo(() => new THREE.Vector3(), []);
  const dl = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = useStore.getState();
    const t = tractor;
    const cam = camera as THREE.PerspectiveCamera;
    let targetFov = 52;

    // follow camera heading lags the tractor a little for a cinematic feel
    camHeading.current += shortestAngle(camHeading.current, t.heading) * (1 - Math.exp(-dt * (s.reduced ? 8 : 2.6)));

    const loc = s.nearby ? LOC_MAP[s.nearby] : null;

    if (s.phase === "start") {
      // slow panoramic orbit around the farm
      const a = (s.reduced ? 0 : state.clock.elapsedTime * 0.05) + 0.7;
      dp.set(Math.sin(a) * 105, 48, Math.cos(a) * 105);
      dl.set(0, 0, -8);
      targetFov = 46;
    } else if (loc && !s.reduced && s.camMode !== "panorama") {
      // cinematic discovery shot
      dp.set(loc.x + loc.cam[0], loc.cam[1], loc.z + loc.cam[2]);
      dl.set(loc.x, 2.5, loc.z);
      targetFov = 40;
    } else if (s.camMode === "panorama") {
      dp.set(t.x * 0.8, 46, t.z + 74);
      dl.set(t.x * 0.8, 0, t.z - 10);
      targetFov = 56;
    } else if (s.camMode === "iso") {
      dp.set(t.x + 22, 24, t.z + 22);
      dl.set(t.x, 0.5, t.z);
      targetFov = 42;
    } else {
      // third-person follow
      const h = camHeading.current;
      const back = 10 + Math.min(Math.abs(t.speed), 16) * 0.28;
      dp.set(t.x - Math.sin(h) * back, 5.2 + Math.abs(t.speed) * 0.04, t.z - Math.cos(h) * back);
      dl.set(t.x + Math.sin(h) * 5, 1.8, t.z + Math.cos(h) * 5);
      targetFov = 54 + Math.min(Math.abs(t.speed), 16) * 0.35;
    }

    const k = 1 - Math.exp(-dt * (s.reduced ? 9 : s.phase === "start" ? 1.2 : 2.4));
    pos.current.lerp(dp, k);
    look.current.lerp(dl, k);
    fov.current += (targetFov - fov.current) * k;

    cam.position.copy(pos.current);
    cam.lookAt(look.current);
    if (Math.abs(cam.fov - fov.current) > 0.01) {
      cam.fov = fov.current;
      cam.updateProjectionMatrix();
    }
  });

  return null;
}
