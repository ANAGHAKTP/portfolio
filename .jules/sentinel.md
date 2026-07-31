## 2025-06-29 - Prevent DOM-based form action hijacking
**Vulnerability:** The contact form relied on `form.action` extracted from the DOM event target to submit data.
**Learning:** This exposes the application to DOM-based form action hijacking if the DOM is compromised (e.g., via XSS or browser extensions), allowing an attacker to redirect sensitive form data to a malicious endpoint.
**Prevention:** Always use a trusted configuration source (like the imported `contactData` object) for critical API endpoints in client-side code instead of relying on mutable DOM attributes.
## 2025-06-29 - Prevent basic XSS payloads from forwarding to external backend via form
**Vulnerability:** The contact form forwarded unsanitized `FormData` directly to Google Forms. While Google Forms sanitizes data on its end, the application lacked client-side defense-in-depth sanitization, potentially allowing basic XSS payloads to pass through the frontend. Furthermore, relying entirely on HTML5 validation for email fields allows bypass if an attacker intercepts and modifies the request.
**Learning:** External integrations without a custom backend require robust client-side validation and sanitization as a first line of defense before transmission, even if the external service provides its own security measures.
**Prevention:** Always implement strict input validation (e.g., regex checks) and basic sanitization (e.g., escaping `<` and `>` to HTML entities) on the `FormData` entries before submitting to external APIs.
## 2026-07-31 - Prevent Automated Bot Spam on Public Forms
**Vulnerability:** The public contact form lacked protection against automated bot spam, which can lead to a deluge of fake submissions and potential abuse of the external form submission endpoint.
**Learning:** Publicly exposed forms without any CAPTCHA or anti-spam mechanisms are highly susceptible to bot exploitation. Adding a visually hidden honeypot field is a simple, effective, and non-intrusive way to catch and discard automated submissions without requiring external dependencies or degrading the user experience.
**Prevention:** Always implement an anti-spam mechanism, such as a visually hidden honeypot input field, on publicly accessible forms. If the honeypot is populated upon submission, silently discard the request.
