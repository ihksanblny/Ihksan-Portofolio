import { useEffect, useRef, useState } from 'react';
import PlanetCanvas from './components/scene/PlanetCanvas';
import PlanetHUD from './components/ui/PlanetHUD';
import { usePlanetStore } from './store/usePlanetStore';

export default function App() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 820 : false
  );
  const radarCallbackRef = useRef(null);

  const setLoaded = usePlanetStore((s) => s.setLoaded);
  const setLoadProgress = usePlanetStore((s) => s.setLoadProgress);
  const stepBiome = usePlanetStore((s) => s.stepBiome);
  const returnToOrbit = usePlanetStore((s) => s.returnToOrbit);
  const closeDrawer = usePlanetStore((s) => s.closeDrawer);

  const reducedMotion = usePlanetStore((s) => s.reducedMotion);

  // Smooth, cinematic intro sequence (~2.2s fill + brief 100% pause before curtain wipe)
  useEffect(() => {
    let cancelled = false;
    let rafId = 0;
    let holdTimer = 0;
    let fontsDone = false;

    const fontsReady =
      document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([fontsReady, new Promise((r) => setTimeout(r, 2500))]).then(() => {
      fontsDone = true;
    });

    const minDuration = reducedMotion ? 250 : 2100;
    const holdDelay = reducedMotion ? 0 : 280;
    const start = performance.now();

    const tick = (now) => {
      if (cancelled) return;
      const raw = Math.min(1, (now - start) / minDuration);
      // Smooth ease-in-out with gentle pacing so the fill sweeps clearly across every letter
      const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      const capped = fontsDone ? eased : Math.min(0.94, eased);
      setLoadProgress(capped);

      if (raw >= 1 && fontsDone) {
        setLoadProgress(1);
        holdTimer = setTimeout(() => {
          if (!cancelled) setLoaded(true);
        }, holdDelay);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (holdTimer) clearTimeout(holdTimer);
    };
  }, [reducedMotion, setLoaded, setLoadProgress]);

  // Viewport & keyboard navigation
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 820);

    const handleKeyDown = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

      if (e.key === 'Escape') {
        const state = usePlanetStore.getState();
        if (state.drawerOpen) {
          closeDrawer();
        } else if (state.cameraMode === 'biome') {
          returnToOrbit();
        }
        return;
      }

      const k = e.key.toLowerCase();
      if (k === 'w' || e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        stepBiome(1);
      } else if (k === 's' || e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        stepBiome(-1);
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeDrawer, returnToOrbit, stepBiome]);

  return (
    <main className="fixed inset-0 w-screen h-screen overflow-hidden bg-space select-none">
      <PlanetCanvas isMobile={isMobile} radarCallbackRef={radarCallbackRef} />
      <PlanetHUD isMobile={isMobile} radarCallbackRef={radarCallbackRef} />
    </main>
  );
}
