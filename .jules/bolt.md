## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2024-07-10 - [Next.js Image VW Fallback Pattern]
**Learning:** Using relative `vw` fallback values (e.g., `50vw`) in Next.js `<Image>` `sizes` props inside fixed-width containers causes massive oversized images to be generated on ultra-wide screens (e.g., a 1920px image for a 384px container).
**Action:** Always append a fixed pixel cap as the final fallback item (e.g., `(max-width: 1200px) 50vw, 384px`) to restrict maximum requested image size and save bandwidth.
