## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.
## 2025-02-12 - Smooth Skip-to-Content Transitions
**Learning:** Using `sr-only` for skip-to-content links can cause abrupt visual shifts when they become visible on focus, disrupting the design flow.
**Action:** Implement 'Skip to content' links using `-translate-y-full` hidden state and `focus:translate-y-0` reveal state to allow for smooth transitions while maintaining accessibility.
