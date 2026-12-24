# Security, privacy and threat model

## Assets
Student identity/contact details, enrollment evidence, sessions, event registrations, membership records, volunteer applications, exports, admin privileges and audit history.

## Threats and controls
- Account takeover: verified email, safe recovery, rate limits, session revocation and new-device alerts.
- Privilege escalation: server-side RBAC, super-admin-only role mutation, strong admin authentication and audit trails.
- IDOR/data exposure: authorize every record access; private storage; tests across user identities.
- Event overbooking/races: database transactions, uniqueness and capacity constraints.
- Upload abuse: size/type/content checks, malware scanning where available, private storage and retention.
- Secret leakage: environment secrets, secret scanning, redacted logs and least-privilege credentials.
- Export exposure: authorize each request, short-lived signed links, expiry and automatic deletion.
- Privacy overcollection: data minimization, defined purposes, retention and transparent notices.
- Vendor outage: bounded retries, idempotency, monitoring and documented manual fallback.

## Minimum release controls
Threat model review; dependency scanning; security headers; HTTPS; authorization tests; backup and restore test; incident response contacts; privacy/legal review; and verified deletion/export lifecycle. Do not collect real student data before these controls are implemented and accepted.

## Delivery workflow and phase gate

Threat modelling starts in Phase 1 and is revisited in Phases 5–9 as the implementation changes. Do not collect real student data until identity, authorization, privacy terms, retention and minimum operational controls have passed their gates.

The authoritative sequence, detailed task lists, deliverables, acceptance criteria, exit gates and phase-report template are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Work one phase at a time. Do not mark a phase complete without recorded evidence, and do not begin dependent implementation before the current phase gate passes.
