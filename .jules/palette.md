## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-02-13 - Skip to Content Transition Techniques
**Learning:** Using `sr-only` for 'Skip to content' links can prevent smooth visual transitions when focusing. Instead, translating the element (`-translate-y-full`) off-screen allows for animated reveal transitions without disrupting visual design.
**Action:** Hide 'Skip to content' links using `-translate-y-full` by default and reveal them on focus with `focus:translate-y-0` to provide a smoother, more polished user experience.
