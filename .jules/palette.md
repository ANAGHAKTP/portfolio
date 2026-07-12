## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2024-07-13 - Add Skip to Content Link
**Learning:** For skip-to-content links, using `-translate-y-full` with `focus:translate-y-0` is an industry-standard way to visually hide the link while preserving smooth transitions, which is often preferable to just using `sr-only`.
**Action:** Always use translate properties for off-screen focusable content instead of static visual hiding when smooth transitions are desired.
