## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.
## 2025-02-12 - Smooth Skip-to-Content Transitions
**Learning:** Using `sr-only` to hide "Skip to content" accessibility links causes abrupt layout shifts or visual jarring when the link is focused.
**Action:** Always hide skip links visually by default using `-translate-y-full` and reveal them on focus with `focus:translate-y-0`. This provides a smooth animation without disrupting visual design.
