## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2024-03-24 - Fixed pixel fallback caps on Next.js Image sizes
**Learning:** Next.js `<Image>` components using relative `vw` units in their `sizes` props (e.g., `sizes="(max-width: 1024px) 100vw, 50vw"`) within fixed-width layout containers will generate and download massively oversized images on ultra-wide viewports because the `50vw` hint continues scaling infinitely.
**Action:** When using relative `vw` units inside Next.js `<Image>` components constrained by a fixed-width container, always append a final fixed pixel fallback value (e.g., `(max-width: 1024px) 100vw, (max-width: 1200px) 50vw, 640px`) to restrict Next.js from generating unnecessarily huge image variants and wasting bandwidth.
