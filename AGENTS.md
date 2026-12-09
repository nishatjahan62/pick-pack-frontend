# AGENTS.md

Next.js 16 (App Router) frontend for the pick&pack inventory system. Plain JavaScript — no TypeScript. The backend lives in the sibling repo `../pick-pack-backend` (Express + MongoDB, runs on :3001); the frontend does nothing useful without it running.

## Commands

- `npm run dev` — dev server on :3000 (needs backend + `.env.local`)
- `npm run lint` — ESLint 9 flat config (`eslint.config.mjs`); currently 0 errors, 2 pre-existing warnings (`<img>` in ProductTable, exhaustive-deps in OrderTable)
- `npm run build` — production build
- There are no test or typecheck scripts. Verify changes with lint + build only.

## Environment

- Only env var: `NEXT_PUBLIC_API_URL` in `.env.local`, e.g. `http://localhost:3001/api`
- It must include the `/api` suffix — all calls in code are relative to it (`api.get('/products')`, `api.post('/auth/login')`).

## Architecture (code is truth; README is stale)

- README claims Next.js 15 and middleware-protected routes. Actual: Next 16.2.2 and **no `middleware.js` exists** — auth is entirely client-side.
- Auth flow: `lib/auth.js` (localStorage token/user) → `lib/api.js` axios interceptor attaches `Bearer` header and on 401 clears storage + hard-redirects to `/login`. `context/AuthContext.js` exposes `useAuth()`; `hooks/useAuth.js` is only a re-export.
- Route groups: `app/(auth)/` (login, signup) and `app/(dashboard)/` (sidebar layout). Pages `app/products/`, `app/activity-log/`, `app/about/` sit **outside** `(dashboard)` even though the Sidebar links to `/products` — they render with the root Navbar/Footer, no sidebar. New dashboard pages go inside `app/(dashboard)/`.
- Login/signup redirect to `/`, not `/dashboard`.
- Path alias: `@/*` → repo root (jsconfig.json).

## Styling

- Tailwind CSS v4, CSS-first config: source of truth is `app/globals.css` (`@import "tailwindcss"`, `@custom-variant dark`, `@theme`). The existing `tailwind.config.js` is **not loaded** by v4 (no `@config` directive) — ignore its content globs and `darkMode` setting.
- Dark mode: `.dark` class on `<html>`, toggled and persisted by `context/ThemeContext.js`.
- UI stack: Tailwind everywhere; MUI X charts only in `components/dashboard/RevenueChart.js`; SweetAlert2 for destructive confirms in tables; react-hot-toast (Toaster wired in root layout) for toasts; framer-motion for animation.

## Conventions

- Pages/components are client components (`'use client'`); data fetching via `useEffect` + the `api` axios instance.
- Roles (`admin` / `manager` / `user`) are checked inline (e.g. `user.role === 'admin'`); the backend enforces final permissions.
