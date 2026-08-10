## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-02-13 - Smooth Transitions for Skip Links
**Learning:** Using `sr-only` for 'Skip to content' links can cause abrupt visual changes when the link becomes visible on focus, leading to a jarring user experience.
**Action:** Instead of `sr-only`, hide the link visually by default using `-translate-y-full` and reveal it on focus with `focus:translate-y-0`. This allows for smooth transitions (`transition-transform duration-300`) without disrupting visual design.
