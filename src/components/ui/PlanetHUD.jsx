/* eslint-disable react/prop-types */
import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ALL_PROJECTS,
  BIOMES,
  ENV_SWITCHES,
  PROFILE,
} from '../../data/planetData';
import { usePlanetStore } from '../../store/usePlanetStore';
import OrbitalRadar from './OrbitalRadar';
import BiomeOverlayCard from './BiomeOverlayCard';
import PortfolioDrawer from './PortfolioDrawer';
import PlanetLoader from './PlanetLoader';

const EASE = [0.2, 0.7, 0.2, 1];

export default function PlanetHUD({ isMobile, radarCallbackRef }) {
  const cameraMode = usePlanetStore((s) => s.cameraMode);
  const activeBiomeId = usePlanetStore((s) => s.activeBiomeId);
  const lastBiomeId = usePlanetStore((s) => s.lastBiomeId);
  const switches = usePlanetStore((s) => s.switches);
  const drawerOpen = usePlanetStore((s) => s.drawerOpen);

  const focusBiome = usePlanetStore((s) => s.focusBiome);
  const returnToOrbit = usePlanetStore((s) => s.returnToOrbit);
  const toggleSwitch = usePlanetStore((s) => s.toggleSwitch);
  const toggleDrawer = usePlanetStore((s) => s.toggleDrawer);

  const [showHint, setShowHint] = useState(true);
  const chipRefs = useRef(new Map());

  const activeBiome = useMemo(
    () => BIOMES.find((b) => b.id === activeBiomeId) || null,
    [activeBiomeId]
  );

  // Auto-hide hint after first few interactions or timeout
  useEffect(() => {
    const dismiss = () => setShowHint(false);
    const timer = setTimeout(dismiss, 9000);
    window.addEventListener('pointerdown', dismiss, { once: true });
    window.addEventListener('keydown', dismiss, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('pointerdown', dismiss);
      window.removeEventListener('keydown', dismiss);
    };
  }, []);

  // Scroll active biome chip into view on mobile
  useEffect(() => {
    if (!isMobile || !activeBiomeId) return;
    const el = chipRefs.current.get(activeBiomeId);
    if (el && el.scrollIntoView) {
      el.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }
  }, [activeBiomeId, isMobile]);

  const headingTitle = activeBiome ? activeBiome.heading : PROFILE.name;
  const headingSubtitle = activeBiome
    ? activeBiome.subtitle
    : `${PROFILE.role.toUpperCase()} · PLANET PORTFOLIO`;
  const headingBody = activeBiome
    ? activeBiome.paragraph
    : 'Orbit freely, flip a switch, or land on any zone to inspect my experience & projects.';

  return (
    <>
      <div className="fixed inset-0 z-[5] pointer-events-none">
        {/* Top-left Logo */}
        <button
          type="button"
          onClick={returnToOrbit}
          className="d d-logo fixed pointer-events-auto bg-transparent border-0 p-0 cursor-pointer text-left text-cream hover:text-gold transition-colors"
          style={
            isMobile
              ? { left: '16px', top: '16px', fontSize: '22px' }
              : {
                  left: 'calc(40 * var(--u))',
                  top: 'calc(26 * var(--u))',
                  fontSize: 'calc(32 * var(--u))',
                }
          }
        >
          {PROFILE.shortName}
        </button>

        {/* Top-center View Tabs */}
        <nav
          aria-label="View mode"
          className="fixed pointer-events-auto hud-glass flex items-center rounded-[99px]"
          style={
            isMobile
              ? {
                  left: '12px',
                  top: '60px',
                  height: '40px',
                  padding: '3px',
                }
              : {
                  left: '50%',
                  transform: 'translateX(-50%)',
                  top: 'calc(22 * var(--u))',
                  height: 'calc(44 * var(--u))',
                  padding: 'calc(4 * var(--u))',
                }
          }
        >
          {[
            {
              id: 'orbit',
              label: 'Orbit',
              active: cameraMode === 'orbit',
              onClick: returnToOrbit,
            },
            {
              id: 'explore',
              label: 'Explore',
              active: cameraMode === 'biome' && activeBiomeId !== 'experience',
              onClick: () => focusBiome(lastBiomeId === 'experience' ? 'projects' : lastBiomeId),
            },
            {
              id: 'experience',
              label: 'Experience',
              active: cameraMode === 'biome' && activeBiomeId === 'experience',
              onClick: () => focusBiome('experience'),
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={tab.active}
              onClick={tab.onClick}
              className={`l h-full rounded-[99px] border-0 cursor-pointer transition-colors duration-200 whitespace-nowrap ${
                tab.active
                  ? 'bg-gold text-cocoa'
                  : 'bg-transparent text-cream hover:bg-white/10'
              }`}
              style={{
                padding: isMobile ? '0 12px' : '0 calc(20 * var(--u))',
                fontSize: isMobile ? '12.5px' : 'calc(14 * var(--u))',
              }}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Top-right Portfolio & CV Drawer Button */}
        <button
          type="button"
          aria-expanded={drawerOpen}
          onClick={toggleDrawer}
          className="l fixed pointer-events-auto flex items-center rounded-[99px] bg-cream hover:bg-gold text-cocoa border-0 cursor-pointer transition-colors duration-200"
          style={
            isMobile
              ? {
                  right: '12px',
                  top: '10px',
                  height: '38px',
                  paddingLeft: '12px',
                  paddingRight: '6px',
                  gap: '7px',
                  fontSize: '12.5px',
                }
              : {
                  right: 'calc(40 * var(--u))',
                  top: 'calc(22 * var(--u))',
                  height: 'calc(44 * var(--u))',
                  paddingLeft: 'calc(18 * var(--u))',
                  paddingRight: 'calc(8 * var(--u))',
                  gap: 'calc(10 * var(--u))',
                  fontSize: 'calc(14 * var(--u))',
                }
          }
        >
          <span>{isMobile ? 'Portfolio' : 'Portfolio & CV'}</span>
          <span
            className="l rounded-full bg-cocoa text-gold flex items-center justify-center tabular-nums"
            style={
              isMobile
                ? { width: '24px', height: '24px', fontSize: '12px' }
                : {
                    width: 'calc(28 * var(--u))',
                    height: 'calc(28 * var(--u))',
                    fontSize: 'calc(13 * var(--u))',
                  }
            }
          >
            {ALL_PROJECTS.length}
          </span>
        </button>

        {/* Heading & Narrative */}
        <div
          aria-live="polite"
          className="fixed pointer-events-none"
          style={
            isMobile
              ? { left: '16px', top: '112px', width: '210px' }
              : {
                  left: 'calc(40 * var(--u))',
                  top: 'calc(96 * var(--u))',
                  width: 'calc(340 * var(--u))',
                }
          }
        >
          <motion.div
            key={`sub-${activeBiomeId || 'orbit'}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="l text-gold tracking-wider mb-1.5"
            style={{ fontSize: isMobile ? '10.5px' : 'calc(12 * var(--u))' }}
          >
            {headingSubtitle}
          </motion.div>
          <motion.h1
            key={`h-${activeBiomeId || 'orbit'}`}
            initial={{ y: '0.32em', filter: 'blur(6px)', opacity: 0 }}
            animate={{ y: 0, filter: 'blur(0px)', opacity: 1 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="d text-cream m-0"
            style={{ fontSize: isMobile ? '36px' : 'calc(66 * var(--u))' }}
          >
            {headingTitle}
          </motion.h1>
          <motion.p
            key={`p-${activeBiomeId || 'orbit'}`}
            initial={{ y: '0.32em', filter: 'blur(6px)', opacity: 0 }}
            animate={{ y: 0, filter: 'blur(0px)', opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.07, ease: EASE }}
            className="text-cream/85 m-0"
            style={
              isMobile
                ? { fontSize: '13.5px', lineHeight: 1.35, marginTop: '6px' }
                : {
                    fontSize: 'calc(16.5 * var(--u))',
                    lineHeight: 1.36,
                    maxWidth: 'calc(290 * var(--u))',
                    marginTop: 'calc(12 * var(--u))',
                  }
            }
          >
            {headingBody}
          </motion.p>
        </div>

        {/* 5 Live Planet Switches */}
        {isMobile ? (
          <div
            className="fixed left-0 right-0 pointer-events-auto flex items-center gap-2 overflow-x-auto no-scrollbar px-3"
            style={{ bottom: 'calc(62px + env(safe-area-inset-bottom, 0px))' }}
          >
            {ENV_SWITCHES.map((sw) => {
              const isOn = switches[sw.id];
              return (
                <button
                  key={sw.id}
                  type="button"
                  role="switch"
                  aria-checked={isOn}
                  onClick={() => toggleSwitch(sw.id)}
                  className="hud-glass shrink-0 flex items-center gap-2 rounded-[99px] cursor-pointer px-3 text-cream"
                  style={{ height: '40px', fontSize: '13px', fontWeight: 600 }}
                >
                  <span className="whitespace-nowrap">{sw.label}</span>
                  <span
                    className="relative inline-block rounded-[99px] transition-colors duration-300"
                    style={{
                      width: '36px',
                      height: '20px',
                      backgroundColor: isOn ? 'var(--gold)' : 'var(--track-off)',
                    }}
                  >
                    <span
                      className="absolute top-[2px] left-[2px] rounded-full transition-transform duration-300 ease-tour"
                      style={{
                        width: '16px',
                        height: '16px',
                        backgroundColor: isOn ? '#18191B' : '#F5F4EE',
                        transform: isOn ? 'translateX(16px)' : 'translateX(0)',
                      }}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div
            className="fixed pointer-events-auto hud-glass"
            style={{
              left: 'calc(40 * var(--u))',
              bottom: 'calc(104 * var(--u))',
              width: 'calc(228 * var(--u))',
              padding: 'calc(8 * var(--u)) calc(16 * var(--u))',
              borderRadius: 'calc(16 * var(--u))',
            }}
          >
            {ENV_SWITCHES.map((sw, idx) => {
              const isOn = switches[sw.id];
              return (
                <button
                  key={sw.id}
                  type="button"
                  role="switch"
                  aria-checked={isOn}
                  onClick={() => toggleSwitch(sw.id)}
                  className="w-full flex items-center justify-between bg-transparent border-0 p-0 cursor-pointer text-cream"
                  style={{
                    height: 'calc(40 * var(--u))',
                    fontSize: 'calc(14.5 * var(--u))',
                    fontWeight: 600,
                    borderTop: idx > 0 ? '1px solid var(--line)' : 'none',
                  }}
                >
                  <span>{sw.label}</span>
                  <span
                    className="relative inline-block rounded-[99px] transition-colors duration-300 shrink-0"
                    style={{
                      width: 'calc(40 * var(--u))',
                      height: 'calc(22 * var(--u))',
                      backgroundColor: isOn ? 'var(--gold)' : 'var(--track-off)',
                    }}
                  >
                    <span
                      className="absolute rounded-full transition-transform duration-[320ms] ease-tour"
                      style={{
                        top: 'calc(3 * var(--u))',
                        left: 'calc(3 * var(--u))',
                        width: 'calc(16 * var(--u))',
                        height: 'calc(16 * var(--u))',
                        backgroundColor: isOn ? '#18191B' : '#F5F4EE',
                        transform: isOn ? 'translateX(calc(18 * var(--u)))' : 'translateX(0)',
                      }}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Hint pill */}
        {showHint && !isMobile && (
          <div
            className="fixed left-1/2 -translate-x-1/2 pointer-events-none flex items-center gap-2 rounded-[99px] hud-glass text-cream/90 whitespace-nowrap"
            style={{
              bottom: 'calc(88 * var(--u))',
              padding: 'calc(7 * var(--u)) calc(15 * var(--u))',
              fontSize: 'calc(13.5 * var(--u))',
            }}
          >
            <kbd className="l rounded-[5px] bg-gold text-cocoa px-1.5 py-0.5 text-xs">Drag</kbd>
            <span>to orbit planet ·</span>
            <kbd className="l rounded-[5px] bg-white/15 text-cream px-1.5 py-0.5 text-xs">
              ← →
            </kbd>
            <span>to visit biomes</span>
          </div>
        )}

        {/* Bottom Biome Navigation Chips */}
        {isMobile ? (
          <nav
            aria-label="Planet zones"
            className="fixed left-0 right-0 pointer-events-auto flex items-center gap-2 overflow-x-auto no-scrollbar px-3"
            style={{ bottom: 'calc(12px + env(safe-area-inset-bottom, 0px))' }}
          >
            {BIOMES.map((biome) => {
              const isCurrent = activeBiomeId === biome.id;
              return (
                <button
                  key={biome.id}
                  ref={(el) => {
                    if (el) chipRefs.current.set(biome.id, el);
                    else chipRefs.current.delete(biome.id);
                  }}
                  type="button"
                  aria-current={isCurrent ? 'location' : undefined}
                  onClick={() => focusBiome(biome.id)}
                  className={`l shrink-0 rounded-[99px] cursor-pointer transition-colors whitespace-nowrap ${
                    isCurrent
                      ? 'bg-gold text-cocoa border border-gold'
                      : 'hud-glass text-cream'
                  }`}
                  style={{ height: '42px', padding: '0 16px', fontSize: '13.5px' }}
                >
                  {biome.label}
                </button>
              );
            })}
          </nav>
        ) : (
          <nav
            aria-label="Planet zones"
            className="fixed left-1/2 -translate-x-1/2 pointer-events-auto hud-glass flex items-center rounded-[99px]"
            style={{
              bottom: 'calc(28 * var(--u))',
              padding: 'calc(5 * var(--u))',
              gap: 'calc(5 * var(--u))',
            }}
          >
            {BIOMES.map((biome) => {
              const isCurrent = activeBiomeId === biome.id;
              return (
                <button
                  key={biome.id}
                  type="button"
                  aria-current={isCurrent ? 'location' : undefined}
                  onClick={() => focusBiome(biome.id)}
                  className={`l rounded-[99px] border-0 cursor-pointer transition-colors duration-200 whitespace-nowrap ${
                    isCurrent
                      ? 'bg-gold text-cocoa'
                      : 'bg-transparent text-cream hover:bg-white/10'
                  }`}
                  style={{
                    height: 'calc(38 * var(--u))',
                    padding: '0 calc(18 * var(--u))',
                    fontSize: 'calc(14 * var(--u))',
                  }}
                >
                  {biome.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Top-right Orbital Radar Minimap */}
        <OrbitalRadar isMobile={isMobile} radarCallbackRef={radarCallbackRef} />
      </div>

      {/* Active Biome Detail Overlay */}
      <BiomeOverlayCard isMobile={isMobile} />

      {/* Full Recruiter Portfolio & CV Drawer */}
      <PortfolioDrawer isMobile={isMobile} />

      {/* Initial Loader */}
      <PlanetLoader />
    </>
  );
}
