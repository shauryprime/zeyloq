# ZEYLOQ — Modular Lazy-Loaded 3D Career OS

100% Free tech stack: **React 18 + TypeScript + Vite 6 + Tailwind CSS (compiled) + Procedural 60 FPS 3D Canvas + Optional Supabase Free**.

## Key Architecture
- **True Tab-by-Tab Lazy Loading**: Every Hub (`01`–`10`) is split via `React.lazy()` + dynamic `import()` so mobile users only download the tab they open.
- **11 Distinct Procedural 3D Scenes**: Zero repeated rings (`Hero Torus`, `Glass Tunnel`, `Constellation Atlas`, `Skill Lattice`, `Crystal Core`, `4D Tesseract`, `Double Helix`, `Blueprint Planes`, `Radar Gyro`, `Squad Pods`, `Solar Prism Halo`). Includes `3D: FULL / LITE` toggle.
- **Persistent State + Zero Dev Jargon**: All XP, streaks, roadmap nodes, DSA spaced-repetition reviews, personal notes, Kanban board, resume versions, and logged builds persist automatically on device via `localStorage`.

## Run Locally
```bash
npm install
npm run dev
```

## Deploy Free on Vercel
1. Push this folder to a new GitHub repo.
2. Import the repo in Vercel (Framework: **Vite**, Build Command: `npm run build`, Output Dir: `dist`).
3. Optional: add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` later for cloud auth/sync.
