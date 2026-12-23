---
name: portfolio-stack
description: >-
  Enforces the exact tech stack, folder conventions, styling setup, and lint/build
  verification for this Simple-Portofolio project. Use whenever adding features,
  pages, interactive demos, or refactoring code in this repository so the agent
  keeps the existing React 18, Vite 5, Tailwind CSS 3, Three.js / React Three Fiber,
  and Framer Motion stack without migrating frameworks or adding bloat.
---

# Portfolio Stack Guardrails

Keep the existing tech stack intact. Do not migrate to TypeScript, Next.js, or standalone single-HTML rewrites unless the user explicitly asks to replace the stack.

## Locked Tech Stack (`package.json`)

- **Bundler**: Vite 5 (`vite`, `@vitejs/plugin-react`), ESM (`"type": "module"`)
- **UI**: React 18 (`react`, `react-dom`) in **JavaScript (`.jsx` / `.js`)**
- **Styling**: Tailwind CSS 3 (`tailwindcss`, `postcss`, `autoprefixer`) + CSS custom properties in `src/index.css` and theme tokens in `tailwind.config.js`
- **3D / WebGL**: Three.js `0.155` + `@react-three/fiber` `8.18` + `@react-three/drei` `9.122`
- **Animation**: Framer Motion `12` (`motion`, `AnimatePresence`)
- **Icons / Typing**: `react-icons` `5`, `react-type-animation` `3`
- **Linting**: ESLint 9 (`eslint.config.js`)

Do not install new npm packages when existing dependencies or browser APIs already solve the problem.

## Project Layout

- `index.html`: Document shell and Google Fonts `<link>` tags
- `src/main.jsx`: React entry point
- `src/App.jsx`: Top-level layout / view composition
- `src/index.css`: Tailwind directives, CSS variables, utility classes
- `src/components/`: UI and R3F 3D components (`.jsx`)
- `src/data/`: Static config, node/pin definitions, project arrays (`.js`)
- `src/hooks/` & `src/workers/`: Add only when needed for complex interactive scenes or Web Workers
- `public/`: Static images and assets

## Code & Lint Conventions

1. **JavaScript JSX only** — no `.ts`/`.tsx` files.
2. **ESLint compliance** — `eslint.config.js` enables `react/recommended`, `react/jsx-runtime`, `react-hooks/recommended`, and `react-refresh/only-export-components`.
   - Declare props cleanly or disable `react/prop-types` only on files where needed if prop-types is not installed.
   - Keep pure data/helpers outside component files so `react-refresh/only-export-components` stays clean.
   - In Web Worker files, declare worker globals via `/* global self, importScripts, ... */` so ESLint passes without errors.
3. **Tailwind + CSS tokens** — extend `tailwind.config.js` for new fonts/colours and use CSS variables (`--u`, etc.) for fluid design-unit layouts rather than fighting Tailwind with inline `<style>` tags.

## Verification

After any code change, run:

```bash
npm run lint
npm run build
```

Both must exit with code 0 before finishing.
