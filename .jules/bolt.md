## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2024-11-20 - [Next.js Image Sizes Fallback Optimization]
**Learning:** Using purely relative `vw` units (like `50vw`) as the final item in the `sizes` prop for Next.js `<Image>` inside fixed-width containers (like `max-w-7xl` or `max-w-sm`) causes Next.js to generate massively oversized images on ultra-wide screens, wasting bandwidth. Also, when supplying the fixed pixel fallback cap, ensure it mathematically aligns with the preceding media conditions (e.g. `(max-width: 1280px) 50vw` means the image can grow up to 640px, thus the fallback size shouldn't drop to `384px` avoiding stretched images on larger screens).
**Action:** Always append a fixed pixel fallback cap (e.g., `640px`) as the final fallback in the `sizes` string, ensuring all preceding relative units have valid media conditions (e.g., `(max-width: 1280px) 50vw`) and the fallback size aligns mathematically to avoid visual regressions.
