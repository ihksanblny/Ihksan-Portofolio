import { create } from 'zustand';
import { BIOMES } from '../data/planetData';

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const usePlanetStore = create((set, get) => ({
  loaded: false,
  loadProgress: 0,
  cameraMode: 'orbit', // 'orbit' | 'biome'
  activeBiomeId: null, // null when in free orbit overview, or biome id
  lastBiomeId: 'experience',
  drawerOpen: false,
  drawerTab: 'experience', // 'experience' | 'projects' | 'skills' | 'contact'
  selectedSkill: null,
  selectedProjectFilter: 'All',
  reducedMotion: prefersReducedMotion,
  switches: {
    dayMode: false, // Night-horizon obsidian/gold/cyan by default; switchable live!
    atmosphere: true,
    orbitRings: true,
    autoSpin: !prefersReducedMotion,
    bloom: !prefersReducedMotion,
  },
  cameraAngles: { lat: 14, lon: 22 }, // Updated imperatively via ref or throttled for radar

  setLoaded: (loaded) => set({ loaded, loadProgress: loaded ? 1 : get().loadProgress }),
  setLoadProgress: (loadProgress) => set({ loadProgress }),

  focusBiome: (biomeId) =>
    set({
      cameraMode: 'biome',
      activeBiomeId: biomeId,
      lastBiomeId: biomeId,
      drawerOpen: false,
    }),

  returnToOrbit: () =>
    set({
      cameraMode: 'orbit',
      activeBiomeId: null,
    }),

  stepBiome: (delta) => {
    const { activeBiomeId } = get();
    const curIdx = activeBiomeId ? BIOMES.findIndex((b) => b.id === activeBiomeId) : -1;
    let nextIdx;
    if (curIdx === -1) {
      nextIdx = delta > 0 ? 0 : BIOMES.length - 1;
    } else {
      nextIdx = (curIdx + delta + BIOMES.length) % BIOMES.length;
    }
    const next = BIOMES[nextIdx];
    set({
      cameraMode: 'biome',
      activeBiomeId: next.id,
      lastBiomeId: next.id,
      drawerOpen: false,
    });
  },

  toggleSwitch: (id) =>
    set((state) => ({
      switches: { ...state.switches, [id]: !state.switches[id] },
    })),

  openDrawer: (tab) =>
    set((state) => ({
      drawerOpen: true,
      drawerTab: tab || state.drawerTab,
    })),

  toggleDrawer: () => set((state) => ({ drawerOpen: !state.drawerOpen })),
  closeDrawer: () => set({ drawerOpen: false }),
  setDrawerTab: (drawerTab) => set({ drawerTab }),
  setSelectedSkill: (selectedSkill) => set({ selectedSkill }),
  setSelectedProjectFilter: (selectedProjectFilter) => set({ selectedProjectFilter }),
}));
