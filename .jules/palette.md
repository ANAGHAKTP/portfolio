## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.
## 2024-08-12 - Implement Skip to Content link using translate-y instead of sr-only
**Learning:** Using `sr-only` for skip-to-content links can disrupt visual design transitions when the link is focused.
**Action:** Hide the link visually by default using `-translate-y-full` (or similar negative translation) and reveal it on focus with `focus:translate-y-0`. This provides a smooth transition without breaking accessibility.
