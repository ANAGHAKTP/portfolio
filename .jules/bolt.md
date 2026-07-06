## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2024-05-18 - [Next.js Image Size Explosion in Fixed Containers]
**Learning:** Next.js `<Image fill />` components with relative `vw` sizes (e.g., `50vw`) as the fallback value will infinitely scale image requests on large monitors (like 4K ultra-wide screens), even if the container has a maximum width (like `max-w-7xl`). This causes massive bandwidth waste (e.g., requesting 1920px images for a 640px visual slot).
**Action:** Always append a fixed pixel fallback cap (e.g., `640px`) to the `sizes` string after the media conditions when rendering relative sizes inside constrained layout containers. Ensure all preceding items in the `sizes` string have a valid media condition, as only the final fallback item can omit it.
