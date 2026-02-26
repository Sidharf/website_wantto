"use client";

import React from "react";

export default function Base() {
  return (
    <group position={[0, -1.85, 0]}>
      {/* Main base cylinder */}
      <mesh>
        <cylinderGeometry args={[1.4, 1.6, 0.6, 32]} />
        <meshStandardMaterial
          color="#3E2723"
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* Gold rim at top - horizontal ring */}
      <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.4, 0.04, 12, 48]} />
        <meshStandardMaterial
          color="#FFD54F"
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      {/* Gold rim at bottom - horizontal ring */}
      <mesh position={[0, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.6, 0.04, 12, 48]} />
        <meshStandardMaterial
          color="#FFD54F"
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      {/* Snow ground inside globe */}
      <mesh position={[0, 0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.35, 48]} />
        <meshStandardMaterial color="#f0f5ff" roughness={0.9} />
      </mesh>
    </group>
  );
}
