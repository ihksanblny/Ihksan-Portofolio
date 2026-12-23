/* eslint-disable react/no-unknown-property */
import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PLANET_RADIUS } from '../../data/planetData';
import { usePlanetStore } from '../../store/usePlanetStore';

const VERT = `
varying vec3 vNormalWorld;
varying vec3 vViewDir;

void main() {
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - worldPos.xyz);
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

const FRAG = `
uniform vec3 uColorInner;
uniform vec3 uColorOuter;
uniform float uIntensity;

varying vec3 vNormalWorld;
varying vec3 vViewDir;

void main() {
  float ndv = clamp(dot(-vNormalWorld, vViewDir), 0.0, 1.0);
  float rim = pow(1.0 - ndv, 3.0);
  vec3 col = mix(uColorInner, uColorOuter, rim);
  float alpha = rim * uIntensity;
  gl_FragColor = vec4(col, alpha);
}
`;

export default function AtmosphereGlow() {
  const atmosphere = usePlanetStore((s) => s.switches.atmosphere);
  const dayMode = usePlanetStore((s) => s.switches.dayMode);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uColorInner: { value: new THREE.Color('#5EEAD4') },
          uColorOuter: { value: new THREE.Color('#E6B94C') },
          uIntensity: { value: 0.78 },
        },
      }),
    []
  );

  useEffect(() => () => material.dispose(), [material]);

  const nightInner = useMemo(() => new THREE.Color('#5EEAD4'), []);
  const nightOuter = useMemo(() => new THREE.Color('#E6B94C'), []);
  const dayInner = useMemo(() => new THREE.Color('#60A5FA'), []);
  const dayOuter = useMemo(() => new THREE.Color('#FDE68A'), []);

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);
    const rate = 1 - Math.exp(-5 * dt);
    material.uniforms.uColorInner.value.lerp(dayMode ? dayInner : nightInner, rate);
    material.uniforms.uColorOuter.value.lerp(dayMode ? dayOuter : nightOuter, rate);
    const targetIntensity = atmosphere ? (dayMode ? 0.92 : 0.78) : 0;
    material.uniforms.uIntensity.value = THREE.MathUtils.lerp(
      material.uniforms.uIntensity.value,
      targetIntensity,
      rate
    );
  });

  return (
    <mesh material={material}>
      <sphereGeometry args={[PLANET_RADIUS + 0.32, 48, 48]} />
    </mesh>
  );
}
