## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-02-12 - Smooth Skip to Content Links
**Learning:** Using `-translate-y-full` and `focus:translate-y-0` instead of `.sr-only` for 'Skip to content' links provides a much smoother visual transition on focus without disrupting the default visual design.
**Action:** Use CSS transform translations for visually hiding and revealing focusable skip links rather than the standard `.sr-only` utility.
