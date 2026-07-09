## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.
## 2025-10-24 - Implement Skip-to-content Link correctly
**Learning:** When implementing "Skip to content" accessibility links, using `sr-only` class to visually hide the link can lead to jarring layout shifts or loss of transition smooth-ness when the element receives focus.
**Action:** Instead of `sr-only`, hide the skip link visually using `-translate-y-full` and reveal it on focus with `focus:translate-y-0`. This ensures it's accessible to screen readers, accessible via keyboard focus, and maintains visual design without layout shifts.
