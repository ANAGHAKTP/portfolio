## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2026-07-08 - Next.js Open-ended Image Sizes on Large Viewports
**Learning:** Next.js `next/image` components using open-ended `vw` units in the `sizes` prop (e.g., `sizes="(max-width: 768px) 100vw, 50vw"`) within max-width containers lead to unnecessary performance degradation on very large screens (like 4K displays). Next.js will generate and serve massively oversized, unoptimized images (e.g., 2000px+ wide for a container that visually caps at 600px).
**Action:** Always append an absolute pixel fallback cap at the end of the `sizes` prop string (e.g., `sizes="..., (max-width: 1200px) 50vw, 384px"`) to instruct the browser to request a sensible maximum resolution regardless of how large the viewport gets.
