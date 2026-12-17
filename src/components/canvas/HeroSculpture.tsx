"use client";

import { heroFragmentShader, heroVertexShader } from "@/shaders/heroShader";
import { useSceneStore } from "@/store/use-scene-store";
import { useFrame } from "@react-three/fiber";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const LIGHT_BASE = new THREE.Color("#cfd7cf");
const LIGHT_RIDGE = new THREE.Color("#3c6e58");
const LIGHT_RIM = new THREE.Color("#7eb530");

const DARK_BASE = new THREE.Color("#141b17");
const DARK_RIDGE = new THREE.Color("#3b6e59");
const DARK_RIM = new THREE.Color("#b8e968");

export default function HeroSculpture() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const geometry = useMemo(
    () => new THREE.TorusKnotGeometry(1.12, 0.34, 176, 36, 2, 3),
    []
  );

  const initialUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uVelocity: { value: 0 },
      uThemeMix: { value: 0 },
      uColorBase: { value: LIGHT_BASE.clone() },
      uColorRidge: { value: LIGHT_RIDGE.clone() },
      uColorRim: { value: LIGHT_RIM.clone() },
    }),
    []
  );

  useEffect(() => {
    const mat = materialRef.current;
    return () => {
      geometry.dispose();
      mat?.dispose();
    };
  }, [geometry]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const { pointer, scrollProgress, scrollVelocity } =
      useSceneStore.getState();

    const mat = materialRef.current;
    if (mat) {
      const u = mat.uniforms;
      u.uTime.value += delta;
      u.uPointer.value.x = THREE.MathUtils.damp(
        u.uPointer.value.x,
        pointer.x,
        5.5,
        delta
      );
      u.uPointer.value.y = THREE.MathUtils.damp(
        u.uPointer.value.y,
        pointer.y,
        5.5,
        delta
      );
      u.uScroll.value = THREE.MathUtils.damp(
        u.uScroll.value,
        scrollProgress,
        5,
        delta
      );
      u.uVelocity.value = THREE.MathUtils.damp(
        u.uVelocity.value,
        scrollVelocity,
        4,
        delta
      );

      const targetMix = isDark ? 1 : 0;
      u.uThemeMix.value = THREE.MathUtils.damp(
        u.uThemeMix.value,
        targetMix,
        6,
        delta
      );

      const mixVal = u.uThemeMix.value;
      u.uColorBase.value.lerpColors(LIGHT_BASE, DARK_BASE, mixVal);
      u.uColorRidge.value.lerpColors(LIGHT_RIDGE, DARK_RIDGE, mixVal);
      u.uColorRim.value.lerpColors(LIGHT_RIM, DARK_RIM, mixVal);
    }

    const mesh = meshRef.current;
    if (mesh && materialRef.current) {
      const elapsed = materialRef.current.uniforms.uTime.value as number;
      mesh.rotation.y = THREE.MathUtils.damp(
        mesh.rotation.y,
        elapsed * 0.14 + pointer.x * 0.45 + scrollProgress * 1.4,
        4.5,
        delta
      );
      mesh.rotation.x = THREE.MathUtils.damp(
        mesh.rotation.x,
        -0.2 + pointer.y * 0.28 + scrollProgress * 0.4,
        4.5,
        delta
      );
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <shaderMaterial
        ref={materialRef}
        uniforms={initialUniforms}
        vertexShader={heroVertexShader}
        fragmentShader={heroFragmentShader}
      />
    </mesh>
  );
}
