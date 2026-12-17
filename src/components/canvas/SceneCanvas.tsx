"use client";

import { useSceneStore } from "@/store/use-scene-store";
import { PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import AmbientField from "./AmbientField";
import HeroSculpture from "./HeroSculpture";

interface SceneCanvasProps {
  active: boolean;
  onContextLost: () => void;
}

export default function SceneCanvas({
  active,
  onContextLost,
}: SceneCanvasProps) {
  const [dpr, setDpr] = useState<[number, number]>([1, 2]);
  const [showParticles, setShowParticles] = useState(true);

  return (
    <Canvas
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 5.1], fov: 38, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        useSceneStore.getState().setWebglReady(true);
        gl.domElement.addEventListener("webglcontextlost", (event) => {
          event.preventDefault();
          useSceneStore.getState().setWebglReady(false);
          onContextLost();
        });
      }}
      className="h-full w-full"
    >
      <PerformanceMonitor
        onDecline={() => {
          setDpr([1, 1]);
          setShowParticles(false);
        }}
        onIncline={() => {
          setDpr([1, 2]);
          setShowParticles(true);
        }}
      />
      <Suspense fallback={null}>
        <HeroSculpture />
        {showParticles ? <AmbientField /> : null}
      </Suspense>
    </Canvas>
  );
}
