# Workflows and business rules

## Student account approval
1. Applicant submits minimum required data and approved enrollment proof.
2. Verify email before administrator review.
3. Authorized reviewer checks eligibility and records decision, actor, timestamp, and reason.
4. Student receives a privacy-conscious status notification.
5. Sensitive academic/identity changes enter review; ordinary contact details remain student-editable.

## Sign-in and recovery
Use an established authentication provider. Support password and email OTP options as approved. Password reset requires verified email OTP; apply progressive rate limits and temporary lockouts. Students can review/revoke sessions. Alert on new/unrecognized device sign-in and require fresh authentication for sensitive actions. Student MFA recovery is admin-assisted with identity verification. Admin MFA is optional in current scope but passkeys/security keys or TOTP are recommended.

## Events
- Capacity is configured per event and enforced atomically in the database.
- Optional waitlist is admin-controlled, ordered, duplicate-protected, and transactionally promoted.
- Admin handles student cancellation requests; record actor and time.
- Refund decisions are case-by-case and separate from cancellation approval.
- Membership does not override event-specific eligibility.

## Membership and volunteering
Membership plans, validity, and benefits are admin-configured; renewal is manual by default. Volunteer intake supports a general pool and specific openings for NSAKCET students across branches and years. Reuse verified profile data, collect relevant motivation/skills/availability, and send status updates.

## Privacy requests
Deletion requests require admin review and flags for active memberships, upcoming registrations, and unresolved refunds. Record reason for delete/anonymize/retain decision. Withdrawal requires student contact with the club team and authorized admin handling. Send completion confirmation. Exports use secure expiring links; authorized admin selects eligible records and expiry; automated cleanup runs. Expired/unclaimed exports are regenerated only after support verifies the request.

## Notifications
Email for official records and important alerts. WhatsApp only with explicit consent, approved provider, opt-out support, and cost review.

## Delivery workflow and phase gate

Define workflow states and business invariants during Phase 1; implement them only in their dependency order in Phases 5–7. Use database transactions/constraints and test duplicates, concurrency, invalid transitions and failures.

The authoritative sequence, detailed task lists, deliverables, acceptance criteria, exit gates and phase-report template are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Work one phase at a time. Do not mark a phase complete without recorded evidence, and do not begin dependent implementation before the current phase gate passes.

## Detailed state transitions

The complete state machines, allowed transitions, concurrency invariants, notification failure handling and export/deletion flows are documented in [24 — Core Workflows and State Transitions](24-CORE-WORKFLOWS-AND-STATE-MACHINES.md). Use that document as the detailed planning baseline when designing later phases.
