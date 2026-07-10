## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.
## 2024-05-24 - Skip to Content links
**Learning:** Visually hiding accessibility links via CSS translate (`-translate-y-full`) instead of `.sr-only` provides a smoother transition and better visual feedback when focused.
**Action:** Use `focus:translate-y-0` to reveal skip links.
