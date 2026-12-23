import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../../data/planetData';
import { usePlanetStore } from '../../store/usePlanetStore';

const LOADER_EASE = [0.7, 0, 0.2, 1];

function getStatusLabel(pct) {
  if (pct < 34) return 'Generating Procedural Terrain';
  if (pct < 68) return 'Aligning Biomes & Experience Ridge';
  if (pct < 100) return 'Syncing Projects & Orbital Telemetry';
  return `Orbit Locked · ${PROFILE.role}`;
}

export default function PlanetLoader() {
  const loaded = usePlanetStore((s) => s.loaded);
  const loadProgress = usePlanetStore((s) => s.loadProgress);
  const pct = Math.min(100, Math.round(loadProgress * 100));

  return (
    <AnimatePresence>
      {!loaded && (
        <motion.div
          key="planet-loader"
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.85, ease: LOADER_EASE }}
          className="fixed inset-0 z-[30] bg-space flex flex-col items-center justify-center select-none px-4"
        >
          <div
            className="relative d text-center"
            style={{ fontSize: 'clamp(40px, 8.5vw, 126px)' }}
          >
            <span style={{ color: 'rgba(245, 244, 238, 0.14)' }}>{PROFILE.shortName}</span>
            <span
              aria-hidden="true"
              className="absolute inset-0 text-cream"
              style={{
                clipPath: `inset(0 ${Math.max(0, (1 - loadProgress) * 100).toFixed(2)}% 0 0)`,
              }}
            >
              {PROFILE.shortName}
            </span>
          </div>

          <div className="w-56 h-[2px] bg-white/10 rounded-full overflow-hidden mt-6">
            <div
              className="h-full bg-gold"
              style={{ width: `${(loadProgress * 100).toFixed(2)}%` }}
            />
          </div>

          <div className="flex items-center gap-3 mt-3.5">
            <span className="l text-gold/85 tracking-[0.2em] uppercase text-xs">
              {getStatusLabel(pct)}
            </span>
            <span className="l text-cream/70 tabular-nums text-xs">
              {String(pct).padStart(2, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
