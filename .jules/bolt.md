## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2024-11-22 - Next.js Image Sizes Fallback Cap
**Learning:** Using unbounded relative units like `50vw` in Next.js `<Image>` `sizes` props inside fixed max-width containers (like `max-w-7xl`) causes the browser to download unnecessarily large images on ultra-wide screens (e.g., 1920px image for a container capped at 640px).
**Action:** Always append a fixed pixel fallback cap (e.g., `640px`) logically matching the container's maximum size when using `vw` units in `sizes` to prevent excessive bandwidth usage. Ensure the preceding `vw` condition has a media query (e.g., `(max-width: 1280px) 50vw`).
