# ChronoVault

A cinematic, full-screen browser puzzle game where players sequentially crack 10 classified underground vaults. Futuristic cartoon bunker aesthetic with a sarcastic robot mascot (GLITCH), animated vault doors, CRT effects, and dramatic unlocking cinematics.

## Run & Operate

- `pnpm --filter @workspace/chronovault run dev` — run the game (served via workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (not needed for game; port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Game: React + Vite + Tailwind CSS + Framer Motion
- State: localStorage (no backend needed)
- Fonts: Rajdhani (display) + Share Tech Mono (terminal/mono)
- API: Express 5 (scaffolded, unused by game)
- DB: PostgreSQL + Drizzle ORM (scaffolded, unused by game)

## Where things live

- `artifacts/chronovault/` — the ChronoVault game frontend
- `artifacts/chronovault/src/App.tsx` — main game state & screen router
- `artifacts/chronovault/src/data/vaults.ts` — all 10 vault definitions (passwords, clue URLs, themes)
- `artifacts/chronovault/src/hooks/useGameState.ts` — localStorage save system
- `artifacts/chronovault/src/components/` — game screens and UI components
- `artifacts/chronovault/src/index.css` — global bunker theme (dark palette, CRT, glitch keyframes)

## Architecture decisions

- Pure frontend, no backend — vault passwords and clue links are hardcoded in `vaults.ts`. Progress saved via localStorage.
- Each vault has its own accent color/theme applied at runtime via inline styles on the challenge screen.
- SVG mascot (GLITCH) avoids Framer Motion animating SVG presentation attributes (height, d) — uses React state + CSS transitions instead to avoid browser SVG parse errors.
- CRT overlay at z-50 + scanline bar animated via CSS keyframes for immersive feel without performance cost.

## Product

ChronoVault is a 10-level password puzzle game. Players boot into a classified vault system, crack each vault's password sequentially, and are rewarded with cinematic vault-opening animations. GLITCH (the mascot) roasts failures and celebrates successes. Progress is saved to localStorage. Vault clues link out to Google Drive folders.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Vault passwords are in `artifacts/chronovault/src/data/vaults.ts` — update `clueUrl` fields with real Google Drive folder links before deploying
- The boot sequence animation takes ~4 seconds before the title + enter button appear
- Always run `pnpm --filter @workspace/api-spec run codegen` after OpenAPI spec changes (not needed for current game-only build)

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
