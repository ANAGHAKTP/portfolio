## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2026-07-03 - Focus Within Layout Shift in Hero Component
**Learning:** Applying `focus-within:w-12` to a parent container to expand a child element (a decorative line) on focus causes the entire parent block to forcefully shift width, squashing child content like text if the content naturally exceeds the fixed width. This creates a jarring layout shift during keyboard navigation.
**Action:** When creating expanding visual effects triggered by focus (like a line growing), apply the state modifier (e.g., `group-focus-within:w-12`) *only* to the specific element meant to expand, not the parent wrapping the text.
