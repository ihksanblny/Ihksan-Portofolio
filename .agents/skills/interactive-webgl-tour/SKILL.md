---
name: interactive-webgl-tour
description: >-
  Guides building photoreal full-screen interactive walkthrough tours (isometric
  dollhouse, multi-switch live shader compositing, WebCodecs/mp4box video-clip
  transitions, 21:9 pan-around rooms, interactive pins, minimap, and cart/setup
  drawer) inside this repo's React 18 + Vite 5 + Tailwind CSS 3 + Three.js/R3F +
  Framer Motion stack. Use when implementing Bowl Room or similar interactive
  WebGL tour experiences.
---

# Interactive WebGL Tour (React + R3F + Tailwind + Framer Motion)

Use this workflow when building a full-screen interactive shader/video walkthrough inside this portfolio's exact stack.

## 1. Architecture Map

Split cleanly into focused modules — no monolithic single HTML file, no extra npm packages:

- `src/data/<tour>Data.js`: Node definitions, asset URLs + resizer helper, clip URLs, 17-point playback LUTs, duplicate frame skip lists, switch metadata, pin coordinates/copy, minimap path waypoints.
- `src/workers/clipWorker.js`: Classic Web Worker using `importScripts('https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js')` + `VideoDecoder` + `OffscreenCanvas` to decode MP4 clips into sorted JPEG `Blob` arrays (quality `0.87`). Instantiate from Vite via `new Worker(new URL('../workers/clipWorker.js', import.meta.url))` (omit `{ type: 'module' }` so `importScripts` works).
- `src/hooks/useTourEngine.js`: Mutable simulation state in refs (position, velocity, look, parallax, switch weights, active trip easing, worker pool with max 2 concurrent workers + priority queue, 7-frame `createImageBitmap` lookahead / 40-frame LRU cache) so 60–120 Hz motion never triggers unnecessary React re-renders; emit lightweight UI snapshots only when discrete UI state changes (active node, settled flag, progress %, walk mode, switch toggles).
- `src/components/<Tour>Canvas.jsx`: Full-screen `@react-three/fiber` `<Canvas>` running a single clip-space triangle `THREE.ShaderMaterial` (or `THREE.RawShaderMaterial`) with `frameloop="demand"`.
- `src/components/<Tour>UI.jsx` (and small subcomponents for pins, minimap, setup drawer, loader): Tailwind CSS 3 + CSS `--u` fluid design units + Framer Motion (`motion`, `AnimatePresence`) with `ease: [0.2, 0.7, 0.2, 1]`.

## 2. Three.js r155 + R3F Shader Rules (Critical)

Three.js `0.155` applies sRGB output encoding and ACESFilmic tone mapping by default, which will wash out or colour-shift raw photo/video shader math unless explicitly disabled:

1. Configure `<Canvas>` with:
   - `frameloop="demand"` (call `invalidate()` only when camera, switch weights, textures, or resize change)
   - `dpr={[1, isSmallScreen ? 2 : 1.5]}`
   - `gl={{ antialias: false, powerPreference: 'high-performance', toneMapping: THREE.NoToneMapping, outputColorSpace: THREE.LinearSRGBColorSpace }}`
   - `flat` and `linear` props on `<Canvas>` so R3F keeps linear/no-tonemap passthrough.
2. Render a single full-screen clip-space triangle (`BufferGeometry` with 3 vertices `[-1,-1,0, 3,-1,0, -1,3,0]`) with `frustumCulled={false}`, `depthTest={false}`, `depthWrite={false}`, `toneMapped={false}`.
3. Configure photo and video-frame `THREE.Texture` instances with:
   - `colorSpace = THREE.NoColorSpace` (raw RGB passthrough matching WebGL 1 shaders)
   - `minFilter = THREE.LinearFilter`, `magFilter = THREE.LinearFilter`, `generateMipmaps = false`
   - `wrapS = THREE.ClampToEdgeWrapping`, `wrapT = THREE.ClampToEdgeWrapping`
   - Reuse a fixed pool of 6 `THREE.Texture` slots for video frames; upload photos one at a time and only while standing still.

## 3. Shader Compositing & Film Pipeline

- **Switch compositing order**: Start from base `b` -> mix replacing layers (decks outside shutter rect, shutter inside feathered rect) -> apply floodlights-off layer (using the combined "floodlights off + decks/shutter" photo wherever decks or shutter replaced pixels to prevent ghosts) -> multiply emissive layers (`q * (photo + 0.012) / (b + 0.012)`), fading emissive multiply inside the shutter rect as shutter weight rises.
- **Film playback**: Filter out duplicate frames per clip, interpolate fractionally between neighbouring frames, apply the dark colour-transform matrix `M * color + offset` (preserving high `r - b` neon pixels) when lights are off, and crossfade from film to sharp photo over `0.2s` on arrival.
- **Fallback**: When `VideoDecoder` or `OffscreenCanvas` is unavailable, or `matchMedia('(prefers-reduced-motion: reduce)').matches`, skip clip workers entirely and cut straight to the target node photo while keeping all switches, pins, minimap, and setup panel functional.

## 4. UI, Layout & Accessibility

- Lock viewport to fixed `100vw × 100dvh` with `overflow: hidden` — zero page scrollbars or horizontal overflow at any viewport width.
- Put fluid design unit `--u` and palette variables in `src/index.css`, and register display/body font families in `tailwind.config.js` + Google Fonts in `index.html`.
- Never place dark scrims, gradients, or text shadows behind text on photos when the spec forbids them.
- Implement full ARIA roles (`role="switch"`, `aria-checked`, `aria-pressed`, `aria-current`, `aria-live="polite"`) and visible focus rings (`2.5px` near-black, `3px` offset).
- Support mobile layout (`<= 820px`) including horizontal scrollable pill rows and `env(safe-area-inset-bottom)`.

## 5. Verification Checklist

1. Run `npm run lint` and `npm run build` — both must pass cleanly.
2. Verify all switch combinations in 3D view produce no ghost decks, colour fringes, or shutter speckles, and neon glows with floodlights off.
3. Verify multi-hop navigation, W/S walk, A/D + drag look, wheel walk, Escape hierarchy, pin pop-cards, and minimap tracking.
4. Check desktop (1440×800) and mobile (≤820px) for zero scrollbars and zero horizontal overflow.
