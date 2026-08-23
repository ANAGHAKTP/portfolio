## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2024-12-05 - Next.js Image Sizes Fallback Cap
**Learning:** Using relative `vw` units as the final fallback in Next.js `<Image>` `sizes` props inside fixed-width containers causes the browser to download massively oversized images on ultra-wide viewports (e.g., 50vw on a 4K monitor = 1920px, even if the container is capped at 640px).
**Action:** Always append a fixed pixel fallback cap (e.g., `640px`) logically aligned with the maximum calculated width of the preceding condition (e.g., 50% of 1280px = 640px) to prevent unnecessary bandwidth consumption and improve Largest Contentful Paint (LCP) on large viewports.
