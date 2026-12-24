# Security baseline

- Threat-model account approval, admin role changes, proof-of-enrollment storage, exports, deletion, event capacity, and waitlist promotion.
- Enforce authorization on the server for every request; hiding UI controls is not authorization.
- Use managed secrets; never commit `.env.local`, tokens, credentials, or private data.
- Validate and normalize inputs server-side; protect against injection, XSS, CSRF, SSRF, IDOR, and mass assignment.
- Use secure, HttpOnly, SameSite cookies; rotate sessions after auth/privilege changes; invalidate on password reset.
- Apply progressive rate limiting to sign-in, OTP, password reset, and sensitive workflows.
- Restrict uploaded evidence by MIME type, size, malware scanning, private storage, and retention.
- Audit privileged actions and restrict audit access by role. Do not log secrets or unnecessary personal data.
- Use security headers, dependency scanning, code review, backups, restore tests, and incident-response procedures.
- Test authorization and race conditions, especially event capacity and admin role assignment.
- Complete privacy/legal review and penetration testing before production launch.
