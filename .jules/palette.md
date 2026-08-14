## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-02-13 - Smooth Skip-to-Content Link
**Learning:** Skip-to-content links should transition smoothly to not disrupt the visual design, while remaining accessible. A visually hidden class like `.sr-only` abruptly shows the element without smooth animation.
**Action:** Use absolute positioning and `-translate-y-full` to hide the link, and `focus:translate-y-0` with a `transition` class to smoothly reveal it upon focus. Also ensure the target container is styled with `focus:outline-none` and `tabIndex={-1}`.
