"use client";

import { useRef, useEffect } from "react";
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

function Nodes() {
  const ref = useRef<THREE.Points>(null);
  const geoRef = useRef<THREE.BufferGeometry>(null);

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
        size={0.06}
        color="#8B5CF6"
        transparent
        opacity={0.8}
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
      <lineBasicMaterial color="#6366F1" transparent opacity={0.15} />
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
