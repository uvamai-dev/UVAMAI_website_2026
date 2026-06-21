"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type SceneMode = "meaning" | "trial";
export type SpatialVariant = "meaning" | "network" | "people" | "campus" | "journey" | "emerging";

export default function MeaningEngineCanvas({
  mode = "meaning",
  accent = "#00a8ff",
  variant
}: {
  mode?: SceneMode;
  accent?: string;
  variant?: SpatialVariant;
}) {
  const sceneVariant = variant || (mode === "meaning" ? "meaning" : "network");

  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(0,212,255,0.38),transparent_34%),radial-gradient(circle_at_72%_22%,rgba(255,122,89,0.28),transparent_30%),linear-gradient(135deg,#eaf8ff_0%,#f5eeff_48%,#fff1df_100%)]" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 7.2], fov: 42 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={1.25} />
        <pointLight position={[4, 4, 5]} intensity={2.8} color={accent} />
        <pointLight position={[-4, -2, 4]} intensity={1.8} color="#7c3aed" />
        <pointLight position={[0, 4, -2]} intensity={1.35} color="#ffd166" />
        <Stars radius={58} depth={24} count={mode === "trial" ? 700 : 520} factor={2.6} saturation={0.45} fade speed={0.25} />
        <ColorField accent={accent} />
        <Float speed={1.15} rotationIntensity={0.22} floatIntensity={0.42}>
          <VariantWorld accent={accent} variant={sceneVariant} />
        </Float>
      </Canvas>
    </div>
  );
}

function ColorField({ accent }: { accent: string }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.18) * 0.08;
  });

  return (
    <group ref={group}>
      <mesh position={[-2.9, 1.4, -3.2]} scale={[2.2, 2.2, 2.2]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.18} />
      </mesh>
      <mesh position={[3.1, 1, -3]} scale={[2.4, 2.4, 2.4]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#ff7a59" transparent opacity={0.14} />
      </mesh>
      <mesh position={[0.5, -2, -3.5]} scale={[2.8, 2.8, 2.8]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color={accent} transparent opacity={0.14} />
      </mesh>
    </group>
  );
}

function VariantWorld({ accent, variant }: { accent: string; variant: SpatialVariant }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.18;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.42) * 0.09;
  });

  return (
    <group ref={group}>
      <Core accent={accent} variant={variant} />
      {variant === "people" && <PeopleConstellation accent={accent} />}
      {variant === "campus" && <CampusEcosystem accent={accent} />}
      {variant === "journey" && <CustomerJourney accent={accent} />}
      {variant === "network" && <DeliveryNetwork accent={accent} />}
      {variant === "emerging" && <EmergingStars accent={accent} />}
      {variant === "meaning" && <MeaningOrbit accent={accent} />}
    </group>
  );
}

function Core({ accent, variant }: { accent: string; variant: SpatialVariant }) {
  const geometry = variant === "campus" ? <octahedronGeometry args={[1.05, 1]} /> : <icosahedronGeometry args={[1.18, 2]} />;

  return (
    <>
      <mesh>
        {geometry}
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.16} metalness={0.45} roughness={0.12} transparent opacity={0.86} />
      </mesh>
      <mesh scale={1.7}>
        <torusGeometry args={[1.12, 0.018, 18, 160]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.74} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0.4, 0]} scale={2.05}>
        <torusGeometry args={[1.12, 0.015, 18, 160]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.48} />
      </mesh>
      <mesh rotation={[0.72, 0.3, 0]} scale={2.36}>
        <torusGeometry args={[1.12, 0.014, 18, 160]} />
        <meshBasicMaterial color="#ffd166" transparent opacity={0.45} />
      </mesh>
    </>
  );
}

function DeliveryNetwork({ accent }: { accent: string }) {
  const nodes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => {
        const angle = index * 0.78;
        const radius = 2.1 + (index % 4) * 0.24;
        return [Math.cos(angle) * radius, Math.sin(angle * 1.4) * 0.95, Math.sin(angle) * radius] as [number, number, number];
      }),
    []
  );

  return (
    <group>
      {nodes.map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[index % 5 === 0 ? 0.12 : 0.07, 18, 18]} />
          <meshStandardMaterial color={index % 2 ? accent : "#ffffff"} emissive={accent} emissiveIntensity={0.12} />
        </mesh>
      ))}
    </group>
  );
}

function PeopleConstellation({ accent }: { accent: string }) {
  return (
    <group>
      {[
        [-1.9, 0.25, 0.35],
        [1.75, 0.1, -0.2],
        [0, 1.75, 0.1],
        [0.15, -1.75, -0.1],
        [-1.25, -1.1, 0.55],
        [1.28, 1.1, -0.55]
      ].map((position, index) => (
        <group key={index} position={position as [number, number, number]}>
          <mesh>
            <sphereGeometry args={[0.18, 24, 24]} />
            <meshStandardMaterial color={index % 2 ? "#fb7185" : accent} emissive={accent} emissiveIntensity={0.1} />
          </mesh>
          <mesh position={[0, -0.28, 0]} scale={[0.42, 0.52, 0.42]}>
            <sphereGeometry args={[0.22, 18, 18]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.62} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function CampusEcosystem({ accent }: { accent: string }) {
  return (
    <group>
      {[
        [-1.25, -1.1, 0],
        [0, -0.8, 0.2],
        [1.25, -1.1, 0],
        [-0.62, 0.08, -0.15],
        [0.62, 0.08, -0.15],
        [0, 1.18, 0.08]
      ].map((position, index) => (
        <mesh key={index} position={position as [number, number, number]} scale={[0.62, 0.36 + index * 0.03, 0.62]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={index % 2 ? accent : "#ffffff"} roughness={0.2} metalness={0.18} transparent opacity={0.82} />
        </mesh>
      ))}
    </group>
  );
}

function CustomerJourney({ accent }: { accent: string }) {
  const beads = useMemo(
    () =>
      Array.from({ length: 15 }, (_, index) => {
        const t = index / 14;
        return [THREE.MathUtils.lerp(-2.8, 2.8, t), Math.sin(t * Math.PI * 2) * 0.9, Math.cos(t * Math.PI) * 0.55] as [number, number, number];
      }),
    []
  );

  return (
    <group>
      {beads.map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[0.09 + index * 0.004, 20, 20]} />
          <meshStandardMaterial color={index % 3 === 0 ? "#c4b5fd" : accent} emissive={accent} emissiveIntensity={0.1} />
        </mesh>
      ))}
      <mesh rotation={[0, 0.4, Math.PI / 2]} scale={[1, 1, 2.9]}>
        <torusGeometry args={[0.8, 0.012, 12, 120]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.42} />
      </mesh>
    </group>
  );
}

function EmergingStars({ accent }: { accent: string }) {
  return (
    <group>
      {Array.from({ length: 10 }, (_, index) => (
        <mesh key={index} position={[Math.cos(index) * 2.2, Math.sin(index * 1.6) * 1.4, Math.sin(index) * 1.6]}>
          <tetrahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial color={index % 2 ? "#f0abfc" : accent} emissive={accent} emissiveIntensity={0.18} />
        </mesh>
      ))}
    </group>
  );
}

function MeaningOrbit({ accent }: { accent: string }) {
  return (
    <group>
      {["#00d4ff", "#ffd166", "#fb7185", "#22c55e", "#ffffff"].map((color, index) => (
        <mesh key={color} rotation={[index * 0.42, index * 0.28, 0]} scale={2.05 + index * 0.18}>
          <torusGeometry args={[1.08, 0.009, 12, 128]} />
          <meshBasicMaterial color={index === 0 ? accent : color} transparent opacity={0.45} />
        </mesh>
      ))}
    </group>
  );
}
