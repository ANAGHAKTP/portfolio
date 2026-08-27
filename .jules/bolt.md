## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2024-11-21 - [Uncapped Image Sizes on Ultrawide Viewports]
**Learning:** Using unbounded relative vw units (e.g., 50vw) as a final fallback in Next.js Image sizes within fixed-width layout containers causes massive over-fetching on ultrawide viewports, as Next.js scales the image source far beyond the container's maximum width.
**Action:** Always cap the final relative vw condition with a media query (e.g., (max-width: 1280px) 50vw) and append a logically calculated fixed-pixel fallback (e.g., 640px) that matches the container's layout constraints to prevent unbounded image scaling.
