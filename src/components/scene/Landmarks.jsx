/* eslint-disable react/prop-types, react/no-unknown-property */
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { BIOMES, PLANET_RADIUS, latLonToVec3 } from '../../data/planetData';
import { usePlanetStore } from '../../store/usePlanetStore';

const UP = new THREE.Vector3(0, 1, 0);

function ObservatoryMesh({ active }) {
  const ringRef = useRef(null);
  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.6;
    }
  });
  return (
    <group>
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.16, 0.2, 0.08, 12]} />
        <meshStandardMaterial color="#1F2937" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <sphereGeometry args={[0.11, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial
          color="#E6B94C"
          emissive="#E6B94C"
          emissiveIntensity={active ? 2.2 : 1.1}
          roughness={0.25}
          metalness={0.5}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={ringRef} position={[0, 0.03, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.24, 0.012, 8, 28]} />
        <meshStandardMaterial
          color="#E6B94C"
          emissive="#E6B94C"
          emissiveIntensity={active ? 1.8 : 0.9}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function ExperiencePillarsMesh({ active }) {
  const glowRef = useRef(null);
  useFrame((state) => {
    if (glowRef.current) {
      glowRef.current.position.y = 0.42 + Math.sin(state.clock.elapsedTime * 2.4) * 0.03;
      glowRef.current.rotation.y = state.clock.elapsedTime * 1.1;
    }
  });
  return (
    <group>
      {/* Base terrace */}
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.22, 0.26, 0.06, 6]} />
        <meshStandardMaterial color="#1A2232" metalness={0.6} roughness={0.35} />
      </mesh>
      {/* 3 Chronological Career Pillars */}
      {[
        { pos: [-0.09, 0.12, 0.04], h: 0.16, col: '#94A3B8', em: '#5EEAD4' },
        { pos: [0, 0.19, 0], h: 0.3, col: '#E6B94C', em: '#E6B94C' },
        { pos: [0.09, 0.15, -0.04], h: 0.22, col: '#CBD5E1', em: '#E6B94C' },
      ].map((p, i) => (
        <mesh key={i} position={p.pos}>
          <boxGeometry args={[0.065, p.h, 0.065]} />
          <meshStandardMaterial
            color={p.col}
            emissive={p.em}
            emissiveIntensity={active ? 1.9 : 0.95}
            metalness={0.5}
            roughness={0.25}
            toneMapped={false}
          />
        </mesh>
      ))}
      {/* Floating diamond milestone marker */}
      <mesh ref={glowRef} position={[0, 0.42, 0]}>
        <octahedronGeometry args={[0.055, 0]} />
        <meshStandardMaterial
          color="#F5F4EE"
          emissive="#E6B94C"
          emissiveIntensity={2.4}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function CitadelMesh({ active }) {
  const heights = [0.28, 0.2, 0.24, 0.16, 0.19];
  const offsets = [
    [0, 0],
    [-0.12, 0.06],
    [0.11, 0.07],
    [-0.08, -0.1],
    [0.1, -0.09],
  ];
  return (
    <group>
      <mesh position={[0, 0.025, 0]}>
        <cylinderGeometry args={[0.24, 0.27, 0.05, 8]} />
        <meshStandardMaterial color="#182130" metalness={0.7} roughness={0.3} />
      </mesh>
      {offsets.map(([ox, oz], idx) => (
        <mesh key={idx} position={[ox, heights[idx] / 2 + 0.04, oz]}>
          <cylinderGeometry args={[0.036, 0.046, heights[idx], 6]} />
          <meshStandardMaterial
            color={idx === 0 ? '#5EEAD4' : '#334155'}
            emissive={idx === 0 ? '#5EEAD4' : '#38BDF8'}
            emissiveIntensity={idx === 0 ? (active ? 2.3 : 1.3) : active ? 1.1 : 0.55}
            metalness={0.6}
            roughness={0.25}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function SatelliteMesh({ active }) {
  const satRef = useRef(null);
  useFrame((state) => {
    if (satRef.current) {
      satRef.current.rotation.y = state.clock.elapsedTime * 0.55;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.25} floatIntensity={0.35}>
      <group ref={satRef}>
        <mesh>
          <octahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial
            color="#E2E8F0"
            emissive="#5EEAD4"
            emissiveIntensity={active ? 2.1 : 1.1}
            metalness={0.7}
            roughness={0.2}
            toneMapped={false}
          />
        </mesh>
        {/* Solar wings */}
        <mesh position={[-0.24, 0, 0]}>
          <boxGeometry args={[0.24, 0.014, 0.11]} />
          <meshStandardMaterial
            color="#1E3A5F"
            emissive="#38BDF8"
            emissiveIntensity={0.75}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0.24, 0, 0]}>
          <boxGeometry args={[0.24, 0.014, 0.11]} />
          <meshStandardMaterial
            color="#1E3A5F"
            emissive="#38BDF8"
            emissiveIntensity={0.75}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        {/* Tether beam down toward planet surface */}
        <mesh position={[0, -0.34, 0]}>
          <cylinderGeometry args={[0.006, 0.006, 0.58, 6]} />
          <meshBasicMaterial color="#5EEAD4" transparent opacity={0.35} />
        </mesh>
      </group>
    </Float>
  );
}

function ForgeMesh({ active }) {
  const ringA = useRef(null);
  const ringB = useRef(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ringA.current) {
      ringA.current.rotation.x = t * 0.9;
      ringA.current.rotation.y = t * 0.6;
    }
    if (ringB.current) {
      ringB.current.rotation.z = -t * 1.1;
      ringB.current.rotation.x = Math.PI / 3;
    }
  });
  return (
    <group>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.18, 0.22, 0.06, 12]} />
        <meshStandardMaterial color="#1E2533" metalness={0.7} roughness={0.3} />
      </mesh>
      <group position={[0, 0.22, 0]}>
        <mesh>
          <icosahedronGeometry args={[0.075, 0]} />
          <meshStandardMaterial
            color="#E6B94C"
            emissive="#E6B94C"
            emissiveIntensity={active ? 2.4 : 1.3}
            toneMapped={false}
          />
        </mesh>
        <mesh ref={ringA}>
          <torusGeometry args={[0.145, 0.012, 8, 28]} />
          <meshStandardMaterial
            color="#5EEAD4"
            emissive="#5EEAD4"
            emissiveIntensity={active ? 1.8 : 0.9}
            toneMapped={false}
          />
        </mesh>
        <mesh ref={ringB}>
          <torusGeometry args={[0.19, 0.01, 8, 28]} />
          <meshStandardMaterial
            color="#E6B94C"
            emissive="#E6B94C"
            emissiveIntensity={active ? 1.6 : 0.8}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}

function SignalTowerMesh({ active }) {
  const pulseRef = useRef(null);
  useFrame((state) => {
    if (pulseRef.current) {
      const p = (state.clock.elapsedTime * 0.7) % 1;
      const s = 0.6 + p * 2.1;
      pulseRef.current.scale.set(s, s, s);
      pulseRef.current.material.opacity = (1 - p) * (active ? 0.85 : 0.45);
    }
  });
  return (
    <group>
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.016, 0.075, 0.32, 6]} />
        <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.34, 0]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial
          color="#5EEAD4"
          emissive="#5EEAD4"
          emissiveIntensity={active ? 2.6 : 1.4}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={pulseRef} position={[0, 0.34, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.11, 0.008, 8, 28]} />
        <meshBasicMaterial color="#5EEAD4" transparent opacity={0.6} depthWrite={false} />
      </mesh>
    </group>
  );
}

function BiomeMarker({ biome, active, onSelect }) {
  const pinWrapperRef = useRef(null);

  const { position, quaternion, surfaceNormal } = useMemo(() => {
    const r = PLANET_RADIUS + 0.05 + (biome.altitude || 0);
    const pos = latLonToVec3(biome.lat, biome.lon, r);
    const normal = new THREE.Vector3(...pos).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(UP, normal);
    return { position: pos, quaternion: quat, surfaceNormal: normal };
  }, [biome]);

  useFrame(({ camera }) => {
    if (!pinWrapperRef.current) return;
    const camDir = camera.position.clone().normalize();
    const dot = surfaceNormal.dot(camDir);
    const visible = dot > -0.05;
    pinWrapperRef.current.style.opacity = visible ? '1' : '0';
    pinWrapperRef.current.style.pointerEvents = visible ? 'auto' : 'none';
  });

  const renderShape = () => {
    switch (biome.landmark) {
      case 'observatory':
        return <ObservatoryMesh active={active} />;
      case 'pillars':
        return <ExperiencePillarsMesh active={active} />;
      case 'citadel':
        return <CitadelMesh active={active} />;
      case 'satellite':
        return <SatelliteMesh active={active} />;
      case 'forge':
        return <ForgeMesh active={active} />;
      case 'tower':
        return <SignalTowerMesh active={active} />;
      default:
        return <ObservatoryMesh active={active} />;
    }
  };

  return (
    <group
      position={position}
      quaternion={quaternion}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(biome.id);
      }}
    >
      {renderShape()}
      <Html
        position={[0, biome.landmark === 'satellite' ? 0.3 : 0.48, 0]}
        center
        zIndexRange={[4, 1]}
      >
        <div
          ref={pinWrapperRef}
          className="transition-opacity duration-300 select-none"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(biome.id);
            }}
            className={`l flex items-center gap-1.5 rounded-[99px] border cursor-pointer transition-all duration-200 whitespace-nowrap ${
              active
                ? 'bg-gold text-cocoa border-gold scale-105'
                : 'bg-[rgba(15,19,28,0.86)] text-cream border-white/20 hover:bg-cream hover:text-cocoa'
            }`}
            style={{
              height: 'calc(28 * var(--u))',
              padding: '0 calc(12 * var(--u))',
              fontSize: 'calc(12 * var(--u))',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.45)',
            }}
          >
            <span
              className="w-2 h-2 rounded-full inline-block shrink-0"
              style={{ backgroundColor: active ? '#18191B' : biome.accent }}
            />
            <span>{biome.label}</span>
          </button>
        </div>
      </Html>
    </group>
  );
}

function OrbitRings() {
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);
    if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.08;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= dt * 0.06;
  });

  return (
    <group>
      <group rotation={[Math.PI * 0.42, 0.25, 0.15]}>
        <mesh ref={ring1Ref}>
          <torusGeometry args={[PLANET_RADIUS + 0.85, 0.006, 8, 96]} />
          <meshBasicMaterial color="#E6B94C" transparent opacity={0.28} />
        </mesh>
      </group>
      <group rotation={[Math.PI * 0.62, -0.4, 0.3]}>
        <mesh ref={ring2Ref}>
          <torusGeometry args={[PLANET_RADIUS + 1.15, 0.005, 8, 96]} />
          <meshBasicMaterial color="#5EEAD4" transparent opacity={0.22} />
        </mesh>
      </group>
    </group>
  );
}

export default function Landmarks() {
  const activeBiomeId = usePlanetStore((s) => s.activeBiomeId);
  const focusBiome = usePlanetStore((s) => s.focusBiome);
  const orbitRings = usePlanetStore((s) => s.switches.orbitRings);

  return (
    <group>
      {BIOMES.map((biome) => (
        <BiomeMarker
          key={biome.id}
          biome={biome}
          active={activeBiomeId === biome.id}
          onSelect={focusBiome}
        />
      ))}
      {orbitRings && <OrbitRings />}
    </group>
  );
}
