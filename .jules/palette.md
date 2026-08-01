## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-02-13 - Focus Styles on Dark Backgrounds
**Learning:** Default browser focus rings often have insufficient contrast against dark theme backgrounds (like `#1f2922`).
**Action:** Always apply explicit Tailwind `focus-visible` utilities using semantic theme colors and offsets (e.g., `focus-visible:ring-mustard focus-visible:ring-offset-forest`) to guarantee keyboard navigation visibility.
