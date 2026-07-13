## 2025-02-12 - Prevent Screen Reader Fragmentation for Visually Split Text
**Learning:** Highly stylized typography that visually splits words (e.g., using nested SVGs inside letters) causes screen readers to read the text in broken fragments instead of the complete word.
**Action:** Always wrap the fragmented visual elements in `aria-hidden="true"` and provide the complete word using a visually hidden `.sr-only` element. Ensure `.sr-only` is defined in Tailwind v4 `globals.css` if missing.
## 2025-02-12 - Prevent Focus Outlines on Application Content Wrappers
**Learning:** Adding a generic `id="main-content"` container around routing children for "Skip to content" navigation without accounting for browser defaults will cause the entire page's contents to show an ugly focus outline.
**Action:** When implementing skip link target wrappers in Next.js applications, always combine `tabIndex={-1}` with `focus:outline-none` so the application can receive programmatic focus for accessibility routing while maintaining clean, default-like visual designs.
