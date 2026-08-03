## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-02-13 - Smooth Transitions for Skip Links
**Learning:** Using `-translate-y-full` and `focus:translate-y-0` for skip-to-content links provides a smoother transition compared to the `sr-only` class, which can cause abrupt layout shifts.
**Action:** Implement 'Skip to content' links using this transform approach to support smooth transitions without disrupting visual design.
