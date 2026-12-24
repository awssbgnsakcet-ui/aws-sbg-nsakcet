# Recorded product decisions

- Public club site with pages for home, about/team, events, membership, volunteering, projects/achievements, resources/gallery, FAQ/contact, and account access.
- Approved NSAKCET student accounts required for protected member features; guest registration only when the specific event permits it.
- Student proof of enrollment and email verification precede admin approval.
- Only super admins can grant/change/revoke admin roles.
- Student MFA optional; email OTP is an available second factor. Admin MFA optional in current scope, with strong factors recommended.
- Password reset uses email OTP; rate limiting/temporary lockouts and new-device alerts required.
- Students can inspect/revoke sessions; fresh auth for sensitive actions.
- Event capacity enforced atomically; waitlists optional and admin-controlled; cancellations handled by admins; refunds separately reviewed.
- Membership is manually renewed and does not override event eligibility.
- Volunteer applications support general pool and specific openings; student dashboard and email status updates.
- Email for official notifications; WhatsApp only with consent and approved provider.
- Deletion requests reviewed by admins with conflict flags and recorded justification. Withdrawal requires contacting club team and authorized admin action. Completion email required.
- Exports use expiring secure links; admin chooses included records and expiry; automatic cleanup; expired exports regenerated only after verified support request.
- Immutable audit history; correction by appended event. Retention policy must be purpose-based and legally reviewed.
- Production support email, domain, admin identities, provider choices, and policies must be confirmed before launch.

## Delivery workflow and phase gate

Use this legacy decision index alongside the ADR directory. Material architecture, provider, data, privacy or security decisions require rationale, alternatives, consequences and owner approval where applicable; do not overwrite unresolved decisions as facts.

The authoritative sequence, detailed tasks, deliverables, acceptance criteria and exit gates are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Do not begin dependent implementation before the current phase gate passes.
