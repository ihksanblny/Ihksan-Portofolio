/* eslint-disable react/prop-types */
import { useEffect, useRef } from 'react';
import { BIOMES } from '../../data/planetData';
import { usePlanetStore } from '../../store/usePlanetStore';

function projectToRadar(lat, lon) {
  const x = ((lon + 180) / 360) * 240;
  const y = ((90 - lat) / 180) * 120;
  return { x, y };
}

export default function OrbitalRadar({ isMobile, radarCallbackRef }) {
  const activeBiomeId = usePlanetStore((s) => s.activeBiomeId);
  const focusBiome = usePlanetStore((s) => s.focusBiome);
  const returnToOrbit = usePlanetStore((s) => s.returnToOrbit);

  const camDotRef = useRef(null);
  const coordTextRef = useRef(null);

  useEffect(() => {
    radarCallbackRef.current = (lat, lon) => {
      const { x, y } = projectToRadar(lat, lon);
      if (camDotRef.current) {
        camDotRef.current.setAttribute('transform', `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
      }
      if (coordTextRef.current) {
        const ns = lat >= 0 ? 'N' : 'S';
        const ew = lon >= 0 ? 'E' : 'W';
        coordTextRef.current.textContent = `${Math.abs(Math.round(lat))}°${ns} ${Math.abs(
          Math.round(lon)
        )}°${ew}`;
      }
    };
    return () => {
      radarCallbackRef.current = null;
    };
  }, [radarCallbackRef]);

  return (
    <div
      className="fixed pointer-events-auto hud-glass overflow-hidden"
      style={
        isMobile
          ? {
              right: '12px',
              top: '60px',
              width: '128px',
              borderRadius: '12px',
              padding: '6px',
            }
          : {
              right: 'calc(40 * var(--u))',
              top: 'calc(80 * var(--u))',
              width: 'calc(224 * var(--u))',
              borderRadius: 'calc(16 * var(--u))',
              padding: 'calc(10 * var(--u))',
            }
      }
    >
      <div className="flex items-center justify-between mb-1 px-0.5">
        <button
          type="button"
          onClick={returnToOrbit}
          className="l bg-transparent border-0 p-0 text-cream/80 hover:text-gold cursor-pointer transition-colors"
          style={{ fontSize: isMobile ? '10px' : 'calc(11 * var(--u))' }}
        >
          ORBIT RADAR
        </button>
        <span
          ref={coordTextRef}
          className="tabular-nums text-muted"
          style={{ fontSize: isMobile ? '9.5px' : 'calc(10.5 * var(--u))' }}
        >
          14°N 22°E
        </span>
      </div>

      <svg viewBox="0 0 240 120" className="w-full h-auto block rounded-[8px] bg-[#070A12]">
        {/* Equirectangular grid */}
        <line x1="0" y1="60" x2="240" y2="60" stroke="rgba(245,244,238,0.12)" strokeWidth="1" />
        <line x1="120" y1="0" x2="120" y2="120" stroke="rgba(245,244,238,0.12)" strokeWidth="1" />
        <line x1="60" y1="0" x2="60" y2="120" stroke="rgba(245,244,238,0.06)" strokeWidth="1" />
        <line x1="180" y1="0" x2="180" y2="120" stroke="rgba(245,244,238,0.06)" strokeWidth="1" />
        <line x1="0" y1="30" x2="240" y2="30" stroke="rgba(245,244,238,0.06)" strokeWidth="1" />
        <line x1="0" y1="90" x2="240" y2="90" stroke="rgba(245,244,238,0.06)" strokeWidth="1" />

        {/* Live camera reticle */}
        <g ref={camDotRef} transform="translate(135, 50)">
          <circle r="11" fill="rgba(94, 234, 212, 0.14)" stroke="rgba(94, 234, 212, 0.55)" strokeWidth="1" />
          <circle r="2.5" fill="#5EEAD4" />
        </g>

        {/* Clickable biome pins */}
        {BIOMES.map((b) => {
          const { x, y } = projectToRadar(b.lat, b.lon);
          const isActive = activeBiomeId === b.id;
          return (
            <g
              key={b.id}
              transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}
              onClick={() => focusBiome(b.id)}
              className="cursor-pointer"
            >
              <circle r="9" fill="transparent" />
              <circle
                r={isActive ? '5.5' : '3.8'}
                fill={isActive ? '#E6B94C' : b.accent}
                stroke="#07090F"
                strokeWidth="1.5"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
