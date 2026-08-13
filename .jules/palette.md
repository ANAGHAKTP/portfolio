## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-02-13 - Implement Accessible Skip to Content
**Learning:** Navigating complex pages with a keyboard requires a way to skip repetitive navigation links to reach the main content efficiently.
**Action:** Always implement a "Skip to content" link at the top of the body that targets an interactive `#main-content` container with `tabIndex={-1}` and `focus:outline-none`. Hide it visually using `-translate-y-full` and reveal on focus.
