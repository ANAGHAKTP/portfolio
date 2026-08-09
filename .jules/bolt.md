## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2024-01-26 - [Next.js Image Sizes Optimization]
**Learning:** Using relative `vw` units like `50vw` in Next.js `<Image>` `sizes` props without a fixed fallback inside constrained containers causes the browser to download unnecessarily large image files on massive ultra-wide displays (e.g., a 4K monitor would request a 1920px image for a container that is visually capped at 640px wide).
**Action:** Always append a fixed pixel fallback cap (e.g., `640px`) as the final item in the `sizes` string to match the logical maximum width of the preceding media condition (e.g., 50% of 1280px). Ensure the preceding relative unit is bound by a `max-width` condition to maintain valid HTML syntax.
