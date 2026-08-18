## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-02-19 - Smooth Skip-to-Content Transitions
**Learning:** Using `-translate-y-full` instead of `sr-only` to hide the "Skip to content" link supports smooth transitions on focus without disrupting the visual design.
**Action:** Implement 'Skip to content' links by hiding them visually with `-translate-y-full` and revealing them on focus with `focus:translate-y-0`.
