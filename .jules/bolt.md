## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2024-11-20 - Uncapped Relative Viewport Units in Next.js Image Sizes
**Learning:** Using purely relative viewport units (like `50vw`) as the final fallback in Next.js `<Image sizes="..." />` without an upper bound can cause massive over-fetching on ultra-wide screens, especially when the image is inside a fixed max-width container (e.g., `max-w-7xl`). The browser will request an image based on half the entire screen width instead of the container's physical size.
**Action:** Always append a fixed pixel fallback cap (e.g., `640px`) to `sizes` props inside fixed-width containers that logically aligns with the maximum calculated width of the preceding conditions to prevent uncontrolled image upscaling and bandwidth waste.
