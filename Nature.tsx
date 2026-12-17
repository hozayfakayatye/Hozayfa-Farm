"use client";

import * as THREE from "three";
import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Detailed } from "@react-three/drei";
import { CANAL_HALF_WIDTH, CANAL_Z, rng } from "@/lib/game";

/* ------------------------------------------------------------------ ground & roads */

function Road({ from, to, w = 6 }: { from: [number, number]; to: [number, number]; w?: number }) {
  const dx = to[0] - from[0];
  const dz = to[1] - from[1];
  const len = Math.hypot(dx, dz);
  return (
    <mesh
      receiveShadow
      position={[(from[0] + to[0]) / 2, 0.03, (from[1] + to[1]) / 2]}
      rotation={[-Math.PI / 2, 0, -Math.atan2(dz, dx)]}
    >
      <planeGeometry args={[len, w]} />
      <meshStandardMaterial color="#b58f5e" roughness={1} />
    </mesh>
  );
}

export function Ground() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[420, 420]} />
        <meshStandardMaterial color="#9bb15f" roughness={1} />
      </mesh>
      {/* sandy desert rim */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <ringGeometry args={[118, 260, 48]} />
        <meshStandardMaterial color="#d8bf8a" roughness={1} />
      </mesh>
      {/* dirt roads */}
      <Road from={[0, 78]} to={[0, -72]} />
      <Road from={[-36, 20]} to={[36, 20]} w={5} />
      <Road from={[0, -46]} to={[-38, -46]} w={5} />
      <Road from={[0, -58]} to={[44, -58]} w={5} />
      {/* darker worn track down the middle of roads */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 3]} receiveShadow>
        <planeGeometry args={[1.6, 150]} />
        <meshStandardMaterial color="#a07e50" roughness={1} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ instanced helpers */

interface Inst {
  p: [number, number, number];
  s: [number, number, number];
  ry: number;
  color: string;
}

function Instances({
  items,
  children,
  castShadow = false,
}: {
  items: Inst[];
  children: React.ReactNode;
  castShadow?: boolean;
}) {
  const ref = useRef<THREE.InstancedMesh>(null!);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const p = new THREE.Vector3();
    const s = new THREE.Vector3();
    const c = new THREE.Color();
    items.forEach((it, i) => {
      p.set(...it.p);
      s.set(...it.s);
      q.setFromEuler(e.set(0, it.ry, 0));
      m.compose(p, q, s);
      ref.current.setMatrixAt(i, m);
      ref.current.setColorAt(i, c.set(it.color));
    });
    ref.current.instanceMatrix.needsUpdate = true;
    if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true;
  }, [items]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, items.length]} frustumCulled={false} castShadow={castShadow}>
      {children}
    </instancedMesh>
  );
}

/* ------------------------------------------------------------------ crops */

function FieldPatch({ cx, cz, w, d, soil }: { cx: number; cz: number; w: number; d: number; soil: string }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[cx, 0.045, cz]} receiveShadow>
      <planeGeometry args={[w, d]} />
      <meshStandardMaterial color={soil} roughness={1} />
    </mesh>
  );
}

export function Fields() {
  const { corn, wheat, rowsMesh } = useMemo(() => {
    const r = rng(7);
    const corn: Inst[] = [];
    const wheat: Inst[] = [];
    const greens = ["#4f8a2e", "#5c9a35", "#477c2a", "#66a63c"];
    const golds = ["#d9b04a", "#cfa43e", "#e2bc58"];
    // left field = corn, right field = wheat
    for (let row = 0; row < 9; row++) {
      for (let i = 0; i < 12; i++) {
        const x = -33 + i * 2.2 + (r() - 0.5) * 0.4;
        const z = -37 + row * 2.4 + (r() - 0.5) * 0.3;
        corn.push({ p: [x, 0.95, z], s: [0.55 + r() * 0.15, 1.7 + r() * 0.5, 0.55 + r() * 0.15], ry: r() * 3, color: greens[(r() * greens.length) | 0] });
      }
    }
    for (let row = 0; row < 10; row++) {
      for (let i = 0; i < 28; i++) {
        const x = 8 + i * 0.95 + (r() - 0.5) * 0.2;
        const z = -37 + row * 2.2 + (r() - 0.5) * 0.2;
        wheat.push({ p: [x, 0.5, z], s: [0.18, 1.0 + r() * 0.3, 0.18], ry: r() * 3, color: golds[(r() * golds.length) | 0] });
      }
    }
    // furrow stripes
    const rowsMesh: Inst[] = [];
    for (let row = 0; row < 9; row++) rowsMesh.push({ p: [-20, 0.06, -37 + row * 2.4], s: [27, 0.05, 0.7], ry: 0, color: "#4b3320" });
    return { corn, wheat, rowsMesh };
  }, []);

  return (
    <group>
      <FieldPatch cx={-20} cz={-26} w={29} d={25} soil="#6b4a2e" />
      <FieldPatch cx={22} cz={-26} w={29} d={25} soil="#7a5a36" />
      <Instances items={rowsMesh}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={1} />
      </Instances>
      <Instances items={corn}>
        <coneGeometry args={[0.55, 1.9, 5]} />
        <meshStandardMaterial roughness={0.9} flatShading />
      </Instances>
      <Instances items={wheat}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.9} />
      </Instances>
    </group>
  );
}

/* ------------------------------------------------------------------ grass tufts */

export function Grass() {
  const items = useMemo(() => {
    const r = rng(21);
    const out: Inst[] = [];
    const cols = ["#7fa047", "#86a94c", "#6f9440", "#93b255"];
    let guard = 0;
    while (out.length < 500 && guard++ < 4000) {
      const x = (r() - 0.5) * 180;
      const z = (r() - 0.5) * 180;
      if (Math.abs(x) < 5) continue; // keep the main road clear
      if (Math.abs(z - CANAL_Z) < 6) continue;
      if (x > -36 && x < 38 && z > -38 && z < -13) continue; // fields
      const h = 0.35 + r() * 0.5;
      out.push({ p: [x, h / 2, z], s: [0.25, h, 0.25], ry: r() * 3, color: cols[(r() * cols.length) | 0] });
    }
    return out;
  }, []);
  return (
    <Instances items={items}>
      <coneGeometry args={[1, 1, 4]} />
      <meshStandardMaterial roughness={1} flatShading />
    </Instances>
  );
}

/* ------------------------------------------------------------------ palms (with LOD) */

function PalmHigh({ lean }: { lean: number }) {
  const fronds = 9;
  return (
    <group rotation={[0, 0, lean]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} castShadow position={[0, 1.4 + i * 2.6, 0]} rotation={[0, 0, -lean * 0.4]}>
          <cylinderGeometry args={[0.32 - i * 0.045, 0.38 - i * 0.045, 2.8, 8]} />
          <meshStandardMaterial color="#7a5a3a" roughness={1} />
        </mesh>
      ))}
      <group position={[0, 8, 0]}>
        {Array.from({ length: fronds }).map((_, i) => {
          const a = (i / fronds) * Math.PI * 2;
          return (
            <group key={i} rotation={[0, a, 0]}>
              <mesh castShadow position={[2.1, -0.4, 0]} rotation={[0, 0, -0.55]}>
                <boxGeometry args={[4.6, 0.08, 0.9]} />
                <meshStandardMaterial color="#3f7d34" roughness={0.9} side={THREE.DoubleSide} />
              </mesh>
            </group>
          );
        })}
        <mesh position={[0.15, -0.5, 0.15]}>
          <sphereGeometry args={[0.35, 8, 8]} />
          <meshStandardMaterial color="#8c5a2c" roughness={0.9} />
        </mesh>
      </group>
    </group>
  );
}

function PalmLow({ lean }: { lean: number }) {
  return (
    <group rotation={[0, 0, lean]}>
      <mesh position={[0, 4, 0]}>
        <cylinderGeometry args={[0.28, 0.4, 8, 5]} />
        <meshStandardMaterial color="#7a5a3a" roughness={1} />
      </mesh>
      <mesh position={[0, 8.2, 0]}>
        <coneGeometry args={[3.2, 2, 6]} />
        <meshStandardMaterial color="#3f7d34" roughness={1} flatShading />
      </mesh>
    </group>
  );
}

export function Palms() {
  const palms = useMemo(() => {
    const r = rng(3);
    const out: { x: number; z: number; lean: number; s: number }[] = [];
    const add = (x: number, z: number) => out.push({ x, z, lean: (r() - 0.5) * 0.14, s: 0.85 + r() * 0.4 });
    for (let i = 0; i < 9; i++) add(-62 + i * 15.5, CANAL_Z + (i % 2 ? 7 : -7)); // along the canal
    for (let i = 0; i < 6; i++) add(-12 - (i % 2) * 3, 74 - i * 22 + r() * 4); // along the road (west)
    for (let i = 0; i < 6; i++) add(12 + (i % 2) * 3, 72 - i * 22 + r() * 4); // along the road (east)
    for (let i = 0; i < 7; i++) add(-78 + r() * 6, 60 - i * 22 + r() * 6);
    for (let i = 0; i < 7; i++) add(78 + r() * 6, 60 - i * 22 + r() * 6);
    add(-30, 34);
    add(32, 36);
    add(-58, 8);
    add(60, 6);
    return out.filter((p) => Math.abs(p.x) > 9 || Math.abs(p.z - CANAL_Z) > 8);
  }, []);
  return (
    <group>
      {palms.map((p, i) => (
        <group key={i} position={[p.x, 0, p.z]} scale={p.s} rotation={[0, i * 1.7, 0]}>
          <Detailed distances={[0, 75]}>
            <PalmHigh lean={p.lean} />
            <PalmLow lean={p.lean} />
          </Detailed>
        </group>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ irrigation canal */

export function Canal() {
  const streaks = useRef<THREE.Group>(null!);
  const seeds = useMemo(() => {
    const r = rng(11);
    return Array.from({ length: 22 }, () => ({ x: (r() - 0.5) * 190, z: (r() - 0.5) * 4.6, l: 2 + r() * 4, v: 1.2 + r() * 1.2 }));
  }, []);

  useFrame((_, dt) => {
    streaks.current.children.forEach((c, i) => {
      c.position.x += seeds[i].v * Math.min(dt, 0.05);
      if (c.position.x > 95) c.position.x = -95;
    });
  });

  const W = CANAL_HALF_WIDTH * 2;
  return (
    <group position={[0, 0, CANAL_Z]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
        <planeGeometry args={[200, W]} />
        <meshStandardMaterial color="#2c7da0" roughness={0.12} metalness={0.25} transparent opacity={0.9} />
      </mesh>
      <group ref={streaks} position={[0, 0.13, 0]}>
        {seeds.map((s, i) => (
          <mesh key={i} position={[s.x, 0, s.z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[s.l, 0.12]} />
            <meshBasicMaterial color="#cfeefa" transparent opacity={0.45} />
          </mesh>
        ))}
      </group>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[0, 0.2, side * (CANAL_HALF_WIDTH + 0.7)]} receiveShadow castShadow>
          <boxGeometry args={[200, 0.7, 1.4]} />
          <meshStandardMaterial color="#8a6a45" roughness={1} />
        </mesh>
      ))}
      {/* reeds on the banks */}
      {seeds.slice(0, 14).map((s, i) => (
        <mesh key={i} position={[s.x * 0.95, 0.9, (i % 2 ? 1 : -1) * (CANAL_HALF_WIDTH + 1.6)]}>
          <coneGeometry args={[0.18, 1.8, 4]} />
          <meshStandardMaterial color="#6f9a3c" flatShading />
        </mesh>
      ))}
    </group>
  );
}

export function Bridge() {
  return (
    <group position={[0, 0, CANAL_Z]}>
      <mesh castShadow receiveShadow position={[0, 0.55, 0]}>
        <boxGeometry args={[7.6, 0.32, 10.4]} />
        <meshStandardMaterial color="#8b6238" roughness={1} />
      </mesh>
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh key={i} position={[0, 0.74, -4.4 + i * 1.1]}>
          <boxGeometry args={[7.2, 0.04, 0.08]} />
          <meshStandardMaterial color="#5a3d20" />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 3.7, 0, 0]}>
          <mesh castShadow position={[0, 1.35, 0]}>
            <boxGeometry args={[0.14, 0.14, 10.4]} />
            <meshStandardMaterial color="#6d4a28" roughness={1} />
          </mesh>
          {[-5, -2.5, 0, 2.5, 5].map((z) => (
            <mesh key={z} castShadow position={[0, 0.95, z]}>
              <boxGeometry args={[0.16, 0.9, 0.16]} />
              <meshStandardMaterial color="#6d4a28" roughness={1} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ small details */

export function Haystacks() {
  const spots: [number, number][] = [
    [-30, 38],
    [-26, 42],
    [64, -10],
    [68, -4],
    [-70, -20],
  ];
  return (
    <group>
      {spots.map(([x, z], i) => (
        <mesh key={i} castShadow receiveShadow position={[x, 1.1, z]}>
          <cylinderGeometry args={[0.9, 1.7, 2.2, 10]} />
          <meshStandardMaterial color="#d6b657" roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

export function Fence() {
  const posts = useMemo(() => {
    const out: [number, number][] = [];
    for (let x = -88; x <= 88; x += 4) {
      out.push([x, 86]);
    }
    return out.filter(([x]) => Math.abs(x) > 6);
  }, []);
  return (
    <group>
      {posts.map(([x, z], i) => (
        <mesh key={i} castShadow position={[x, 0.7, z]}>
          <boxGeometry args={[0.2, 1.4, 0.2]} />
          <meshStandardMaterial color="#6a4a2a" roughness={1} />
        </mesh>
      ))}
      <mesh position={[-47, 1, 86]}>
        <boxGeometry args={[82, 0.1, 0.1]} />
        <meshStandardMaterial color="#7a5a3a" />
      </mesh>
      <mesh position={[47, 1, 86]}>
        <boxGeometry args={[82, 0.1, 0.1]} />
        <meshStandardMaterial color="#7a5a3a" />
      </mesh>
    </group>
  );
}
