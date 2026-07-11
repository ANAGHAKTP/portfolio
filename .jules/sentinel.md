## 2025-06-29 - Prevent DOM-based form action hijacking
**Vulnerability:** The contact form relied on `form.action` extracted from the DOM event target to submit data.
**Learning:** This exposes the application to DOM-based form action hijacking if the DOM is compromised (e.g., via XSS or browser extensions), allowing an attacker to redirect sensitive form data to a malicious endpoint.
**Prevention:** Always use a trusted configuration source (like the imported `contactData` object) for critical API endpoints in client-side code instead of relying on mutable DOM attributes.
## 2025-06-29 - Prevent basic XSS payloads from forwarding to external backend via form
**Vulnerability:** The contact form forwarded unsanitized `FormData` directly to Google Forms. While Google Forms sanitizes data on its end, the application lacked client-side defense-in-depth sanitization, potentially allowing basic XSS payloads to pass through the frontend. Furthermore, relying entirely on HTML5 validation for email fields allows bypass if an attacker intercepts and modifies the request.
**Learning:** External integrations without a custom backend require robust client-side validation and sanitization as a first line of defense before transmission, even if the external service provides its own security measures.
**Prevention:** Always implement strict input validation (e.g., regex checks) and basic sanitization (e.g., escaping `<` and `>` to HTML entities) on the `FormData` entries before submitting to external APIs.
## 2025-02-27 - Mitigate Reverse Tabnabbing
**Vulnerability:** External LinkedIn link opened in a new tab without rel="noopener noreferrer".
**Learning:** `target="_blank"` without `rel="noopener noreferrer"` exposes the application to reverse tabnabbing attacks where the newly opened window could access and manipulate `window.opener`.
**Prevention:** Always pair `target="_blank"` with `rel="noopener noreferrer"` for external links.
