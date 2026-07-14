## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2026-07-14 - [Next.js Image sizes fallback pattern]
**Learning:** Using an open-ended viewport-relative unit (like 50vw) as the final fallback in a Next.js Image component's sizes prop can cause Next.js to generate and serve massively oversized images on very large displays (like 4K monitors), impacting both client bandwidth and server generation overhead.
**Action:** Always append a fixed pixel fallback cap (e.g., 640px) as the final item in the sizes string for Images used within fixed-width layout containers.
