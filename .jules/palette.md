## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.
## 2025-10-26 - Accessible Skip Links with Tailwind Transitions
**Learning:** Using `sr-only` for 'Skip to content' links prevents smooth CSS transitions because the element is physically removed from the layout flow.
**Action:** When implementing 'Skip to content' links in Tailwind CSS, hide the link visually by default using `-translate-y-full` and reveal it on focus with `focus:translate-y-0` (instead of using `sr-only`) to support smooth transitions without disrupting visual design.
