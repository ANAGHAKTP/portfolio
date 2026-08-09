## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-02-12 - Smooth Skip-to-Content Transition
**Learning:** Using `sr-only` for skip links can sometimes cause jarring visual transitions when focus is applied, depending on how `sr-only` is undone.
**Action:** Use CSS transforms (e.g., `-translate-y-full` to hide and `focus:translate-y-0` to reveal) for skip-to-content links. This ensures a smooth, animated reveal without breaking the document flow or relying on utility unsets.
