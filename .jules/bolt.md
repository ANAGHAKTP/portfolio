## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2024-11-20 - Next.js Image Sizes in Fixed-Width Containers
**Learning:** Using purely relative `vw` units (e.g., `50vw`) in the Next.js `<Image>` `sizes` prop inside fixed-width maximum containers causes the framework to generate and download massively oversized images on ultra-high-resolution displays (e.g., 4K/5K monitors).
**Action:** Always append a fixed pixel fallback cap (e.g., `640px`) to the end of the `sizes` string (without a media condition) when the layout stops growing, ensuring Next.js limits the generated image widths appropriately.
