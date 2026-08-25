## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.

## 2025-02-13 - Provide Screen Reader Context for Abstract Text Limits
**Learning:** Visual character counters (like "0 / 2000") are often not naturally associated with the text input field they describe, leaving screen reader users without important constraints.
**Action:** Always link visual constraints and counters to their respective inputs using `aria-describedby`.
