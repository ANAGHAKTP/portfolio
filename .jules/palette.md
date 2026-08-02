## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-02-13 - Implement Smooth Skip-to-Content Transitions
**Learning:** Implementing 'Skip to content' accessibility links using `-translate-y-full` and `focus:translate-y-0` (instead of `sr-only`) supports smooth transitions without disrupting visual design.
**Action:** Hide the link visually by default using `-translate-y-full` and reveal it on focus with `focus:translate-y-0`. Apply explicit Tailwind `focus-visible` utilities with semantic colored rings and offsets (e.g., `focus-visible:ring-2 focus-visible:ring-mustard focus-visible:ring-offset-2 focus-visible:ring-offset-forest`) against dark themes.
