# Core workflows and state transitions

This is the Phase 1 behavioural baseline. Exact screens and provider implementations are designed later. Every transition must be validated server-side and recorded where sensitive.

## Account and eligibility
**States:** `unregistered → email_pending → eligibility_pending → approved`; review may produce `rejected`; an approved account may become `suspended`; an eligible account may be `deletion_pending` and then `deleted_or_anonymized`.

- Verify email with a short-lived, single-use token before eligibility review.
- Collect only approved minimum evidence; keep it private and accessible only to the designated reviewer.
- Reviewer records decision, time and reason. Rejection provides a privacy-conscious explanation and support/appeal path without exposing internal notes.
- Only approved, non-suspended accounts access protected student workflows.
- Sensitive profile changes may require review; basic contact details can be edited by the student and verified where appropriate.
- Recovery uses a short-lived single-use email OTP, rate limits, generic responses that avoid account enumeration, and session revocation/notification as appropriate.
- Account deletion is a separate workflow and does not bypass legal/operational retention review.

## Event lifecycle and registration
**Event states:** `draft → scheduled → published → registration_open → registration_closed → completed`; an authorized operator may cancel a published event with a reason. Only appropriate transitions are permitted.

**Registration states:** `registered → cancelled`; optional waitlist states are `waitlisted → promoted/expired/cancelled`. Refund review is a separate record/state, never implied by cancellation.

1. Content editor/operator creates a draft with approved details and eligibility rules.
2. Authorized reviewer verifies date, venue, capacity, public copy and registration window.
3. Publishing and opening registration are separate actions.
4. Server checks eligibility, event status/window, duplicates and capacity inside one transaction. A unique constraint protects one active registration per user/event.
5. When full, reject registration or offer waitlist only if that event's waitlist is explicitly enabled.
6. Cancellation is accepted only when policy/window allows; actor/time/reason are recorded.
7. Capacity release and waitlist promotion are transactional and idempotent.
8. Capacity edits cannot reduce below existing valid registrations without an explicit conflict-resolution workflow.
9. Completion/cancellation notifications are queued after the database transaction commits; notification failure does not undo the registration outcome.

## Membership
**States:** `pending → active → expired`, with `suspended` or `cancelled` where approved policy requires it.

- Plans, benefits, start/end dates and eligibility are admin-configured and publicly described only after approval.
- Initial scope uses manual renewal; no payments/card processing.
- Membership status never overrides event-specific eligibility.
- Changes record actor, time, prior/new state and reason; expiry is computed consistently using a documented timezone/date policy.

## Volunteering
**Opportunity states:** `draft → open → closed → archived`.  
**Application states:** `submitted → under_review → shortlisted/rejected/accepted → withdrawn/completed` as applicable.

- Approved students apply to the general pool or a specific open role.
- Collect only role-relevant motivation, skills and availability.
- A student sees only their own applications. Coordinators see only assigned applications.
- Status changes record actor/time and trigger idempotent official email notifications.
- Closing an opportunity prevents new applications; existing records remain subject to retention rules.

## Support and announcements
- Public contact is limited to an approved channel; do not publish a guessed email or expose submissions to unrelated admins.
- Validate, rate-limit and protect any form from spam; show only a minimal confirmation and do not echo sensitive content.
- Announcement drafts require authorized publishing; high-impact security/privacy messages use an approved reviewer.
- Delivery failures are visible to operators and retried with bounds; avoid duplicate sends.

## Data export
**States:** `requested → reviewing → approved/denied → generating → ready → expired/deleted`; failures can enter `failed` and be retried safely.

- Authenticate and re-verify identity as appropriate; student may request own export.
- Reviewer approves scope where required and records reason.
- Generate least-data export asynchronously, store privately, use short-lived authorized download, notify without including the file itself.
- Automatically expire and delete export artifacts; audit requests, decisions and access without logging export contents.
- A failed/expired export can be regenerated only after a verified request and policy check.

## Account deletion
**States:** `requested → reviewing → approved_for_action/denied → processing → completed`; withdrawal is a separately authorized transition from `requested` or `reviewing` to `withdrawn`, when no irreversible processing has started.

- Student requests deletion and receives a reference/status message.
- Authorized reviewer flags active memberships, upcoming event registrations, unresolved refunds and other approved retention obligations.
- Reviewer records delete/anonymize/retain decision and justification; retain only what policy/law requires and restrict it.
- Student asks the club team to withdraw; an authorized operator validates the request and records withdrawal. Do not offer an unaudited self-service override.
- Processing is idempotent and verifies dependent records, private evidence, sessions, exports and backups according to approved policy.
- On completion, send a privacy-conscious confirmation email with no unnecessary personal details.
- If data must be retained, explain the category, purpose and retention period in the approved notice; do not promise total erasure from immutable backups before their expiry process is verified.

## Shared workflow invariants
- Invalid state transitions fail safely and return a clear, non-sensitive message.
- Side effects occur after committed state changes through idempotent jobs/outbox patterns where appropriate.
- State changes record actor, timestamp and reason where sensitive; audit events are append-only.
- Concurrency, duplicate submission, retries, provider outage, expired session and permission failure are explicit test cases.
- Data collection is disabled until the release gate authorizes it.
