"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { gardenHotspots, type GardenHotspot } from "@/data/garden3d";

interface Garden3DSceneProps {
  selectedHotspotId: string | null;
  onSelectHotspot: (hotspot: GardenHotspot) => void;
  lightingMode: "morning" | "dusk";
  cameraGoal: {
    position: [number, number, number];
    target: [number, number, number];
    nonce: number;
  } | null;
}

function CameraRig({
  cameraGoal,
  controlsRef,
}: {
  cameraGoal: Garden3DSceneProps["cameraGoal"];
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const isAnimating = useRef(false);
  const desiredPos = useRef(new THREE.Vector3(8.2, 6.2, 8.6));
  const desiredTarget = useRef(new THREE.Vector3(0, 0.4, 0));

  useEffect(() => {
    if (!cameraGoal) return;
    desiredPos.current.set(...cameraGoal.position);
    desiredTarget.current.set(...cameraGoal.target);
    isAnimating.current = true;
  }, [cameraGoal]);

  useFrame((_, delta) => {
    if (!isAnimating.current || !controlsRef.current) return;
    const step = 1 - Math.exp(-3.8 * delta);
    camera.position.lerp(desiredPos.current, step);
    controlsRef.current.target.lerp(desiredTarget.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.06 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.06
    ) {
      isAnimating.current = false;
    }
  });

  return null;
}

function SwayingTree({
  position,
  scale = 1,
  seed = 0,
}: {
  position: [number, number, number];
  scale?: number;
  seed?: number;
}) {
  const crownRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!crownRef.current) return;
    const t = clock.getElapsedTime();
    crownRef.current.rotation.z = Math.sin(t * 0.9 + seed) * 0.025;
    crownRef.current.rotation.x = Math.cos(t * 0.7 + seed) * 0.018;
  });

  return (
    <group position={position} scale={scale}>
      {/* Multi-stem sculptural trunk */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.1, 0.16, 1.5, 10]} />
        <meshStandardMaterial color="#6D5643" roughness={0.92} />
      </mesh>
      <mesh
        position={[0.18, 1.15, 0.08]}
        rotation={[0.12, 0, -0.35]}
        castShadow
      >
        <cylinderGeometry args={[0.055, 0.09, 0.9, 8]} />
        <meshStandardMaterial color="#735B47" roughness={0.92} />
      </mesh>
      <mesh
        position={[-0.16, 1.1, -0.1]}
        rotation={[-0.15, 0, 0.3]}
        castShadow
      >
        <cylinderGeometry args={[0.05, 0.085, 0.85, 8]} />
        <meshStandardMaterial color="#6A5340" roughness={0.92} />
      </mesh>

      {/* Layered botanical canopy */}
      <group ref={crownRef} position={[0, 1.7, 0]}>
        <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial color="#1E5238" roughness={0.82} />
        </mesh>
        <mesh position={[0.58, -0.05, 0.25]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.66, 1]} />
          <meshStandardMaterial color="#2D6A49" roughness={0.84} />
        </mesh>
        <mesh position={[-0.55, 0.05, -0.22]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.7, 1]} />
          <meshStandardMaterial color="#3F7955" roughness={0.85} />
        </mesh>
        <mesh position={[0.05, 0.65, -0.25]} castShadow>
          <dodecahedronGeometry args={[0.56, 1]} />
          <meshStandardMaterial color="#4D8963" roughness={0.85} />
        </mesh>
      </group>
    </group>
  );
}

function OrnamentalPalm({
  position,
  scale = 1,
  seed = 0,
}: {
  position: [number, number, number];
  scale?: number;
  seed?: number;
}) {
  const frondsRef = useRef<THREE.Group>(null);
  const frondAngles = useMemo(
    () => [0, 0.9, 1.8, 2.7, 3.6, 4.5, 5.4],
    []
  );

  useFrame(({ clock }) => {
    if (!frondsRef.current) return;
    const t = clock.getElapsedTime();
    frondsRef.current.rotation.y = Math.sin(t * 0.6 + seed) * 0.05;
    frondsRef.current.rotation.z = Math.cos(t * 0.8 + seed) * 0.025;
  });

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.95, 0]} rotation={[0.04, 0, -0.05]} castShadow>
        <cylinderGeometry args={[0.075, 0.12, 1.9, 10]} />
        <meshStandardMaterial color="#836A53" roughness={0.9} />
      </mesh>
      <group ref={frondsRef} position={[0, 1.88, 0]}>
        {frondAngles.map((angle, i) => (
          <group key={i} rotation={[0, angle, 0]}>
            <mesh
              position={[0.52, 0.05, 0]}
              rotation={[0, 0, -0.42 - (i % 2) * 0.14]}
              castShadow
            >
              <boxGeometry args={[1.15, 0.04, 0.24]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? "#2D6A49" : "#3F7955"}
                roughness={0.78}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

function TropicalShrubCluster({
  position,
  color = "#3F7955",
  accentFlower = false,
}: {
  position: [number, number, number];
  color?: string;
  accentFlower?: boolean;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.36, 1]} />
        <meshStandardMaterial color={color} roughness={0.86} />
      </mesh>
      <mesh position={[0.26, 0.16, 0.14]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.26, 1]} />
        <meshStandardMaterial color="#275B3E" roughness={0.86} />
      </mesh>
      <mesh position={[-0.22, 0.17, -0.12]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.24, 1]} />
        <meshStandardMaterial color="#60936E" roughness={0.86} />
      </mesh>
      {accentFlower && (
        <>
          <mesh position={[0.08, 0.48, 0.06]}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial color="#F2D8A7" roughness={0.6} />
          </mesh>
          <mesh position={[-0.12, 0.42, 0.12]}>
            <sphereGeometry args={[0.055, 8, 8]} />
            <meshStandardMaterial color="#E69A64" roughness={0.6} />
          </mesh>
        </>
      )}
    </group>
  );
}

function BollardLight({
  position,
  isDusk,
}: {
  position: [number, number, number];
  isDusk: boolean;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.24, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.065, 0.48, 12]} />
        <meshStandardMaterial color="#2A332E" roughness={0.55} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.048, 0.048, 0.08, 12]} />
        <meshStandardMaterial
          color="#FFF2D6"
          emissive="#FFBA6A"
          emissiveIntensity={isDusk ? 3.2 : 0.45}
        />
      </mesh>
      {isDusk && (
        <pointLight
          position={[0, 0.45, 0]}
          color="#FFBE73"
          intensity={1.6}
          distance={3.6}
          decay={2}
        />
      )}
    </group>
  );
}

function ReflectingPool({ isDusk }: { isDusk: boolean }) {
  const waterRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!waterRef.current) return;
    waterRef.current.position.y =
      0.21 + Math.sin(clock.getElapsedTime() * 1.4) * 0.008;
  });

  return (
    <group position={[0.2, 0, -1.6]}>
      {/* Dark basalt outer coping */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.35, 0.28, 1.55]} />
        <meshStandardMaterial color="#4B4F4B" roughness={0.78} />
      </mesh>
      {/* Inner recessed basin floor */}
      <mesh position={[0, 0.16, 0]}>
        <boxGeometry args={[2.02, 0.08, 1.22]} />
        <meshStandardMaterial color="#18352D" roughness={0.7} />
      </mesh>
      {/* Shimmering water surface */}
      <mesh ref={waterRef} position={[0, 0.21, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.0, 1.2]} />
        <meshStandardMaterial
          color={isDusk ? "#224C4A" : "#4A8482"}
          roughness={0.14}
          metalness={0.55}
          transparent
          opacity={0.86}
        />
      </mesh>
      {/* Sculptural stepping rock in pool */}
      <mesh position={[-0.5, 0.24, -0.15]} castShadow>
        <dodecahedronGeometry args={[0.18, 1]} />
        <meshStandardMaterial color="#6C6A64" roughness={0.85} />
      </mesh>
      <mesh position={[0.55, 0.22, 0.2]} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.03, 16]} />
        <meshStandardMaterial color="#4A855C" roughness={0.7} />
      </mesh>
    </group>
  );
}

function CedarPergola() {
  const beamOffsets = [-1.0, -0.6, -0.2, 0.2, 0.6, 1.0];

  return (
    <group position={[2.6, 0, 1.6]}>
      {/* Raised travertine & teak deck */}
      <mesh position={[0, 0.08, 0]} receiveShadow castShadow>
        <boxGeometry args={[2.9, 0.16, 2.5]} />
        <meshStandardMaterial color="#DFD6C5" roughness={0.88} />
      </mesh>

      {/* 4 Timber Pergola Columns */}
      {[
        [-1.2, 1.0, -1.0],
        [1.2, 1.0, -1.0],
        [-1.2, 1.0, 1.0],
        [1.2, 1.0, 1.0],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow receiveShadow>
          <boxGeometry args={[0.12, 1.85, 0.12]} />
          <meshStandardMaterial color="#7C5E44" roughness={0.82} />
        </mesh>
      ))}

      {/* Main crossbeams */}
      <mesh position={[0, 1.94, -1.0]} castShadow>
        <boxGeometry args={[2.7, 0.12, 0.14]} />
        <meshStandardMaterial color="#7C5E44" roughness={0.82} />
      </mesh>
      <mesh position={[0, 1.94, 1.0]} castShadow>
        <boxGeometry args={[2.7, 0.12, 0.14]} />
        <meshStandardMaterial color="#7C5E44" roughness={0.82} />
      </mesh>

      {/* Slatted shade rafters */}
      {beamOffsets.map((x, idx) => (
        <mesh key={idx} position={[x, 2.02, 0]} castShadow>
          <boxGeometry args={[0.08, 0.09, 2.4]} />
          <meshStandardMaterial color="#8E6E52" roughness={0.82} />
        </mesh>
      ))}

      {/* Built-in Minimalist Outdoor Lounge Bench */}
      <mesh position={[0.45, 0.32, -0.55]} castShadow receiveShadow>
        <boxGeometry args={[1.65, 0.3, 0.65]} />
        <meshStandardMaterial color="#8B7158" roughness={0.85} />
      </mesh>
      {/* Cream Seat Cushion */}
      <mesh position={[0.45, 0.51, -0.55]} castShadow receiveShadow>
        <boxGeometry args={[1.55, 0.12, 0.58]} />
        <meshStandardMaterial color="#F5F3EA" roughness={0.95} />
      </mesh>
      {/* Backrest Cushion */}
      <mesh position={[0.45, 0.72, -0.8]} castShadow>
        <boxGeometry args={[1.55, 0.34, 0.14]} />
        <meshStandardMaterial color="#EFECE0" roughness={0.95} />
      </mesh>

      {/* Low Architectural Travertine Coffee Table */}
      <mesh position={[0.15, 0.28, 0.35]} castShadow receiveShadow>
        <boxGeometry args={[0.95, 0.22, 0.58]} />
        <meshStandardMaterial color="#ECE6DA" roughness={0.8} />
      </mesh>
    </group>
  );
}

function HotspotProjector({
  markerRefs,
}: {
  markerRefs: React.RefObject<Record<string, HTMLDivElement | null>>;
}) {
  const { camera, size } = useThree();
  const projected = useMemo(() => new THREE.Vector3(), []);
  const worldPos = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    camera.updateMatrixWorld();

    for (const hotspot of gardenHotspots) {
      const el = markerRefs.current[hotspot.id];
      if (!el) continue;

      worldPos.set(...hotspot.position);
      projected.copy(worldPos).project(camera);

      const inFront =
        projected.z >= -1 &&
        projected.z <= 1 &&
        projected.x >= -1.05 &&
        projected.x <= 1.05 &&
        projected.y >= -1.05 &&
        projected.y <= 1.05;

      if (!inFront) {
        if (el.style.display !== "none") {
          el.style.display = "none";
        }
        continue;
      }

      const x = (projected.x * 0.5 + 0.5) * size.width;
      const y = (-projected.y * 0.5 + 0.5) * size.height;
      const dist = camera.position.distanceTo(worldPos);
      const zIndex = Math.max(1, Math.min(20, Math.round(22 - dist)));

      el.style.display = "flex";
      el.style.zIndex = `${zIndex}`;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
    }
  });

  return null;
}

function ArchitecturalGardenDiorama({
  lightingMode,
}: {
  lightingMode: "morning" | "dusk";
}) {
  const isDusk = lightingMode === "dusk";

  const steppingStones: Array<{ pos: [number, number, number]; rot: number; size: [number, number] }> = [
    { pos: [-1.4, 0.05, 3.6], rot: 0.15, size: [1.05, 0.56] },
    { pos: [-0.9, 0.05, 2.85], rot: 0.22, size: [1.05, 0.56] },
    { pos: [-0.35, 0.05, 2.15], rot: 0.28, size: [1.08, 0.58] },
    { pos: [0.25, 0.05, 1.48], rot: 0.2, size: [1.05, 0.56] },
    { pos: [0.75, 0.05, 0.8], rot: 0.08, size: [1.0, 0.54] },
    { pos: [0.95, 0.05, 0.08], rot: -0.05, size: [0.95, 0.54] },
    { pos: [1.25, 0.05, 1.38], rot: 0.02, size: [0.78, 0.5] },
  ];

  return (
    <group>
      {/* Travertine Architectural Plinth */}
      <mesh position={[0, -0.35, 0]} receiveShadow>
        <boxGeometry args={[10.4, 0.5, 9.2]} />
        <meshStandardMaterial color="#D9D1C1" roughness={0.92} />
      </mesh>

      {/* Main Manicured Emerald Lawn */}
      <mesh position={[0, -0.04, 0]} receiveShadow>
        <boxGeometry args={[9.8, 0.14, 8.6]} />
        <meshStandardMaterial color="#457B50" roughness={0.94} />
      </mesh>

      {/* Rich Mulched Perimeter Planting Beds */}
      <mesh position={[0, 0.05, -3.45]} receiveShadow>
        <boxGeometry args={[9.5, 0.14, 1.55]} />
        <meshStandardMaterial color="#4F3D2F" roughness={0.98} />
      </mesh>
      <mesh position={[-3.95, 0.05, -0.2]} receiveShadow>
        <boxGeometry args={[1.6, 0.14, 5.4]} />
        <meshStandardMaterial color="#4F3D2F" roughness={0.98} />
      </mesh>
      <mesh position={[3.95, 0.05, -1.75]} receiveShadow>
        <boxGeometry args={[1.6, 0.14, 2.3]} />
        <meshStandardMaterial color="#4F3D2F" roughness={0.98} />
      </mesh>

      {/* Low Architectural Cream Privacy Walls along Back & Left */}
      <mesh position={[0, 0.72, -4.35]} castShadow receiveShadow>
        <boxGeometry args={[10.0, 1.45, 0.24]} />
        <meshStandardMaterial color="#EAE5D8" roughness={0.9} />
      </mesh>
      <mesh position={[-4.88, 0.62, -1.6]} castShadow receiveShadow>
        <boxGeometry args={[0.24, 1.25, 5.4]} />
        <meshStandardMaterial color="#EAE5D8" roughness={0.9} />
      </mesh>

      {/* Clipped Modern Evergreen Hedge Line */}
      <mesh position={[-1.4, 0.42, -3.75]} castShadow receiveShadow>
        <boxGeometry args={[4.4, 0.68, 0.56]} />
        <meshStandardMaterial color="#1F5137" roughness={0.88} />
      </mesh>
      <mesh position={[-4.2, 0.36, 0.65]} castShadow receiveShadow>
        <boxGeometry args={[0.55, 0.55, 3.2]} />
        <meshStandardMaterial color="#255A3E" roughness={0.88} />
      </mesh>

      {/* Travertine Stepping Stone Promenade */}
      {steppingStones.map((stone, index) => (
        <mesh
          key={index}
          position={stone.pos}
          rotation={[0, stone.rot, 0]}
          receiveShadow
          castShadow
        >
          <boxGeometry args={[stone.size[0], 0.09, stone.size[1]]} />
          <meshStandardMaterial color="#ECE6D8" roughness={0.84} />
        </mesh>
      ))}

      {/* Sculpted Shade Canopy Trees */}
      <SwayingTree position={[-3.35, 0.08, -2.55]} scale={1.15} seed={1} />
      <SwayingTree position={[-3.75, 0.08, 2.15]} scale={0.82} seed={3.1} />

      {/* Layered Tropical Palms */}
      <OrnamentalPalm position={[3.35, 0.08, -2.65]} scale={1.08} seed={0.5} />
      <OrnamentalPalm position={[2.25, 0.08, -3.2]} scale={0.88} seed={2.4} />
      <OrnamentalPalm position={[4.05, 0.08, -1.35]} scale={0.78} seed={4.1} />

      {/* Layered Shrubs & Botanical Accents */}
      <TropicalShrubCluster position={[2.8, 0.08, -2.15]} accentFlower />
      <TropicalShrubCluster position={[3.75, 0.08, -0.75]} color="#2F6B4B" />
      <TropicalShrubCluster position={[-2.1, 0.08, -3.05]} color="#3A7553" accentFlower />
      <TropicalShrubCluster position={[-3.6, 0.08, -0.75]} color="#49845E" accentFlower />
      <TropicalShrubCluster position={[-3.55, 0.08, 0.85]} color="#2B6144" />
      <TropicalShrubCluster position={[1.15, 0.08, -3.25]} color="#3F7955" />
      <TropicalShrubCluster position={[4.05, 0.08, 2.65]} color="#2C6345" accentFlower />

      {/* Reflecting Stone Basin */}
      <ReflectingPool isDusk={isDusk} />

      {/* Cedar Pergola Lounge Terrace */}
      <CedarPergola />

      {/* Warm Low-Voltage Landscape Bollard Lights */}
      <BollardLight position={[-1.95, 0.03, 3.05]} isDusk={isDusk} />
      <BollardLight position={[-0.95, 0.03, 1.55]} isDusk={isDusk} />
      <BollardLight position={[1.45, 0.03, 0.25]} isDusk={isDusk} />
      <BollardLight position={[-1.25, 0.03, -1.65]} isDusk={isDusk} />
      <BollardLight position={[1.7, 0.03, -1.65]} isDusk={isDusk} />
    </group>
  );
}

export default function Garden3DScene({
  selectedHotspotId,
  onSelectHotspot,
  lightingMode,
  cameraGoal,
}: Garden3DSceneProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const markerRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const isDusk = lightingMode === "dusk";

  return (
    <div className="relative h-full w-full">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [8.2, 6.2, 8.6], fov: 38, near: 0.1, far: 80 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      >
        <color attach="background" args={[isDusk ? "#0F241B" : "#E8EDE5"]} />
        <fog attach="fog" args={[isDusk ? "#0F241B" : "#E8EDE5", 16, 36]} />

        {/* Architectural Sunlight & Fill */}
        <ambientLight intensity={isDusk ? 0.42 : 0.72} color={isDusk ? "#C4D6C8" : "#FFFDF7"} />
        <hemisphereLight
          args={[
            isDusk ? "#6B8B7C" : "#F8FBF6",
            isDusk ? "#14261E" : "#6A7C62",
            isDusk ? 0.55 : 0.75,
          ]}
        />
        <directionalLight
          position={isDusk ? [-7, 7, 5] : [9, 12, 8]}
          intensity={isDusk ? 1.15 : 2.15}
          color={isDusk ? "#FFB97A" : "#FFF5E4"}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-near={1}
          shadow-camera-far={30}
          shadow-camera-left={-8}
          shadow-camera-right={8}
          shadow-camera-top={8}
          shadow-camera-bottom={-8}
          shadow-bias={-0.0004}
        />

        <ArchitecturalGardenDiorama lightingMode={lightingMode} />

        <ContactShadows
          position={[0, -0.59, 0]}
          opacity={isDusk ? 0.55 : 0.35}
          scale={16}
          blur={2.4}
          far={4}
        />

        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.07}
          minDistance={5.2}
          maxDistance={15.5}
          minPolarAngle={0.35}
          maxPolarAngle={Math.PI / 2.25}
          enablePan={false}
          target={[0, 0.4, 0]}
        />

        <CameraRig cameraGoal={cameraGoal} controlsRef={controlsRef} />
        <HotspotProjector markerRefs={markerRefs} />
      </Canvas>

      {/* Projected 2D Hotspot Overlay (avoids nested createRoot/unmount in drei Html) */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {gardenHotspots.map((hotspot, index) => {
          const isSelected = selectedHotspotId === hotspot.id;
          const isHovered = hoveredId === hotspot.id;

          return (
            <div
              key={hotspot.id}
              ref={(el) => {
                markerRefs.current[hotspot.id] = el;
              }}
              style={{ display: "none" }}
              className="pointer-events-auto absolute left-0 top-0 flex-col items-center"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectHotspot(hotspot);
                }}
                onMouseEnter={() => setHoveredId(hotspot.id)}
                onMouseLeave={() => setHoveredId(null)}
                aria-label={`Inspect ${hotspot.label}`}
                className={`group flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold shadow-lg transition-all duration-300 ${
                  isSelected
                    ? "scale-115 border-cream bg-forest text-cream ring-4 ring-sage/50"
                    : "border-white/80 bg-cream/95 text-forest hover:scale-110 hover:bg-forest hover:text-cream"
                }`}
              >
                {index + 1}
              </button>

              {(isHovered || isSelected) && (
                <div className="pointer-events-none mt-2 whitespace-nowrap rounded-full border border-white/20 bg-forest-deep/90 px-3 py-1 text-[11px] font-medium text-cream shadow-xl backdrop-blur-md">
                  {hotspot.label}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
