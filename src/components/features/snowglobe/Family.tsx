"use client";

import React from "react";
import * as THREE from "three";

interface PersonProps {
  position: [number, number, number];
  bodyColor: string;
  headColor?: string;
  scale?: number;
}

function Person({
  position,
  bodyColor,
  headColor = "#FFD5B8",
  scale = 1,
}: PersonProps) {
  return (
    <group position={position} scale={scale}>
      {/* Body - cone */}
      <mesh position={[0, 0.25, 0]}>
        <coneGeometry args={[0.22, 0.55, 12]} />
        <meshStandardMaterial color={bodyColor} roughness={0.6} />
      </mesh>

      {/* Head - sphere */}
      <mesh position={[0, 0.65, 0]}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial color={headColor} roughness={0.4} />
      </mesh>

      {/* Scarf */}
      <mesh position={[0, 0.48, 0]}>
        <torusGeometry args={[0.12, 0.03, 8, 16]} />
        <meshStandardMaterial
          color={bodyColor === "#C62828" ? "#1B5E20" : "#C62828"}
          roughness={0.5}
        />
      </mesh>
    </group>
  );
}

interface FamilyProps {
  onPositionsReady: (positions: THREE.Vector3[]) => void;
}

export default function Family({ onPositionsReady }: FamilyProps) {
  const positions: [number, number, number][] = [
    [-0.45, -1.25, 0.1],   // Parent left
    [0.45, -1.25, 0.1],    // Parent right
    [0, -1.35, 0.35],      // Child front
  ];

  React.useEffect(() => {
    onPositionsReady(positions.map((p) => new THREE.Vector3(...p)));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <group>
      <Person position={positions[0]} bodyColor="#C62828" scale={1.0} />
      <Person position={positions[1]} bodyColor="#1565C0" scale={1.0} />
      <Person position={positions[2]} bodyColor="#2E7D32" scale={0.75} />
    </group>
  );
}
