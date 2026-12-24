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
