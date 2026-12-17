"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor, Sky } from "@react-three/drei";
import { useStore } from "@/lib/store";
import { tractor } from "@/lib/game";
import { Tractor } from "./Tractor";
import { Driver } from "./Driver";
import { CameraRig } from "./CameraRig";
import { Bridge, Canal, Fence, Fields, Grass, Ground, Haystacks, Palms } from "./Nature";
import { Gate, Greenhouse, House, LocationLabels, Market, WaterWheel } from "./Buildings";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";

/** Keeps the sun's shadow box centred on the tractor so shadows stay crisp where you are. */
function Sun({ mapSize }: { mapSize: number }) {
  const light = useRef<THREE.DirectionalLight>(null!);
  useFrame(() => {
    const l = light.current;
    l.position.set(tractor.x + 38, 60, tractor.z + 26);
    l.target.position.set(tractor.x, 0, tractor.z);
    l.target.updateMatrixWorld();
  });
  return (
    <directionalLight
      ref={light}
      castShadow
      intensity={2.6}
      color="#ffe3b3"
      shadow-mapSize={[mapSize, mapSize]}
      shadow-camera-near={1}
      shadow-camera-far={160}
      shadow-camera-left={-45}
      shadow-camera-right={45}
      shadow-camera-top={45}
      shadow-camera-bottom={-45}
      shadow-bias={-0.0004}
      shadow-normalBias={0.04}
    />
  );
}

export default function Scene() {
  const setReady = useStore((s) => s.setReady);
  const [dpr, setDpr] = useState(1.5);
  const small = typeof window !== "undefined" && window.innerWidth < 800;

  return (
    <Canvas
      shadows
      dpr={[1, dpr]}
      camera={{ fov: 48, near: 0.2, far: 420, position: [0, 60, 120] }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={() => setReady()}
      role="img"
      aria-label="Interactive 3D Egyptian farm. Use the on-screen menu to open any portfolio section directly."
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <AdaptiveDpr pixelated />

      <color attach="background" args={["#e8d9b5"]} />
      <fog attach="fog" args={["#ead9b0", 70, 260]} />
      <Sky sunPosition={[60, 22, -30]} turbidity={7} rayleigh={1.6} mieCoefficient={0.006} mieDirectionalG={0.85} />
      <hemisphereLight args={["#cfe6ff", "#8a7650", 0.85]} />
      <Sun mapSize={small ? 1024 : 2048} />

      <Ground />
      <Fields />
      <Grass />
      <Canal />
      <Bridge />
      <Palms />
      <Haystacks />
      <Fence />
      <Gate />
      <House />
      <Greenhouse />
      <WaterWheel />
      <Market />
      <LocationLabels />

      <Driver />
      <Tractor />
      <CameraRig />
    </Canvas>
  );
}
