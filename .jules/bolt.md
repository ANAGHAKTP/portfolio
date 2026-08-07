## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2024-08-07 - Next.js Image Sizes Fallback Cap
**Learning:** Using relative `vw` units for Next.js `<Image>` `sizes` in fixed-width containers without a pixel cap causes the browser to download massively oversized images on large screens (e.g. 50vw on a 4K screen = 1920px image for a 640px container).
**Action:** Always append a fixed pixel fallback cap to `sizes` props (e.g., `(max-width: 1280px) 50vw, 640px`) that aligns with the container's maximum width, ensuring preceding items have valid media conditions.
