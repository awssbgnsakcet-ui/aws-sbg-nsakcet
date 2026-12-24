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

## Delivery workflow and phase gate

Contracts are specified before implementation, then delivered in dependency order during Phases 5–7. Validate inputs and authorization server-side, make retries safe, and test errors, limits, idempotency and provider outages.

The authoritative sequence, detailed task lists, deliverables, acceptance criteria, exit gates and phase-report template are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Work one phase at a time. Do not mark a phase complete without recorded evidence, and do not begin dependent implementation before the current phase gate passes.

## Detailed provider-neutral contracts

Use [26 — Integration Contracts and Dependency Map](26-INTEGRATION-CONTRACTS-AND-DEPENDENCIES.md) for provider capabilities, failure behaviour, dependency sequencing and vendor evaluation criteria. No provider is selected or integration implemented by this document; choices remain open until the Phase 2 review and authorized approval.
