'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Gamepad() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={1}
    >
      <group ref={groupRef}>
        {/* Controller body */}
        <RoundedBox args={[2.5, 1.2, 0.5]} radius={0.2} smoothness={4}>
          <meshStandardMaterial
            color="#1a1a2e"
            metalness={0.5}
            roughness={0.3}
          />
        </RoundedBox>

        {/* Left grip */}
        <RoundedBox args={[0.8, 1.5, 0.6]} radius={0.15} smoothness={4} position={[-0.9, -0.5, 0]}>
          <meshStandardMaterial
            color="#1a1a2e"
            metalness={0.5}
            roughness={0.3}
          />
        </RoundedBox>

        {/* Right grip */}
        <RoundedBox args={[0.8, 1.5, 0.6]} radius={0.15} smoothness={4} position={[0.9, -0.5, 0]}>
          <meshStandardMaterial
            color="#1a1a2e"
            metalness={0.5}
            roughness={0.3}
          />
        </RoundedBox>

        {/* D-pad area glow */}
        <mesh position={[-0.6, 0.1, 0.3]}>
          <cylinderGeometry args={[0.25, 0.25, 0.1, 32]} />
          <meshStandardMaterial
            color="#00BFFF"
            emissive="#00BFFF"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Buttons glow */}
        {[
          [0.5, 0.2],
          [0.7, 0],
          [0.5, -0.2],
          [0.3, 0],
        ].map((pos, i) => (
          <mesh key={i} position={[pos[0] + 0.15, pos[1] + 0.1, 0.3]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial
              color={['#FF1493', '#00BFFF', '#32CD32', '#FFD700'][i]}
              emissive={['#FF1493', '#00BFFF', '#32CD32', '#FFD700'][i]}
              emissiveIntensity={0.3}
            />
          </mesh>
        ))}

        {/* Analog sticks */}
        <mesh position={[-0.3, -0.2, 0.35]}>
          <cylinderGeometry args={[0.15, 0.15, 0.15, 32]} />
          <meshStandardMaterial color="#333" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0.3, -0.4, 0.35]}>
          <cylinderGeometry args={[0.15, 0.15, 0.15, 32]} />
          <meshStandardMaterial color="#333" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  );
}

function PortalRing() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <mesh ref={ringRef} position={[0, 0, -1]}>
      <torusGeometry args={[2.5, 0.05, 16, 100]} />
      <MeshDistortMaterial
        color="#00BFFF"
        emissive="#00BFFF"
        emissiveIntensity={0.5}
        transparent
        opacity={0.6}
        distort={0.2}
        speed={2}
      />
    </mesh>
  );
}

export function FloatingGamepad() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} color="#FF1493" intensity={0.5} />
        <Gamepad />
        <PortalRing />
      </Canvas>
    </div>
  );
}

export default FloatingGamepad;
