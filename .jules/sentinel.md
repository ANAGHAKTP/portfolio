## 2025-06-29 - Prevent DOM-based form action hijacking
**Vulnerability:** The contact form relied on `form.action` extracted from the DOM event target to submit data.
**Learning:** This exposes the application to DOM-based form action hijacking if the DOM is compromised (e.g., via XSS or browser extensions), allowing an attacker to redirect sensitive form data to a malicious endpoint.
**Prevention:** Always use a trusted configuration source (like the imported `contactData` object) for critical API endpoints in client-side code instead of relying on mutable DOM attributes.
## 2025-06-29 - Prevent basic XSS payloads from forwarding to external backend via form
**Vulnerability:** The contact form forwarded unsanitized `FormData` directly to Google Forms. While Google Forms sanitizes data on its end, the application lacked client-side defense-in-depth sanitization, potentially allowing basic XSS payloads to pass through the frontend. Furthermore, relying entirely on HTML5 validation for email fields allows bypass if an attacker intercepts and modifies the request.
**Learning:** External integrations without a custom backend require robust client-side validation and sanitization as a first line of defense before transmission, even if the external service provides its own security measures.
**Prevention:** Always implement strict input validation (e.g., regex checks) and basic sanitization (e.g., escaping `<` and `>` to HTML entities) on the `FormData` entries before submitting to external APIs.
## 2025-06-29 - Prevent automated bot spam with honeypot field
**Vulnerability:** The public contact form had no protections against automated bot submissions, which could lead to spam and resource exhaustion.
**Learning:** For public forms without a backend to implement CAPTCHAs or rate limiting, a visually hidden "honeypot" field is an effective, dependency-free pattern. Bots often auto-fill all available inputs, so if the hidden field is populated, we can silently discard the submission.
**Prevention:** Implement honeypot fields (`<input type="text" name="bot-field" className="sr-only" tabIndex="-1" aria-hidden="true" autoComplete="off" />`) and check them client-side for public-facing forms to mitigate bot spam without affecting real users.
