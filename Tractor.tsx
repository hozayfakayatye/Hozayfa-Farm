"use client";

import * as THREE from "three";
import { useRef, MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { tractor, input } from "@/lib/game";
import { useStore } from "@/lib/store";

const ORANGE = "#e2701a";
const DARK = "#1c1f22";
const GLASS = "#9fc8d8";

interface WheelProps {
  r: number;
  w: number;
  spin: MutableRefObject<THREE.Group | null>;
}

/** A wheel whose axis is world-X. Lugs on the tread make the rotation visible. */
function Wheel({ r, w, spin }: WheelProps) {
  const lugs = 14;
  return (
    <group rotation={[0, 0, Math.PI / 2]}>
      <group ref={spin}>
        <mesh castShadow>
          <cylinderGeometry args={[r, r, w, 20]} />
          <meshStandardMaterial color="#17191b" roughness={0.95} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[r * 0.55, r * 0.55, w + 0.06, 14]} />
          <meshStandardMaterial color="#d9a032" roughness={0.5} metalness={0.3} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[r * 0.18, r * 0.18, w + 0.14, 8]} />
          <meshStandardMaterial color="#444" metalness={0.7} roughness={0.4} />
        </mesh>
        {Array.from({ length: lugs }).map((_, i) => {
          const a = (i / lugs) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * r, 0, Math.sin(a) * r]} rotation={[0, -a, 0]}>
              <boxGeometry args={[r * 0.22, w * 0.92, r * 0.34]} />
              <meshStandardMaterial color="#101214" roughness={1} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

export function Tractor() {
  const root = useRef<THREE.Group>(null!);
  const body = useRef<THREE.Group>(null!);
  const flSteer = useRef<THREE.Group>(null!);
  const frSteer = useRef<THREE.Group>(null!);
  const flSpin = useRef<THREE.Group | null>(null);
  const frSpin = useRef<THREE.Group | null>(null);
  const rlSpin = useRef<THREE.Group | null>(null);
  const rrSpin = useRef<THREE.Group | null>(null);
  const pitch = useRef(0);
  const roll = useRef(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const reduced = useStore.getState().reduced;
    const t = tractor;

    root.current.position.set(t.x, 0, t.z);
    root.current.rotation.y = t.heading;

    // wheel rotation (rear r=1.15, front r=0.65)
    const dist = t.speed * dt;
    if (rlSpin.current) rlSpin.current.rotation.y -= dist / 1.15;
    if (rrSpin.current) rrSpin.current.rotation.y -= dist / 1.15;
    if (flSpin.current) flSpin.current.rotation.y -= dist / 0.65;
    if (frSpin.current) frSpin.current.rotation.y -= dist / 0.65;

    // steering wheels
    const steerAngle = t.steer * 0.5;
    flSteer.current.rotation.y = steerAngle;
    frSteer.current.rotation.y = steerAngle;

    // light suspension: pitch on accel/brake, roll on turning, tiny engine/terrain bob
    const k = 1 - Math.exp(-dt * 6);
    pitch.current += (-t.accel * 0.006 - pitch.current) * k;
    roll.current += (-t.steer * Math.min(Math.abs(t.speed), 14) * 0.0035 - roll.current) * k;
    const sp = Math.min(Math.abs(t.speed) / 16, 1);
    const bob = reduced ? 0 : Math.sin(state.clock.elapsedTime * 16) * 0.015 * (0.25 + sp) + Math.sin(state.clock.elapsedTime * 5.3) * 0.02 * sp;
    body.current.position.y = bob;
    body.current.rotation.x = pitch.current;
    body.current.rotation.z = roll.current;
    void input;
  });

  return (
    <group ref={root}>
      {/* wheels sit outside the swaying body so they stay on the ground */}
      <group position={[-1.5, 1.15, -1.1]}>
        <Wheel r={1.15} w={0.75} spin={rlSpin} />
      </group>
      <group position={[1.5, 1.15, -1.1]}>
        <Wheel r={1.15} w={0.75} spin={rrSpin} />
      </group>
      <group position={[-1.12, 0.65, 1.8]} ref={flSteer}>
        <Wheel r={0.65} w={0.48} spin={flSpin} />
      </group>
      <group position={[1.12, 0.65, 1.8]} ref={frSteer}>
        <Wheel r={0.65} w={0.48} spin={frSpin} />
      </group>

      <group ref={body}>
        {/* chassis + axles */}
        <mesh castShadow position={[0, 1.1, 0.1]}>
          <boxGeometry args={[1.5, 0.55, 4.2]} />
          <meshStandardMaterial color="#2a2d30" roughness={0.7} metalness={0.4} />
        </mesh>
        <mesh castShadow position={[0, 1.15, -1.1]}>
          <boxGeometry args={[3, 0.25, 0.3]} />
          <meshStandardMaterial color="#222" metalness={0.5} roughness={0.6} />
        </mesh>
        <mesh castShadow position={[0, 0.65, 1.8]}>
          <boxGeometry args={[2.2, 0.18, 0.25]} />
          <meshStandardMaterial color="#222" metalness={0.5} roughness={0.6} />
        </mesh>

        {/* hood + grille + lights */}
        <mesh castShadow position={[0, 1.75, 1.35]}>
          <boxGeometry args={[1.35, 1, 2.1]} />
          <meshStandardMaterial color={ORANGE} roughness={0.45} metalness={0.25} />
        </mesh>
        <mesh castShadow position={[0, 1.55, 2.42]}>
          <boxGeometry args={[1.2, 0.75, 0.1]} />
          <meshStandardMaterial color={DARK} roughness={0.5} metalness={0.6} />
        </mesh>
        {[-0.5, 0.5].map((x) => (
          <mesh key={x} position={[x, 1.95, 2.45]}>
            <sphereGeometry args={[0.14, 12, 12]} />
            <meshStandardMaterial color="#fff6c8" emissive="#ffe9a0" emissiveIntensity={1.2} />
          </mesh>
        ))}

        {/* exhaust */}
        <mesh castShadow position={[0.5, 2.75, 1.9]}>
          <cylinderGeometry args={[0.07, 0.07, 1.4, 8]} />
          <meshStandardMaterial color="#303030" metalness={0.8} roughness={0.4} />
        </mesh>
        <mesh position={[0.5, 3.48, 1.9]}>
          <cylinderGeometry args={[0.11, 0.07, 0.1, 8]} />
          <meshStandardMaterial color="#303030" metalness={0.8} roughness={0.4} />
        </mesh>

        {/* cabin */}
        {[
          [-0.85, -0.25],
          [0.85, -0.25],
          [-0.85, -1.85],
          [0.85, -1.85],
        ].map(([x, z], i) => (
          <mesh key={i} castShadow position={[x, 2.75, z]}>
            <boxGeometry args={[0.1, 1.6, 0.1]} />
            <meshStandardMaterial color={DARK} roughness={0.6} metalness={0.3} />
          </mesh>
        ))}
        <mesh castShadow position={[0, 3.62, -1.05]}>
          <boxGeometry args={[2, 0.14, 2.3]} />
          <meshStandardMaterial color={ORANGE} roughness={0.5} metalness={0.2} />
        </mesh>
        <mesh position={[0, 2.8, -1.05]}>
          <boxGeometry args={[1.66, 1.4, 1.62]} />
          <meshStandardMaterial color={GLASS} transparent opacity={0.22} roughness={0.1} />
        </mesh>
        <mesh castShadow position={[0, 2.0, -1.3]}>
          <boxGeometry args={[0.8, 0.28, 0.7]} />
          <meshStandardMaterial color="#3a2a20" roughness={0.9} />
        </mesh>
        <mesh castShadow position={[0, 2.35, -1.62]}>
          <boxGeometry args={[0.8, 0.7, 0.14]} />
          <meshStandardMaterial color="#3a2a20" roughness={0.9} />
        </mesh>
        {/* steering wheel */}
        <mesh position={[0, 2.5, -0.55]} rotation={[-0.9, 0, 0]}>
          <torusGeometry args={[0.2, 0.025, 8, 16]} />
          <meshStandardMaterial color="#111" />
        </mesh>

        {/* rear fenders + drawbar */}
        {[-1.5, 1.5].map((x) => (
          <mesh key={x} castShadow position={[x, 2.45, -1.1]}>
            <boxGeometry args={[0.95, 0.1, 2.1]} />
            <meshStandardMaterial color={ORANGE} roughness={0.5} metalness={0.2} />
          </mesh>
        ))}
        <mesh castShadow position={[0, 0.95, -2.5]}>
          <boxGeometry args={[0.2, 0.2, 0.8]} />
          <meshStandardMaterial color="#222" metalness={0.6} />
        </mesh>
      </group>
    </group>
  );
}
