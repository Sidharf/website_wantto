"use client";

import React from "react";

const GLOBE_RADIUS = 2.0;

export default function GlassGlobe() {
  return (
    <mesh>
      <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
      <meshPhysicalMaterial
        transmission={0.97}
        roughness={0.02}
        thickness={0.15}
        ior={1.45}
        clearcoat={1}
        clearcoatRoughness={0.02}
        envMapIntensity={2}
        transparent
        opacity={0.15}
        side={2} // DoubleSide
        color="#f0f8ff"
        depthWrite={false}
      />
    </mesh>
  );
}
