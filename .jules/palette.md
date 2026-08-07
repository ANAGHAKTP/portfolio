## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.
## 2025-08-07 - Smooth transition skip links
**Learning:** The skip-to-content pattern shouldn't always rely on `sr-only` because that visually flashes the element in an awkward way upon focus.
**Action:** When implementing 'Skip to content' accessibility links in Tailwind CSS, hide the link visually by default using `-translate-y-full` and reveal it on focus with `focus:translate-y-0` (instead of using `sr-only`). This is an industry-standard approach that supports smooth transitions without disrupting visual design.
