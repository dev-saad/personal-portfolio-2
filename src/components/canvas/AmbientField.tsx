"use client";

import { useSceneStore } from "@/store/use-scene-store";
import { useFrame } from "@react-three/fiber";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const PARTICLE_COUNT = 180;

export default function AmbientField() {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const t = i / PARTICLE_COUNT;
      const inclination = Math.acos(1 - 2 * t);
      const azimuth = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.6 + (i % 5) * 0.35;

      positions[i * 3] = radius * Math.sin(inclination) * Math.cos(azimuth);
      positions[i * 3 + 1] = radius * Math.sin(inclination) * Math.sin(azimuth);
      positions[i * 3 + 2] = radius * Math.cos(inclination);
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => {
    const mat = materialRef.current;
    return () => {
      geometry.dispose();
      mat?.dispose();
    };
  }, [geometry]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const { scrollProgress, pointer } = useSceneStore.getState();
    const pts = pointsRef.current;
    if (pts) {
      pts.rotation.y += delta * 0.05;
      pts.rotation.x = THREE.MathUtils.damp(
        pts.rotation.x,
        pointer.y * 0.12 + scrollProgress * 0.6,
        3.5,
        delta
      );
    }
    const mat = materialRef.current;
    if (mat) {
      mat.color.set(isDark ? "#9bd4b4" : "#567d6c");
      mat.opacity = isDark ? 0.5 : 0.35;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        ref={materialRef}
        size={0.028}
        transparent
        opacity={0.35}
        depthWrite={false}
        color="#567d6c"
      />
    </points>
  );
}
