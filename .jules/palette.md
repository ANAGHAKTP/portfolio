## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.
## 2024-07-29 - [Skip-to-content Implementation]
**Learning:** Implementing skip-to-content links using Tailwind's `translate` utilities (`-translate-y-full focus:translate-y-0`) instead of `sr-only` provides a smoother visual transition without disrupting the visual design.
**Action:** Apply this approach for skip-to-content links in Next.js applications using Tailwind CSS.
