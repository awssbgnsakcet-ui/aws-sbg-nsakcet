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

## Delivery workflow and phase gate

This legacy security summary supplements the current threat model. Security/privacy checks are continuous, with explicit gates in Phases 6, 8 and 9; no real student data before required controls are operational.

Use [20 — Sequential Workflow and Phase Plan](../20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md) as the canonical source for phase order, acceptance criteria and exit gates.
