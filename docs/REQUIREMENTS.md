# Product requirements

## Public website
Home; About & Team; Events & Workshops; Membership; Volunteering; Projects & Achievements; Resources & Gallery; FAQs & Contact; Account Access.

## Identity and access
- Student submits required details and approved proof of enrollment.
- Verify email before authorized admin review/approval.
- Sensitive academic/identity changes require review; contact details can be edited by the student.
- Super admins alone grant, change, and revoke admin roles; other admins receive least-privilege roles.
- Student MFA is optional with email OTP as an available second factor. Admin MFA is optional in the agreed scope, but passkeys/security keys or TOTP are recommended.
- Password reset requires email OTP; apply progressive rate limiting and temporary lockouts.
- Students can review/revoke sessions; alert on new/unrecognized device sign-ins; require fresh auth for sensitive actions.

## Events and membership
- Enforce event capacity atomically; optional admin-controlled waitlist with ordering and duplicate protection.
- Admin-managed student cancellations; record actor and time.
- Refund review is case-by-case and separate from cancellation approval.
- Membership plans, validity, and benefits are admin-configured; manual renewal only; membership never overrides event eligibility.

## Volunteering
- General pool and role-specific vacancies; eligible NSAKCET students across branches/years.
- Reuse verified profile data and collect relevant motivation, skills, availability.
- Student dashboard and email status updates.

## Privacy and operations
- Email for official records and important alerts; WhatsApp only with consent and approved provider/cost.
- Student deletion request receives admin review. Flag active memberships, upcoming event registrations, and unresolved refunds. Admin records justification for delete/anonymize/retain decision.
- Student contacts club team to withdraw deletion request; authorized admin handles withdrawal.
- Send privacy-conscious email after deletion completion.
- Data export via secure expiring download link; authorized admin chooses eligible records and expiry; automated cleanup; expired/unclaimed export regenerated only after verified support request.
- Immutable audit trail; corrections are appended as new events. Define retention based on legal/operational need, not indefinite retention by default.

## Delivery workflow and phase gate

This legacy requirements summary must not conflict with the current requirements register. Requirements are finalized in Phase 1 and must remain testable and traceable to acceptance evidence.

Use [20 — Sequential Workflow and Phase Plan](../20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md) as the canonical source for phase order, acceptance criteria and exit gates.
