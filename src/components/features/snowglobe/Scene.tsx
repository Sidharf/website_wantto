"use client";

import React, { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import * as THREE from "three";
import GlassGlobe from "./GlassGlobe";
import SnowParticles from "./SnowParticles";
import Family from "./Family";
import Base from "./Base";

function SceneContent() {
  const [familyPositions, setFamilyPositions] = useState<THREE.Vector3[]>([]);

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 8, 5]} intensity={1.2} color="#fff5e1" />
      <pointLight position={[-3, 4, -3]} intensity={0.6} color="#b3e5fc" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.4}
        penumbra={0.5}
        intensity={0.8}
        color="#ffe0b2"
      />

      <group position={[0, 0.3, 0]}>
        <GlassGlobe />
        <SnowParticles familyPositions={familyPositions} />
        <Family onPositionsReady={setFamilyPositions} />

        {/* Small Christmas tree */}
        <group position={[0.7, -1.0, -0.3]}>
          <mesh position={[0, 0.35, 0]}>
            <coneGeometry args={[0.25, 0.5, 8]} />
            <meshStandardMaterial color="#1B5E20" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.1, 0]}>
            <coneGeometry args={[0.3, 0.45, 8]} />
            <meshStandardMaterial color="#2E7D32" roughness={0.7} />
          </mesh>
          <mesh position={[0, -0.12, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.15, 8]} />
            <meshStandardMaterial color="#4E342E" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.62, 0]}>
            <octahedronGeometry args={[0.06]} />
            <meshStandardMaterial
              color="#FFD54F"
              emissive="#FFD54F"
              emissiveIntensity={0.5}
            />
          </mesh>
        </group>

        {/* Small gift boxes */}
        <mesh position={[-0.6, -1.55, 0.3]}>
          <boxGeometry args={[0.15, 0.15, 0.15]} />
          <meshStandardMaterial color="#E53935" roughness={0.5} />
        </mesh>
        <mesh position={[-0.45, -1.55, 0.45]}>
          <boxGeometry args={[0.12, 0.1, 0.12]} />
          <meshStandardMaterial color="#8B6DFF" roughness={0.5} />
        </mesh>
      </group>

      <Base />

      <Environment preset="studio" />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 3.5}
        maxPolarAngle={Math.PI / 2.2}
      />
    </>
  );
}

export default function SnowGlobeScene() {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <Canvas
        camera={{ position: [0, 0.3, 8.5], fov: 30 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
