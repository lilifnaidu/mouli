"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import * as THREE from "three";

/* ─── Leaf shape (procedural) ──────────────────────────────────────── */
function Leaf({
  position,
  rotation,
  color = "#4a7c59",
  scale = 1,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  color?: string;
  scale?: number;
}) {
  const ref = useRef<THREE.Mesh>(null!);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ref.current.rotation.z = rotation[2] + Math.sin(t * 0.8 + offset) * 0.15;
    ref.current.position.y = position[1] + Math.sin(t * 0.6 + offset) * 0.04;
  });

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.15, 0.1, 0.25, 0.3, 0, 0.5);
    shape.bezierCurveTo(-0.25, 0.3, -0.15, 0.1, 0, 0);
    return new THREE.ShapeGeometry(shape, 12);
  }, []);

  return (
    <mesh
      ref={ref}
      geometry={geometry}
      position={position}
      rotation={rotation}
      scale={scale}
    >
      <meshStandardMaterial color={color} side={THREE.DoubleSide} />
    </mesh>
  );
}

/* ─── Small floating plant pot ─────────────────────────────────────── */
function FloatingPlant({
  position,
}: {
  position: [number, number, number];
}) {
  const ref = useRef<THREE.Group>(null!);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(t * 0.7 + offset) * 0.08;
    ref.current.rotation.y = t * 0.4 + offset;
  });

  return (
    <group ref={ref} position={position} scale={0.28}>
      {/* Pot */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.35, 0.28, 0.5, 12]} />
        <meshStandardMaterial color="#c17f3a" roughness={0.8} />
      </mesh>
      {/* Soil */}
      <mesh position={[0, 0.26, 0]}>
        <cylinderGeometry args={[0.33, 0.33, 0.06, 12]} />
        <meshStandardMaterial color="#5c3d1e" roughness={1} />
      </mesh>
      {/* Stem */}
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.6, 6]} />
        <meshStandardMaterial color="#3d6b40" />
      </mesh>
      {/* Leaves on plant */}
      {[0, 1, 2].map((i) => (
        <Leaf
          key={i}
          position={[
            Math.sin((i / 3) * Math.PI * 2) * 0.2,
            0.85 + i * 0.08,
            Math.cos((i / 3) * Math.PI * 2) * 0.2,
          ]}
          rotation={[0.3, (i / 3) * Math.PI * 2, 0]}
          color="#5a9e62"
          scale={0.9}
        />
      ))}
    </group>
  );
}

/* ─── Mouli figure ─────────────────────────────────────────────────── */
function MouliFigure() {
  const bodyRef = useRef<THREE.Mesh>(null!);
  const leftArmRef = useRef<THREE.Group>(null!);
  const rightArmRef = useRef<THREE.Group>(null!);
  const headRef = useRef<THREE.Group>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    // Breathing
    bodyRef.current.scale.y = 1 + Math.sin(t * 1.4) * 0.012;
    // Arm sway
    leftArmRef.current.rotation.z = 0.18 + Math.sin(t * 1.4) * 0.04;
    rightArmRef.current.rotation.z = -0.18 - Math.sin(t * 1.4) * 0.04;
    // Slight head bob
    headRef.current.rotation.z = Math.sin(t * 0.9) * 0.02;
  });

  const skinColor = "#c68642";
  const shirtColor = "#2d5a3d"; // forest green
  const pantColor = "#3b4a3c";
  const hairColor = "#1a0a00";

  return (
    <group position={[0, -0.5, 0]}>
      {/* ── Legs ── */}
      {/* Left leg */}
      <mesh position={[-0.18, -0.52, 0]}>
        <cylinderGeometry args={[0.11, 0.1, 0.72, 10]} />
        <meshStandardMaterial color={pantColor} roughness={0.9} />
      </mesh>
      {/* Right leg */}
      <mesh position={[0.18, -0.52, 0]}>
        <cylinderGeometry args={[0.11, 0.1, 0.72, 10]} />
        <meshStandardMaterial color={pantColor} roughness={0.9} />
      </mesh>
      {/* Left shoe */}
      <mesh position={[-0.18, -0.92, 0.06]} rotation={[0.2, 0, 0]}>
        <boxGeometry args={[0.18, 0.1, 0.32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={1} />
      </mesh>
      {/* Right shoe */}
      <mesh position={[0.18, -0.92, 0.06]} rotation={[0.2, 0, 0]}>
        <boxGeometry args={[0.18, 0.1, 0.32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={1} />
      </mesh>

      {/* ── Torso ── */}
      <mesh ref={bodyRef} position={[0, 0.14, 0]}>
        <capsuleGeometry args={[0.26, 0.55, 8, 16]} />
        <meshStandardMaterial color={shirtColor} roughness={0.85} />
      </mesh>

      {/* Collar / logo dot */}
      <mesh position={[0, 0.44, 0.27]}>
        <circleGeometry args={[0.07, 10]} />
        <meshStandardMaterial color="#a3c48b" />
      </mesh>

      {/* ── Left arm ── */}
      <group ref={leftArmRef} position={[-0.36, 0.26, 0]}>
        {/* Upper arm */}
        <mesh position={[-0.14, -0.12, 0]} rotation={[0, 0, 0.5]}>
          <capsuleGeometry args={[0.09, 0.3, 6, 10]} />
          <meshStandardMaterial color={shirtColor} roughness={0.85} />
        </mesh>
        {/* Forearm */}
        <mesh position={[-0.26, -0.42, 0]} rotation={[0, 0, 0.3]}>
          <capsuleGeometry args={[0.07, 0.26, 6, 10]} />
          <meshStandardMaterial color={skinColor} roughness={0.75} />
        </mesh>
        {/* Left hand */}
        <mesh position={[-0.34, -0.62, 0]}>
          <sphereGeometry args={[0.09, 8, 8]} />
          <meshStandardMaterial color={skinColor} roughness={0.75} />
        </mesh>
      </group>

      {/* ── Right arm ── */}
      <group ref={rightArmRef} position={[0.36, 0.26, 0]}>
        {/* Upper arm */}
        <mesh position={[0.14, -0.12, 0]} rotation={[0, 0, -0.5]}>
          <capsuleGeometry args={[0.09, 0.3, 6, 10]} />
          <meshStandardMaterial color={shirtColor} roughness={0.85} />
        </mesh>
        {/* Forearm + trowel hold */}
        <mesh position={[0.26, -0.42, 0]} rotation={[0, 0, -0.3]}>
          <capsuleGeometry args={[0.07, 0.26, 6, 10]} />
          <meshStandardMaterial color={skinColor} roughness={0.75} />
        </mesh>
        {/* Right hand */}
        <mesh position={[0.34, -0.62, 0]}>
          <sphereGeometry args={[0.09, 8, 8]} />
          <meshStandardMaterial color={skinColor} roughness={0.75} />
        </mesh>
        {/* Garden trowel handle */}
        <mesh position={[0.44, -0.78, 0]} rotation={[0, 0, -0.6]}>
          <cylinderGeometry args={[0.025, 0.025, 0.28, 8]} />
          <meshStandardMaterial color="#8b5e3c" roughness={0.9} />
        </mesh>
        {/* Trowel head */}
        <mesh position={[0.52, -0.98, 0]} rotation={[0, 0, -0.9]}>
          <boxGeometry args={[0.09, 0.15, 0.03]} />
          <meshStandardMaterial color="#aaa" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>

      {/* ── Neck ── */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 0.18, 10]} />
        <meshStandardMaterial color={skinColor} roughness={0.75} />
      </mesh>

      {/* ── Head ── */}
      <group ref={headRef} position={[0, 0.75, 0]}>
        {/* Head sphere */}
        <mesh>
          <sphereGeometry args={[0.26, 24, 24]} />
          <meshStandardMaterial color={skinColor} roughness={0.75} />
        </mesh>
        {/* Hair cap */}
        <mesh position={[0, 0.1, -0.02]}>
          <sphereGeometry args={[0.265, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color={hairColor} roughness={1} />
        </mesh>
        {/* Eyes */}
        <mesh position={[-0.09, 0.03, 0.24]}>
          <sphereGeometry args={[0.038, 8, 8]} />
          <meshStandardMaterial color="#1a0a00" />
        </mesh>
        <mesh position={[0.09, 0.03, 0.24]}>
          <sphereGeometry args={[0.038, 8, 8]} />
          <meshStandardMaterial color="#1a0a00" />
        </mesh>
        {/* Pupils */}
        <mesh position={[-0.09, 0.03, 0.272]}>
          <sphereGeometry args={[0.018, 6, 6]} />
          <meshStandardMaterial color="#000" />
        </mesh>
        <mesh position={[0.09, 0.03, 0.272]}>
          <sphereGeometry args={[0.018, 6, 6]} />
          <meshStandardMaterial color="#000" />
        </mesh>
        {/* Smile */}
        <mesh position={[0, -0.07, 0.25]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.07, 0.014, 6, 10, Math.PI]} />
          <meshStandardMaterial color="#8b4513" />
        </mesh>
        {/* Eyebrows */}
        <mesh position={[-0.09, 0.1, 0.235]} rotation={[0, 0, 0.2]}>
          <boxGeometry args={[0.08, 0.016, 0.01]} />
          <meshStandardMaterial color={hairColor} />
        </mesh>
        <mesh position={[0.09, 0.1, 0.235]} rotation={[0, 0, -0.2]}>
          <boxGeometry args={[0.08, 0.016, 0.01]} />
          <meshStandardMaterial color={hairColor} />
        </mesh>
        {/* Ear left */}
        <mesh position={[-0.26, 0.0, 0]}>
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshStandardMaterial color={skinColor} roughness={0.75} />
        </mesh>
        {/* Ear right */}
        <mesh position={[0.26, 0.0, 0]}>
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshStandardMaterial color={skinColor} roughness={0.75} />
        </mesh>
      </group>

      {/* ── Floating botanical leaves around figure ── */}
      <Leaf position={[-0.8, 0.5, 0.1]} rotation={[0, 0.5, 0.8]} color="#4a7c59" scale={1.2} />
      <Leaf position={[0.85, 0.3, -0.1]} rotation={[0.2, -0.4, -0.6]} color="#5a9e62" scale={1.0} />
      <Leaf position={[-0.6, -0.1, 0.4]} rotation={[0.4, 0.3, 1.1]} color="#3d6b40" scale={0.9} />
      <Leaf position={[0.7, 0.8, 0.2]} rotation={[-0.2, 0.6, -0.9]} color="#6ab187" scale={0.8} />
      <Leaf position={[-0.5, 1.0, -0.2]} rotation={[0.1, -0.5, 1.3]} color="#4a7c59" scale={0.7} />

      {/* ── Floating plant pots ── */}
      <FloatingPlant position={[-1.1, 0.0, 0.3]} />
      <FloatingPlant position={[1.0, -0.2, -0.2]} />
    </group>
  );
}

/* ─── Ground / platform ───────────────────────────────────────────── */
function Platform() {
  return (
    <mesh position={[0, -1.46, 0]} receiveShadow>
      <cylinderGeometry args={[1.1, 1.3, 0.12, 36]} />
      <meshStandardMaterial color="#c8d8b4" roughness={0.95} />
    </mesh>
  );
}

/* ─── Scene wrapper ───────────────────────────────────────────────── */
function AvatarScene() {
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 5, 3]} intensity={1.8} castShadow />
      <directionalLight position={[-2, 3, -2]} intensity={0.6} color="#c8e6c9" />
      <pointLight position={[0, 2, 2]} intensity={0.5} color="#fff9e6" />
      <Platform />
      <MouliFigure />
      <OrbitControls
        enableZoom={false}
        autoRotate
        autoRotateSpeed={1.6}
        enableDamping
        dampingFactor={0.08}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 1.8}
      />
    </>
  );
}

/* ─── Exported canvas ─────────────────────────────────────────────── */
export default function MouliAvatar3D() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 0.4, 3.2], fov: 42 }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      gl={{ alpha: true, antialias: true }}
    >
      <AvatarScene />
    </Canvas>
  );
}
