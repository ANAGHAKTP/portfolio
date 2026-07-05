## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-07-05 - Skip to Content Pattern
**Learning:** The application features a 'Skip to content' accessibility link in `src/app/page.js` that targets the `#main-content` container. The container must have `tabIndex={-1}` applied to programmatically receive focus when the link is activated, and `focus:outline-none` to prevent an ugly default outline when jumped to.
**Action:** When adding skip links, always ensure the target container has `tabIndex={-1}` and `focus:outline-none`.
