## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2025-02-23 - [Image Sizes Fallback Optimization]
**Learning:** When using relative `vw` units in Next.js `<Image>` `sizes` props inside fixed-width containers, missing a fixed pixel fallback cap causes Next.js to generate massively oversized `srcset` values for large viewports (e.g., 4K monitors), wasting bandwidth.
**Action:** Always append a logical fixed pixel fallback cap (e.g., `640px` aligning with max container width) preceded by a valid media condition for relative sizes to prevent unnecessary massive image downloads.
