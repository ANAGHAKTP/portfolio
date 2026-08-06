## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2024-08-06 - [Next.js Image Sizes Fallback Cap]
**Learning:** Using relative `vw` units like `50vw` in Next.js `<Image>` `sizes` props without a fixed pixel fallback cap inside fixed-width containers leads to generating unnecessarily massive images for ultrawide screens, degrading load performance.
**Action:** Always append a fixed pixel fallback cap (e.g., `640px`) to Next.js `sizes` strings for images in fixed-width containers. Ensure preceding conditions have a valid media condition.
