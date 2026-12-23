/* eslint-disable react/prop-types */
import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CameraControls } from '@react-three/drei';
import * as THREE from 'three';
import { BIOMES, PLANET_RADIUS, latLonToVec3 } from '../../data/planetData';
import { usePlanetStore } from '../../store/usePlanetStore';

export default function CameraRig({ radarCallbackRef }) {
  const controlsRef = useRef(null);
  const isInteractingRef = useRef(false);
  const { camera } = useThree();

  const cameraMode = usePlanetStore((s) => s.cameraMode);
  const activeBiomeId = usePlanetStore((s) => s.activeBiomeId);
  const autoSpin = usePlanetStore((s) => s.switches.autoSpin);
  const reducedMotion = usePlanetStore((s) => s.reducedMotion);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    const smooth = !reducedMotion;

    if (cameraMode === 'biome' && activeBiomeId) {
      const biome = BIOMES.find((b) => b.id === activeBiomeId);
      if (!biome) return;

      const surfaceR = PLANET_RADIUS + 0.15 + (biome.altitude || 0);
      const targetPos = new THREE.Vector3(...latLonToVec3(biome.lat, biome.lon, surfaceR));
      const normal = targetPos.clone().normalize();

      // Offset slightly along tangent so landmark frames cleanly beside the right-hand card
      const worldUp = new THREE.Vector3(0, 1, 0);
      const tangentRight = new THREE.Vector3().crossVectors(worldUp, normal).normalize();
      if (tangentRight.lengthSq() < 0.001) tangentRight.set(1, 0, 0);
      const tangentUp = new THREE.Vector3().crossVectors(normal, tangentRight).normalize();

      const camDist = biome.cameraDist || 5.0;
      const camPos = normal
        .clone()
        .multiplyScalar(camDist)
        .addScaledVector(tangentRight, 0.55)
        .addScaledVector(tangentUp, 0.35);

      const lookTarget = targetPos.clone().addScaledVector(tangentRight, 0.35);

      controls.setLookAt(
        camPos.x,
        camPos.y,
        camPos.z,
        lookTarget.x,
        lookTarget.y,
        lookTarget.z,
        smooth
      );
    } else {
      // Orbit overview
      const curDir = camera.position.clone().normalize();
      if (curDir.lengthSq() < 0.01) curDir.set(0.25, 0.28, 0.92).normalize();
      const orbitPos = curDir.multiplyScalar(7.1);
      controls.setLookAt(orbitPos.x, Math.max(-2.5, Math.min(3.5, orbitPos.y)), orbitPos.z, 0, 0, 0, smooth);
    }
  }, [cameraMode, activeBiomeId, reducedMotion, camera]);

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);
    const controls = controlsRef.current;

    if (controls && cameraMode === 'orbit' && autoSpin && !isInteractingRef.current) {
      controls.azimuthAngle += dt * 0.11;
    }

    if (radarCallbackRef && radarCallbackRef.current) {
      const p = camera.position;
      const r = p.length() || 1;
      const lat = 90 - (Math.acos(THREE.MathUtils.clamp(p.y / r, -1, 1)) * 180) / Math.PI;
      const lon = ((Math.atan2(p.z, -p.x) * 180) / Math.PI) - 180;
      const normLon = ((((lon + 180) % 360) + 360) % 360) - 180;
      radarCallbackRef.current(lat, normLon);
    }
  });

  return (
    <CameraControls
      ref={controlsRef}
      makeDefault
      minDistance={3.8}
      maxDistance={9.8}
      smoothTime={0.65}
      draggingSmoothTime={0.18}
      polarAngle={Math.PI * 0.42}
      onStart={() => {
        isInteractingRef.current = true;
      }}
      onEnd={() => {
        isInteractingRef.current = false;
      }}
    />
  );
}
