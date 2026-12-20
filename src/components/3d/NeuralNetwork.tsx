"use client";

import { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const NODE_COUNT = 150;
const CONNECTION_DISTANCE = 2.5;

// Generate positions outside of React render cycle
function generatePositions() {
  const pos = new Float32Array(NODE_COUNT * 3);
  for (let i = 0; i < NODE_COUNT; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 10;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
  }
  return pos;
}

function generateConnections(pos: Float32Array) {
  const linePositions: number[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    for (let j = i + 1; j < NODE_COUNT; j++) {
      const dx = pos[i * 3] - pos[j * 3];
      const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
      const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < CONNECTION_DISTANCE) {
        linePositions.push(
          pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2],
          pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]
        );
      }
    }
  }
  return new Float32Array(linePositions);
}

// Pre-generate data at module level (outside React)
const nodePositions = generatePositions();
const connectionPositions = generateConnections(nodePositions);

// 圆形点贴图（默认 points 为方块，浅色背景上很明显）
function createDotTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(32, 32, 30, 0, Math.PI * 2);
  ctx.fill();
  return new THREE.CanvasTexture(canvas);
}

function Nodes() {
  const ref = useRef<THREE.Points>(null);
  const geoRef = useRef<THREE.BufferGeometry>(null);
  const dot = useMemo(() => createDotTexture(), []);

  useEffect(() => {
    if (geoRef.current) {
      geoRef.current.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
    }
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.03;
      ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.02) * 0.1;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry ref={geoRef} />
      <pointsMaterial
        size={0.08}
        map={dot}
        alphaTest={0.1}
        color="#0B4EA2"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

function Connections() {
  const ref = useRef<THREE.LineSegments>(null);
  const geoRef = useRef<THREE.BufferGeometry>(null);

  useEffect(() => {
    if (geoRef.current) {
      geoRef.current.setAttribute("position", new THREE.BufferAttribute(connectionPositions, 3));
    }
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.03;
      ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.02) * 0.1;
    }
  });

  return (
    <lineSegments ref={ref}>
      <bufferGeometry ref={geoRef} />
      <lineBasicMaterial color="#00A6C8" transparent opacity={0.25} />
    </lineSegments>
  );
}

export default function NeuralNetwork() {
  return (
    <group>
      <Nodes />
      <Connections />
    </group>
  );
}
