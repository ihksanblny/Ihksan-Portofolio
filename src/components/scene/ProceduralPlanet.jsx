/* eslint-disable react/no-unknown-property */
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createNoise3D } from 'simplex-noise';
import { PLANET_RADIUS } from '../../data/planetData';
import { usePlanetStore } from '../../store/usePlanetStore';

function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createCloudTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 512, 256);

  const rand = mulberry32(1337);
  for (let i = 0; i < 110; i += 1) {
    const x = rand() * 512;
    const y = 24 + rand() * 208;
    const rx = 18 + rand() * 54;
    const ry = 4 + rand() * 11;
    const alpha = 0.04 + rand() * 0.11;

    const grad = ctx.createRadialGradient(x, y, 1, x, y, rx);
    grad.addColorStop(0, `rgba(245, 244, 238, ${alpha.toFixed(3)})`);
    grad.addColorStop(1, 'rgba(245, 244, 238, 0)');
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

export default function ProceduralPlanet() {
  const dayMode = usePlanetStore((s) => s.switches.dayMode);
  const atmosphere = usePlanetStore((s) => s.switches.atmosphere);

  const cloudsRef = useRef(null);
  const cityMatRef = useRef(null);
  const oceanMatRef = useRef(null);

  const { terrainGeo, cityGeo } = useMemo(() => {
    const noise3D = createNoise3D(mulberry32(2026));
    const geo = new THREE.IcosahedronGeometry(PLANET_RADIUS, 32);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    const cDeepOcean = new THREE.Color('#0B1426');
    const cShore = new THREE.Color('#1A2E44');
    const cLowLand = new THREE.Color('#192331');
    const cMidLand = new THREE.Color('#273242');
    const cRidge = new THREE.Color('#464B59');
    const cPeak = new THREE.Color('#C8A559');
    const tmpColor = new THREE.Color();
    const v = new THREE.Vector3();

    const cityPositions = [];
    const rand = mulberry32(9001);

    for (let i = 0; i < pos.count; i += 1) {
      v.fromBufferAttribute(pos, i).normalize();

      const n1 = noise3D(v.x * 1.45, v.y * 1.45, v.z * 1.45);
      const n2 = noise3D(v.x * 3.1 + 4.2, v.y * 3.1 - 1.7, v.z * 3.1 + 2.3);
      const n3 = noise3D(v.x * 6.8 - 2.1, v.y * 6.8 + 5.4, v.z * 6.8 - 3.6);
      const elev = n1 * 0.58 + n2 * 0.28 + n3 * 0.14;

      let displacement = 0;
      if (elev <= 0.02) {
        displacement = -0.025;
        tmpColor.copy(cDeepOcean).lerp(cShore, Math.max(0, (elev + 0.35) / 0.37) * 0.55);
      } else if (elev < 0.18) {
        displacement = elev * 0.22;
        tmpColor.copy(cLowLand).lerp(cMidLand, (elev - 0.02) / 0.16);
        if (rand() < 0.075) {
          const cr = PLANET_RADIUS + displacement + 0.014;
          cityPositions.push(v.x * cr, v.y * cr, v.z * cr);
        }
      } else if (elev < 0.42) {
        displacement = 0.04 + (elev - 0.18) * 0.42;
        tmpColor.copy(cMidLand).lerp(cRidge, (elev - 0.18) / 0.24);
      } else {
        displacement = 0.14 + (elev - 0.42) * 0.55;
        tmpColor.copy(cRidge).lerp(cPeak, Math.min(1, (elev - 0.42) / 0.28));
      }

      const r = PLANET_RADIUS + displacement;
      pos.setXYZ(i, v.x * r, v.y * r, v.z * r);
      colors[i * 3] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const cGeo = new THREE.BufferGeometry();
    cGeo.setAttribute('position', new THREE.Float32BufferAttribute(cityPositions, 3));

    return { terrainGeo: geo, cityGeo: cGeo };
  }, []);

  const cloudTexture = useMemo(() => createCloudTexture(), []);

  useEffect(() => {
    return () => {
      terrainGeo.dispose();
      cityGeo.dispose();
      cloudTexture.dispose();
    };
  }, [terrainGeo, cityGeo, cloudTexture]);

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);
    if (cloudsRef.current && atmosphere) {
      cloudsRef.current.rotation.y += dt * 0.022;
      cloudsRef.current.rotation.z += dt * 0.005;
    }
    if (cityMatRef.current) {
      const targetOpacity = dayMode ? 0.12 : 0.9;
      cityMatRef.current.opacity = THREE.MathUtils.lerp(
        cityMatRef.current.opacity,
        targetOpacity,
        1 - Math.exp(-5 * dt)
      );
    }
    if (oceanMatRef.current) {
      const targetColor = dayMode ? new THREE.Color('#133359') : new THREE.Color('#091326');
      oceanMatRef.current.color.lerp(targetColor, 1 - Math.exp(-4 * dt));
    }
  });

  return (
    <group>
      {/* Displaced procedural planet continents & mountains */}
      <mesh geometry={terrainGeo} receiveShadow castShadow>
        <meshStandardMaterial
          vertexColors
          roughness={0.82}
          metalness={0.14}
          flatShading
        />
      </mesh>

      {/* Smooth reflective ocean shell */}
      <mesh>
        <sphereGeometry args={[PLANET_RADIUS + 0.004, 48, 48]} />
        <meshStandardMaterial
          ref={oceanMatRef}
          color="#091326"
          roughness={0.28}
          metalness={0.55}
        />
      </mesh>

      {/* Subtle night-side glowing city clusters */}
      <points geometry={cityGeo}>
        <pointsMaterial
          ref={cityMatRef}
          color="#F3C969"
          size={0.032}
          transparent
          opacity={0.9}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Volumetric drifting cloud band */}
      {atmosphere && (
        <mesh ref={cloudsRef}>
          <sphereGeometry args={[PLANET_RADIUS + 0.13, 36, 36]} />
          <meshStandardMaterial
            map={cloudTexture}
            transparent
            opacity={dayMode ? 0.55 : 0.28}
            depthWrite={false}
            roughness={1}
          />
        </mesh>
      )}
    </group>
  );
}
