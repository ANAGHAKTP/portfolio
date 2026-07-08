## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.
## 2026-07-08 - Skip to content pattern in Next.js/Tailwind
**Learning:** Skip to content links should use `-translate-y-full` with `focus:translate-y-0` instead of `.sr-only` to allow smooth transitions without disrupting visual design. The target container must be placed after navigation, have `tabIndex={-1}`, and `focus:outline-none`.
**Action:** Use this standard Tailwind approach for skip links in future Next.js projects to ensure smooth visual transitions and correct focus management.
