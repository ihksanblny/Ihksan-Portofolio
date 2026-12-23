/* eslint-disable react/prop-types, react/no-unknown-property */
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles, Stars } from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import ProceduralPlanet from './ProceduralPlanet';
import AtmosphereGlow from './AtmosphereGlow';
import Landmarks from './Landmarks';
import CameraRig from './CameraRig';
import { usePlanetStore } from '../../store/usePlanetStore';

function SceneLighting() {
  const dayMode = usePlanetStore((s) => s.switches.dayMode);
  const sunRef = useRef(null);
  const ambientRef = useRef(null);

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);
    const rate = 1 - Math.exp(-4 * dt);
    if (sunRef.current) {
      const targetPos = dayMode ? new THREE.Vector3(7, 5, 7) : new THREE.Vector3(-8, 3, -4);
      sunRef.current.position.lerp(targetPos, rate);
      sunRef.current.intensity = THREE.MathUtils.lerp(
        sunRef.current.intensity,
        dayMode ? 2.4 : 1.05,
        rate
      );
    }
    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        dayMode ? 0.65 : 0.28,
        rate
      );
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.28} color="#B8CBEB" />
      <directionalLight
        ref={sunRef}
        position={[-8, 3, -4]}
        intensity={1.05}
        color="#FFE9B5"
      />
      <pointLight position={[6, -4, 6]} intensity={0.75} color="#5EEAD4" />
      <pointLight position={[-5, 6, 4]} intensity={0.55} color="#E6B94C" />
    </>
  );
}

export default function PlanetCanvas({ isMobile, radarCallbackRef }) {
  const bloom = usePlanetStore((s) => s.switches.bloom);
  const maxDpr = isMobile ? 1.5 : 2;

  return (
    <div
      className="fixed inset-0 z-0 cursor-grab active:cursor-grabbing select-none"
      style={{ touchAction: 'none' }}
    >
      <Canvas
        dpr={[1, maxDpr]}
        camera={{ position: [1.4, 1.9, 6.9], fov: 42, near: 0.1, far: 140 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#07090F']} />
        <SceneLighting />

        <Stars radius={55} depth={45} count={2800} factor={3.2} saturation={0.1} fade speed={0.4} />
        <Sparkles count={45} scale={9} size={2.2} speed={0.25} opacity={0.45} color="#E6B94C" />

        <ProceduralPlanet />
        <AtmosphereGlow />
        <Landmarks />
        <CameraRig radarCallbackRef={radarCallbackRef} />

        {bloom && (
          <EffectComposer multisampling={0}>
            <Bloom
              mipmapBlur
              luminanceThreshold={1.05}
              luminanceSmoothing={0.25}
              intensity={0.65}
            />
            <Vignette eskil={false} offset={0.28} darkness={0.5} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
