"use client";

import { useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { LOCATIONS, LocId, blocked, input, resetInput, tractor } from "@/lib/game";
import { useStore } from "@/lib/store";
import { updateEngine } from "@/lib/audio";

const MAX_FWD = 16;
const MAX_REV = 5;
const ACCEL = 9;
const BRAKE = 24;
const COAST = 3.2;
const TURN = 1.7;

const approach = (v: number, target: number, step: number) =>
  v < target ? Math.min(v + step, target) : Math.max(v - step, target);

/** Keyboard input. Touch input writes to the same `input` object (see TouchControls). */
function useKeyboard() {
  useEffect(() => {
    const map: Record<string, keyof typeof input> = {
      KeyW: "forward",
      ArrowUp: "forward",
      KeyS: "back",
      ArrowDown: "back",
      KeyA: "left",
      ArrowLeft: "left",
      KeyD: "right",
      ArrowRight: "right",
      Space: "brake",
    };
    const typing = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      return !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
    };
    const down = (e: KeyboardEvent) => {
      if (typing(e)) return;
      const s = useStore.getState();
      if (s.phase !== "play") return;
      if (e.code === "Escape" && s.panel) {
        s.closePanel();
        return;
      }
      if (s.panel) return;
      if (map[e.code]) {
        input[map[e.code]] = true;
        e.preventDefault();
      } else if ((e.code === "KeyE" || e.code === "Enter") && s.nearby) {
        s.openPanel(s.nearby);
      } else if (e.code === "KeyC") {
        s.cycleCam();
      } else if (e.code === "KeyM") {
        s.toggleMute();
      }
    };
    const up = (e: KeyboardEvent) => {
      if (map[e.code]) input[map[e.code]] = false;
    };
    const blur = () => resetInput();
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, []);
}

/** Tractor physics + location discovery. Renders nothing. */
export function Driver() {
  useKeyboard();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = useStore.getState();
    const t = tractor;
    const driving = s.phase === "play" && !s.panel;

    const thr = driving ? (input.forward ? 1 : 0) - (input.back ? 1 : 0) : 0;
    const prev = t.speed;

    if (thr > 0) {
      t.speed += (t.speed < 0 ? BRAKE : ACCEL * (1 - Math.max(t.speed, 0) / (MAX_FWD + 3))) * dt;
    } else if (thr < 0) {
      t.speed -= (t.speed > 0 ? BRAKE : ACCEL * 0.55) * dt;
    } else {
      t.speed = approach(t.speed, 0, COAST * dt);
    }
    if (driving && input.brake) t.speed = approach(t.speed, 0, BRAKE * 1.3 * dt);
    if (!driving && s.panel) t.speed = approach(t.speed, 0, BRAKE * dt);
    t.speed = Math.max(-MAX_REV, Math.min(MAX_FWD, t.speed));
    t.accel = dt > 0 ? (t.speed - prev) / dt : 0;

    // steering: smoothed, scaled by speed (can't spin on the spot), reversed when going backwards
    const steerTarget = driving ? (input.left ? 1 : 0) - (input.right ? 1 : 0) : 0;
    t.steer += (steerTarget - t.steer) * (1 - Math.exp(-dt * 9));
    const grip = Math.min(Math.abs(t.speed) / 4, 1) * (1 - 0.4 * (Math.abs(t.speed) / MAX_FWD));
    t.heading += t.steer * TURN * grip * Math.sign(t.speed || 1) * dt;

    // move with axis-separated collision so the tractor slides along obstacles
    const dx = Math.sin(t.heading) * t.speed * dt;
    const dz = Math.cos(t.heading) * t.speed * dt;
    let hit = false;
    if (!blocked(t.x + dx, t.z)) t.x += dx;
    else hit = true;
    if (!blocked(t.x, t.z + dz)) t.z += dz;
    else hit = true;
    if (hit) t.speed *= 0.6;

    updateEngine(t.speed);

    // location proximity with hysteresis
    if (s.phase !== "play") return;
    let best: LocId | null = null;
    let bestD = Infinity;
    for (const l of LOCATIONS) {
      const d = Math.hypot(t.x - l.x, t.z - l.z);
      const inside = s.nearby === l.id ? d < l.r + 3 : d < l.r;
      if (inside && d < bestD) {
        best = l.id;
        bestD = d;
      }
    }
    if (best !== s.nearby) s.setNearby(best);
    if (best) s.discover(best);
  });

  return null;
}
