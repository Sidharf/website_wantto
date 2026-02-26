"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 500;
const GLOBE_RADIUS = 2.0;
const FALL_SPEED = 0.006;
const DRIFT_STRENGTH = 0.004;
const MELT_RADIUS = 0.6;
const MELT_RATE = 0.25;

interface SnowParticlesProps {
  familyPositions: THREE.Vector3[];
}

export default function SnowParticles({ familyPositions }: SnowParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const velocitiesRef = useRef<Float32Array | null>(null);

  const { positions, opacities, sizes, velocities } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const op = new Float32Array(PARTICLE_COUNT);
    const sz = new Float32Array(PARTICLE_COUNT);
    const vel = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = Math.random() * GLOBE_RADIUS * 0.9;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = Math.abs(r * Math.cos(phi));
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      op[i] = Math.random() * 0.3 + 0.3;
      sz[i] = Math.random() * 2 + 1;

      vel[i * 3] = (Math.random() - 0.5) * DRIFT_STRENGTH;
      vel[i * 3 + 1] = -(Math.random() * FALL_SPEED + FALL_SPEED * 0.5);
      vel[i * 3 + 2] = (Math.random() - 0.5) * DRIFT_STRENGTH;
    }
    return { positions: pos, opacities: op, velocities: vel, sizes: sz };
  }, []);

  useEffect(() => {
    velocitiesRef.current = velocities;
  }, [velocities]);

  useEffect(() => {
    if (!pointsRef.current) return;
    const geo = pointsRef.current.geometry;

    const posAttr = new THREE.BufferAttribute(positions, 3);
    const opAttr = new THREE.BufferAttribute(opacities, 1);
    const szAttr = new THREE.BufferAttribute(sizes, 1);

    geo.setAttribute("position", posAttr);
    geo.setAttribute("opacity", opAttr);
    geo.setAttribute("size", szAttr);
  }, [positions, opacities, sizes]);

  useFrame((_, delta) => {
    if (!pointsRef.current || !velocitiesRef.current) return;
    const geo = pointsRef.current.geometry;
    const posAttr = geo.getAttribute("position") as THREE.BufferAttribute;
    const opAttr = geo.getAttribute("opacity") as THREE.BufferAttribute;
    const szAttr = geo.getAttribute("size") as THREE.BufferAttribute;
    if (!posAttr || !opAttr || !szAttr) return;

    const posArr = posAttr.array as Float32Array;
    const opArr = opAttr.array as Float32Array;
    const szArr = szAttr.array as Float32Array;
    const vel = velocitiesRef.current;

    const tempVec = new THREE.Vector3();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const ix = i * 3;
      posArr[ix] += vel[ix] + (Math.random() - 0.5) * 0.001;
      posArr[ix + 1] += vel[ix + 1];
      posArr[ix + 2] += vel[ix + 2] + (Math.random() - 0.5) * 0.001;

      tempVec.set(posArr[ix], posArr[ix + 1], posArr[ix + 2]);
      const distFromCenter = tempVec.length();

      let nearFamily = false;
      for (const fp of familyPositions) {
        if (tempVec.distanceTo(fp) < MELT_RADIUS) {
          nearFamily = true;
          break;
        }
      }

      if (nearFamily) {
        opArr[i] -= MELT_RATE * delta;
        szArr[i] = Math.max(0, szArr[i] - 0.5 * delta);
      }

      if (
        posArr[ix + 1] < -GLOBE_RADIUS * 0.85 ||
        distFromCenter > GLOBE_RADIUS * 0.92 ||
        opArr[i] <= 0
      ) {
        const theta2 = Math.random() * Math.PI * 2;
        const r2 = Math.random() * GLOBE_RADIUS * 0.6;
        posArr[ix] = r2 * Math.cos(theta2);
        posArr[ix + 1] = GLOBE_RADIUS * (0.5 + Math.random() * 0.4);
        posArr[ix + 2] = r2 * Math.sin(theta2);
        opArr[i] = Math.random() * 0.3 + 0.3;
        szArr[i] = Math.random() * 2 + 1;
        vel[ix] = (Math.random() - 0.5) * DRIFT_STRENGTH;
        vel[ix + 1] = -(Math.random() * FALL_SPEED + FALL_SPEED * 0.5);
        vel[ix + 2] = (Math.random() - 0.5) * DRIFT_STRENGTH;
      }
    }

    posAttr.needsUpdate = true;
    opAttr.needsUpdate = true;
    szAttr.needsUpdate = true;
  });

  const snowMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {},
        vertexShader: `
          attribute float opacity;
          attribute float size;
          varying float vOpacity;
          void main() {
            vOpacity = opacity;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = size * (150.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          varying float vOpacity;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;
            float alpha = smoothstep(0.5, 0.2, d) * vOpacity;
            gl_FragColor = vec4(1.0, 1.0, 1.0, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
      }),
    []
  );

  return (
    <points ref={pointsRef} material={snowMaterial}>
      <bufferGeometry />
    </points>
  );
}
