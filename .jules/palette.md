## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-10-25 - Skip to Content Animated Transitions
**Learning:** When implementing 'Skip to content' accessibility links in Tailwind CSS, hiding the link visually by default using `-translate-y-[150%]` and revealing it on focus with `focus:translate-y-0` supports smooth transitions without disrupting visual design. This provides a better user experience than using `sr-only`.
**Action:** Always use animated translations for skip-to-content links to enable smooth visual feedback for keyboard users.
