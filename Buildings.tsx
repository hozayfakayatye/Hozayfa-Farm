"use client";

import * as THREE from "three";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { LOCATIONS } from "@/lib/game";
import { PROFILE } from "@/lib/content";

const WOOD = "#6a4a2a";
const BRICK = "#c9a273";
const BRICK_DARK = "#a9845a";

/* ------------------------------------------------------------------ farm entrance */

export function Gate() {
  return (
    <group position={[0, 0, 52]}>
      {[-6, 6].map((x) => (
        <mesh key={x} castShadow position={[x, 3, 0]}>
          <boxGeometry args={[0.9, 6, 0.9]} />
          <meshStandardMaterial color={WOOD} roughness={1} />
        </mesh>
      ))}
      <mesh castShadow position={[0, 6.1, 0]}>
        <boxGeometry args={[13.2, 0.7, 0.9]} />
        <meshStandardMaterial color={WOOD} roughness={1} />
      </mesh>
      {[-6, 6].map((x) => (
        <mesh key={x} position={[x, 6.7, 0]} castShadow>
          <coneGeometry args={[0.8, 1, 4]} />
          <meshStandardMaterial color="#8c5a2c" />
        </mesh>
      ))}
      {/* the sign: real DOM text placed in 3D so it stays crisp and readable */}
      <Html transform position={[0, 7.7, 0.1]} distanceFactor={9} zIndexRange={[10, 0]}>
        <div className="sign-board">{PROFILE.brand}</div>
      </Html>
      <mesh position={[0, 6.2, 0.5]}>
        <boxGeometry args={[0.05, 0.05, 0.05]} />
        <meshBasicMaterial visible={false} />
      </mesh>
      {/* rope fences either side */}
      {[-1, 1].map((s) => (
        <group key={s}>
          {[1, 2, 3, 4].map((i) => (
            <mesh key={i} castShadow position={[s * (6 + i * 3.4), 0.8, 0]}>
              <boxGeometry args={[0.2, 1.6, 0.2]} />
              <meshStandardMaterial color={WOOD} roughness={1} />
            </mesh>
          ))}
          <mesh position={[s * 13.8, 1.3, 0]}>
            <boxGeometry args={[14, 0.08, 0.08]} />
            <meshStandardMaterial color="#8c6a42" />
          </mesh>
          <mesh position={[s * 13.8, 0.8, 0]}>
            <boxGeometry args={[14, 0.08, 0.08]} />
            <meshStandardMaterial color="#8c6a42" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ farmer's house */

export function House() {
  // built facing +z, rotated so the door faces the road (+x)
  return (
    <group position={[-44, 0, 20]} rotation={[0, Math.PI / 2, 0]}>
      <mesh castShadow receiveShadow position={[0, 2.6, 0]}>
        <boxGeometry args={[13, 5.2, 9]} />
        <meshStandardMaterial color={BRICK} roughness={1} />
      </mesh>
      {/* flat roof with parapet */}
      <mesh castShadow position={[0, 5.35, 0]}>
        <boxGeometry args={[13.6, 0.35, 9.6]} />
        <meshStandardMaterial color={BRICK_DARK} roughness={1} />
      </mesh>
      {[
        [0, 5.8, 4.7, 13.6, 0.5, 0.25],
        [0, 5.8, -4.7, 13.6, 0.5, 0.25],
        [6.7, 5.8, 0, 0.25, 0.5, 9.6],
        [-6.7, 5.8, 0, 0.25, 0.5, 9.6],
      ].map((a, i) => (
        <mesh key={i} castShadow position={[a[0], a[1], a[2]]}>
          <boxGeometry args={[a[3], a[4], a[5]]} />
          <meshStandardMaterial color={BRICK_DARK} roughness={1} />
        </mesh>
      ))}
      {/* arched door */}
      <mesh position={[0, 1.7, 4.52]}>
        <boxGeometry args={[2.2, 3.4, 0.1]} />
        <meshStandardMaterial color="#3a2a1c" roughness={1} />
      </mesh>
      <mesh position={[0, 3.4, 4.52]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.1, 1.1, 0.1, 16, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color="#3a2a1c" roughness={1} />
      </mesh>
      {/* windows with blue shutters */}
      {[-4, 4].map((x) => (
        <group key={x} position={[x, 3, 4.52]}>
          <mesh>
            <boxGeometry args={[1.5, 1.6, 0.1]} />
            <meshStandardMaterial color="#27333a" roughness={0.6} />
          </mesh>
          {[-0.95, 0.95].map((sx) => (
            <mesh key={sx} position={[sx, 0, 0.06]}>
              <boxGeometry args={[0.5, 1.7, 0.08]} />
              <meshStandardMaterial color="#2f7f9a" roughness={0.8} />
            </mesh>
          ))}
        </group>
      ))}
      {/* porch awning of palm trunks + reeds */}
      <mesh castShadow position={[0, 3.9, 6.2]} rotation={[0.12, 0, 0]}>
        <boxGeometry args={[6, 0.14, 4]} />
        <meshStandardMaterial color="#b8924a" roughness={1} />
      </mesh>
      {[-2.8, 2.8].map((x) => (
        <mesh key={x} castShadow position={[x, 1.95, 7.9]}>
          <cylinderGeometry args={[0.14, 0.14, 3.9, 6]} />
          <meshStandardMaterial color={WOOD} />
        </mesh>
      ))}
      {/* clay jars + bench */}
      {[-4.2, -3.5, 4.3].map((x, i) => (
        <mesh key={i} castShadow position={[x, 0.55, 6.6]}>
          <sphereGeometry args={[0.55, 10, 10]} />
          <meshStandardMaterial color="#b9653a" roughness={0.9} />
        </mesh>
      ))}
      <mesh castShadow position={[3, 0.45, 6.2]}>
        <boxGeometry args={[2.2, 0.15, 0.7]} />
        <meshStandardMaterial color={WOOD} roughness={1} />
      </mesh>
      {/* dovecote tower */}
      <group position={[-8.4, 0, 7]}>
        <mesh castShadow position={[0, 3, 0]}>
          <cylinderGeometry args={[1.5, 2, 6, 10]} />
          <meshStandardMaterial color={BRICK} roughness={1} />
        </mesh>
        <mesh castShadow position={[0, 6.7, 0]}>
          <coneGeometry args={[1.9, 1.8, 10]} />
          <meshStandardMaterial color={BRICK_DARK} roughness={1} />
        </mesh>
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ greenhouse */

export function Greenhouse() {
  const GLASS = (
    <meshStandardMaterial color="#bfe3e6" transparent opacity={0.2} roughness={0.05} metalness={0.1} side={THREE.DoubleSide} depthWrite={false} />
  );
  const FRAME = <meshStandardMaterial color="#e6e9ea" roughness={0.5} metalness={0.5} />;
  return (
    <group position={[44, 0, 20]} rotation={[0, -Math.PI / 2, 0]}>
      <mesh position={[0, 0.25, 0]} receiveShadow>
        <boxGeometry args={[12.4, 0.5, 18.4]} />
        <meshStandardMaterial color="#8a8d8f" roughness={1} />
      </mesh>
      {/* walls */}
      <mesh position={[0, 2.5, 0]}>
        <boxGeometry args={[12, 4.5, 18]} />
        {GLASS}
      </mesh>
      {/* gabled roof (two panes) */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 3.1, 5.6, 0]} rotation={[0, 0, -s * 0.42]}>
          <boxGeometry args={[6.9, 0.08, 18]} />
          {GLASS}
        </mesh>
      ))}
      {/* frame ribs */}
      {[-9, -6, -3, 0, 3, 6, 9].map((z) => (
        <group key={z} position={[0, 0, z]}>
          {[-6, 6].map((x) => (
            <mesh key={x} castShadow position={[x, 2.5, 0]}>
              <boxGeometry args={[0.12, 4.5, 0.12]} />
              {FRAME}
            </mesh>
          ))}
          {[-1, 1].map((s) => (
            <mesh key={s} castShadow position={[s * 3.1, 5.6, 0]} rotation={[0, 0, -s * 0.42]}>
              <boxGeometry args={[6.9, 0.12, 0.12]} />
              {FRAME}
            </mesh>
          ))}
        </group>
      ))}
      <mesh castShadow position={[0, 6.6, 0]}>
        <boxGeometry args={[0.2, 0.2, 18]} />
        {FRAME}
      </mesh>
      {/* inside: growing tables with plants */}
      {[-3.4, 0, 3.4].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh castShadow position={[0, 1.1, 0]}>
            <boxGeometry args={[1.8, 0.2, 15]} />
            <meshStandardMaterial color="#6a4a2a" roughness={1} />
          </mesh>
          {Array.from({ length: 10 }).map((_, i) => (
            <mesh key={i} position={[0, 1.7, -6.5 + i * 1.45]}>
              <sphereGeometry args={[0.5, 8, 8]} />
              <meshStandardMaterial color={i % 3 === 0 ? "#d94a3a" : "#4f9a38"} roughness={0.9} flatShading />
            </mesh>
          ))}
        </group>
      ))}
      <pointLight position={[0, 4, 0]} intensity={8} distance={14} color="#ffe2a8" />
    </group>
  );
}

/* ------------------------------------------------------------------ water wheel (sakia) */

export function WaterWheel() {
  const wheel = useRef<THREE.Group>(null!);
  useFrame((_, dt) => {
    wheel.current.rotation.z -= Math.min(dt, 0.05) * 0.55;
  });
  return (
    <group position={[50, 0, -64.5]}>
      {/* A-frame supports */}
      {[-1.6, 1.6].map((z) => (
        <group key={z} position={[0, 0, z]}>
          {[-1, 1].map((s) => (
            <mesh key={s} castShadow position={[s * 1.2, 3.2, 0]} rotation={[0, 0, -s * 0.3]}>
              <boxGeometry args={[0.3, 6.6, 0.3]} />
              <meshStandardMaterial color={WOOD} roughness={1} />
            </mesh>
          ))}
        </group>
      ))}
      <group ref={wheel} position={[0, 5.4, 0]}>
        {[-1.2, 1.2].map((z) => (
          <mesh key={z} castShadow position={[0, 0, z]}>
            <torusGeometry args={[4.4, 0.16, 8, 28]} />
            <meshStandardMaterial color="#7a5a3a" roughness={1} />
          </mesh>
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh key={i} castShadow rotation={[0, 0, (i / 8) * Math.PI]}>
            <boxGeometry args={[8.8, 0.14, 2.6]} />
            <meshStandardMaterial color="#8a6a3f" roughness={1} />
          </mesh>
        ))}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <mesh key={i} castShadow position={[Math.cos(a) * 4.4, Math.sin(a) * 4.4, 0]} rotation={[0, 0, a]}>
              <boxGeometry args={[0.7, 0.5, 2.5]} />
              <meshStandardMaterial color="#b9653a" roughness={0.9} />
            </mesh>
          );
        })}
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.35, 0.35, 3.6, 10]} />
          <meshStandardMaterial color="#4a3320" roughness={1} />
        </mesh>
      </group>
      {/* flume carrying lifted water into the field */}
      <mesh castShadow position={[-2.2, 7.6, 0]} rotation={[0, 0, 0.08]}>
        <boxGeometry args={[5.5, 0.35, 1.2]} />
        <meshStandardMaterial color="#8a6a3f" roughness={1} />
      </mesh>
      <mesh position={[-2.2, 7.82, 0]}>
        <boxGeometry args={[5.3, 0.06, 0.9]} />
        <meshStandardMaterial color="#2c7da0" roughness={0.1} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ village market */

const AWNINGS = ["#c8452f", "#e0a12e", "#2e7d8f", "#7a3f8a", "#4d8a3a"];
const STALLS: [number, number, number][] = [
  [-52, -50, 0.4],
  [-46, -53, 0.0],
  [-40, -50, -0.4],
  [-54, -42, 0.9],
  [-38, -42, -0.9],
];

function Stall({ x, z, ry, i }: { x: number; z: number; ry: number; i: number }) {
  const c = AWNINGS[i % AWNINGS.length];
  return (
    <group position={[x, 0, z]} rotation={[0, ry, 0]}>
      {[
        [-1.8, -1.2],
        [1.8, -1.2],
        [-1.8, 1.2],
        [1.8, 1.2],
      ].map(([px, pz], k) => (
        <mesh key={k} castShadow position={[px, 1.7, pz]}>
          <cylinderGeometry args={[0.08, 0.08, 3.4, 6]} />
          <meshStandardMaterial color={WOOD} />
        </mesh>
      ))}
      {/* striped canopy */}
      {Array.from({ length: 6 }).map((_, k) => (
        <mesh key={k} castShadow position={[-1.5 + k * 0.6, 3.5, 0]} rotation={[0.16, 0, 0]}>
          <boxGeometry args={[0.6, 0.08, 3.1]} />
          <meshStandardMaterial color={k % 2 ? "#f3e7cf" : c} roughness={0.9} />
        </mesh>
      ))}
      {/* counter */}
      <mesh castShadow receiveShadow position={[0, 0.95, 0.9]}>
        <boxGeometry args={[3.4, 0.14, 1.2]} />
        <meshStandardMaterial color="#8a6a3f" roughness={1} />
      </mesh>
      <mesh castShadow position={[0, 0.5, 0.9]}>
        <boxGeometry args={[3.2, 0.9, 1]} />
        <meshStandardMaterial color="#6a4a2a" roughness={1} />
      </mesh>
      {/* goods */}
      {Array.from({ length: 7 }).map((_, k) => (
        <mesh key={k} castShadow position={[-1.3 + k * 0.43, 1.18, 0.9 + ((k % 2) - 0.5) * 0.3]}>
          <sphereGeometry args={[0.2, 8, 8]} />
          <meshStandardMaterial color={["#d9482e", "#e8a12b", "#7ba33d", "#9b3a7a"][(k + i) % 4]} roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 3, 1.2]}>
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshStandardMaterial color="#ffd27a" emissive="#ffb347" emissiveIntensity={1.4} />
      </mesh>
    </group>
  );
}

export function Market() {
  return (
    <group>
      {STALLS.map(([x, z, ry], i) => (
        <Stall key={i} x={x} z={z} ry={ry} i={i} />
      ))}
      {/* carpet + crates + sacks in the middle */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-46, 0.06, -46]} receiveShadow>
        <planeGeometry args={[7, 5]} />
        <meshStandardMaterial color="#8c2f2f" roughness={1} />
      </mesh>
      {[
        [-44, -44],
        [-48, -47.5],
        [-43, -48],
      ].map(([x, z], i) => (
        <mesh key={i} castShadow position={[x, 0.45, z]} rotation={[0, i, 0]}>
          <boxGeometry args={[1, 0.9, 1]} />
          <meshStandardMaterial color="#9a7a4a" roughness={1} />
        </mesh>
      ))}
      {[
        [-49, -44],
        [-42, -46],
      ].map(([x, z], i) => (
        <mesh key={i} castShadow position={[x, 0.55, z]}>
          <sphereGeometry args={[0.65, 8, 8]} />
          <meshStandardMaterial color="#d9c59a" roughness={1} />
        </mesh>
      ))}
      <pointLight position={[-46, 4, -46]} intensity={10} distance={18} color="#ffcf8a" />
    </group>
  );
}

/* ------------------------------------------------------------------ labels */

export function LocationLabels() {
  return (
    <group>
      {LOCATIONS.filter((l) => l.id !== "entrance").map((l) => (
        <Html key={l.id} position={[l.x, 11, l.z]} center distanceFactor={34} zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}>
          <div className="loc-label">{l.name}</div>
        </Html>
      ))}
    </group>
  );
}
