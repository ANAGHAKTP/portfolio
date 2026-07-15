## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.
## 2024-05-24 - Add Skip to Content Link
**Learning:** Using `-translate-y-full` and `focus:translate-y-0` for skip-to-content links provides a much smoother UX than `sr-only`, making it accessible for keyboard users without jarring visual pop-ins.
**Action:** Always implement a visible skip-to-content link at the top of the body for Next.js app router applications, ensuring the main content container handles `tabIndex={-1}` and `focus:outline-none`.
