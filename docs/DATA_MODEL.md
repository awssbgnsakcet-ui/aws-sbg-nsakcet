# Proposed data model

Core entities: User, StudentProfile, EnrollmentEvidence, VerificationToken, Session, AdminRole, Event, EventRegistration, WaitlistEntry, MembershipPlan, Membership, VolunteerOpportunity, VolunteerApplication, Project, NotificationPreference, DataRequest, ExportJob, AuditEvent.

Important rules:
- Use opaque internal IDs; store only necessary profile fields.
- Store proof-of-enrollment files privately with access controls and defined retention.
- Unique constraint on normalized verified email; prevent duplicate registrations per event/user.
- Capacity allocation and waitlist promotion must be transactional.
- Separate account state, event registration state, membership state, and volunteer application state.
- Audit events should capture actor, action, timestamp, target, and reason where required; corrections append a new event.
- Export/deletion jobs need status, reviewer, reason, expiry, and completion timestamps.
- Avoid logging passwords, OTPs, session secrets, raw evidence, or full exported records.

## Delivery workflow and phase gate

This legacy data-model summary must remain consistent with the canonical data dictionary. Real-data collection is blocked until privacy, retention, identity and authorization gates pass.

The authoritative sequence, detailed tasks, deliverables, acceptance criteria and exit gates are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Do not begin dependent implementation before the current phase gate passes.
