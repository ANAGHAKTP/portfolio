## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-03-09 - Accessible Skip to Content Link Transitions
**Learning:** Using `sr-only` for visually hiding "Skip to content" links can prevent smooth visual transitions when focused.
**Action:** Use CSS transforms like `-translate-y-full` by default and `focus:translate-y-0` on focus to hide and reveal the link smoothly without disrupting the visual design.
