## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2024-11-20 - Uncapped Next.js Image Sizes in Fixed Containers
**Learning:** Using purely relative units like `50vw` in Next.js `<Image>` `sizes` props inside containers that have a maximum width causes browsers on ultra-wide screens to request massive, unnecessary image resolutions, wasting bandwidth and hurting load times.
**Action:** Always append a fixed pixel fallback cap (e.g., `640px`) to the `sizes` string when the image sits within a max-width layout container. Ensure all preceding items have valid media conditions.
