## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-02-12 - Implement Skip to Content with Smooth Transitions
**Learning:** Using `sr-only` for 'Skip to content' links can cause abrupt visual jumps when focused. Hiding them visually with `-translate-y-full` and revealing on focus with `focus:translate-y-0` provides a smoother transition without disrupting the layout.
**Action:** Use CSS transforms instead of `sr-only` to hide skip links visually, and ensure the target container has `tabIndex={-1}` and `focus:outline-none` to prevent default focus outlines. Include clear `focus-visible` styles to make the active state obvious.
