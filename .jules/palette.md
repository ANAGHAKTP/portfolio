## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.
## 2024-05-24 - Custom Focus Rings and Skip Links in Dark Themes
**Learning:** Default browser focus rings often have insufficient contrast against dark custom backgrounds (like `bg-forest`), failing WCAG standards. Also, standard `div` elements require `tabIndex={-1}` and `outline-none` to gracefully accept programmatic focus from "Skip to content" links without displaying an ugly bounding box.
**Action:** Always combine `focus-visible:ring-2`, `focus-visible:ring-[color]`, and `focus-visible:ring-offset-[color]` utilities to guarantee focus visibility across varied background themes. Remember to apply `tabIndex={-1}` and `outline-none` to `#main-content` targets.
