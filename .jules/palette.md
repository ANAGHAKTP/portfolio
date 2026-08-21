## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-10-24 - Smooth Skip to Content Transitions
**Learning:** Using `sr-only` for 'Skip to content' links breaks CSS transitions because it toggles display properties or heavily clips elements.
**Action:** Use CSS transforms like `-translate-y-full` on the normal state and `focus:translate-y-0` on focus to create smooth animations without disrupting the layout.
