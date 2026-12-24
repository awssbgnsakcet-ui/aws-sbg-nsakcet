# API and integration contracts

No application API or external provider integration is implemented yet. Design each endpoint only alongside the feature workflow it serves.

## Contract requirements
- Authenticate request and authorize actor against the target resource on the server.
- Validate schema, normalize inputs, reject unexpected fields, and return consistent error shapes without leaking private data.
- Use idempotency keys or unique constraints for retried registration, export, deletion, and notification requests.
- Use database transactions for capacity, waitlist promotion, role changes, and other concurrent state transitions.
- Rate-limit sign-in, OTP, reset, upload, and support-sensitive endpoints.
- Never expose private storage keys or long-lived file URLs; use short-lived signed links after authorization.
- Record security-relevant actor, action, timestamp, target and reason without logging secrets or raw evidence.

## Integrations to evaluate
Identity, PostgreSQL hosting, private object storage, email delivery, optional consent-based WhatsApp, observability, and hosting. Document provider-specific quotas, retries, failure fallback, data location, terms, costs and deletion behaviour before adoption.
