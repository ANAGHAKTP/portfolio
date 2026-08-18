## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2024-11-21 - Uncapped Next.js Image Sizes in Fixed Containers
**Learning:** Using relative `vw` units like `50vw` in Next.js `<Image>` `sizes` props inside fixed-width containers (e.g., `max-w-7xl`) without a fallback causes massive, unnecessary image downloads on large viewports (e.g., 4K monitors requesting 1920px images for a 640px container).
**Action:** Always append a fixed pixel fallback cap (e.g., `640px`) to the end of `sizes` strings when the parent container has a maximum width, ensuring it logically aligns with the maximum calculated width of the preceding condition to prevent visual regressions.
