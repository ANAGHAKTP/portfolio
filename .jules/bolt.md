## 2024-10-27 - [Lockfile Noise in PRs]
**Learning:** Running `pnpm install` or other commands that trigger lockfile generation can create massive noise (like a 4000+ line `pnpm-lock.yaml`) in PRs that are meant to be small and focused.
**Action:** Always verify `git status` before committing and avoid staging auto-generated lockfiles unless explicitly intended, especially when constrained by a strict line-limit rule.
## 2024-11-20 - Static Data in Components
**Learning:** Hardcoding static dictionaries or array manipulation rules inside the render loop of functional React components can cause unnecessary allocation and computation during re-renders, impacting client-side performance.
**Action:** Move static data objects, configuration mapping structures, and pure filtering or flattening operations that only rely on constant imports outside of the component function.
## 2024-11-21 - [Next.js Image Sizes in Fixed-Width Containers]
**Learning:** When using relative `vw` units in Next.js `<Image>` `sizes` props inside fixed-width containers without a media query on the last item, Next.js can generate excessively large images, wasting bandwidth and hurting performance. The final fallback item in the sizes string MUST lack a media condition, but if it's just `50vw`, it will generate giant images on large displays.
**Action:** Always append a fixed pixel fallback cap (e.g., `640px`) as the final item in the `sizes` string to cap the image size generated for large displays. Make sure preceding `vw` items have a valid media condition.
