## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-02-12 - Smooth Transitions for Skip-to-Content Links
**Learning:** Hiding "skip to content" links with `.sr-only` abruptly shows them on focus, jarring the user.
**Action:** Hide the link visually by default using `-translate-y-full` and reveal it on focus with `focus:translate-y-0` for a smooth transition without disrupting visual design.
