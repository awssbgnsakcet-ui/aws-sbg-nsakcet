# Data dictionary and retention baseline

**Important:** This document describes proposed data, not a declaration that collection is live or approved. No real student data may be collected before Phase 8/9 release gates.

## Data categories

| Entity / category | Minimum proposed fields | Purpose | Access | Sensitivity | Retention rule / gate |
|---|---|---|---|---|---|
| Account | Opaque ID, normalized email, verification state, created/updated timestamps, account state | Login, security and account lifecycle | User's own account; identity service; narrow support access | Personal | Retain while active; after closure, delete/anonymize under approved policy and preserve only required audit records |
| Student profile | Account ID, name, branch, year, optional roll/hall-ticket reference only if approved and necessary, verified contact details | Eligibility and student workflows | Student self; eligibility reviewer only for fields required | Personal/academic | Each field needs documented purpose; do not collect a full identity number by default |
| Enrollment evidence | Evidence ID, storage key, type, reviewer, decision, timestamps; no public URL | Confirm eligibility | Designated reviewer; tightly restricted service | High sensitivity | Delete promptly after decision unless a formally approved appeal/retention need requires otherwise |
| Session/security event | Session ID, account ID, device metadata minimized, creation/expiry/revocation, security-event type | Session management and account protection | User's own sessions; security admins scoped | Security-sensitive | Defined security retention; never store session secret or OTP plaintext in logs |
| Admin assignment | Account ID, role, scope, grant/revoke timestamps, actor, reason | Authorization and accountability | Super admin; scoped audit reviewer | High impact | Retain according to approved audit schedule |
| Event | ID, title, approved description, dates/timezone, venue, eligibility, capacity, status, waitlist flag | Public discovery and event operations | Public published fields; assigned operators manage | Public/internal | Drafts retained per content schedule; publish only approved facts |
| Event registration | ID, event ID, account ID, state, timestamps, cancellation reason where needed | Attendance/capacity | Student's own; assigned event operator | Personal | Delete/anonymize after event-related operational/legal period is approved |
| Waitlist | ID, registration/event/account IDs, queue order, state, timestamps | Fair capacity management | Student's own position; event operator | Personal | Same schedule as event registration |
| Membership | ID, account ID, plan ID, status, validity dates, decision actor/reason | Membership administration | Student's own status; membership operator | Personal | Approved membership/audit schedule |
| Volunteer opportunity | ID, role, description, eligibility, open/close dates, status | Publish opportunities | Public approved fields; coordinator manages | Public/internal | Content schedule |
| Volunteer application | ID, account ID, opportunity ID, relevant motivation/skills/availability, state and timestamps | Selection and coordination | Applicant's own; assigned coordinator | Personal | Delete/anonymize after selection/term plus approved appeal/operational period |
| Notification preference | Account ID, channel, purpose, consent status/time/source, withdrawal time | Honor preferences | Student; notification service | Personal | Retain consent evidence only as necessary to prove preference; no WhatsApp without opt-in and provider approval |
| Support request | Opaque ID, contact method, category, minimized message, status, timestamps | Respond to support | Assigned support operator | Potentially sensitive | Approved support schedule; never use as general student profile data |
| Data request | ID, account ID, request type, state, reviewer, reason, timestamps, completion | Export/deletion lifecycle | Authorized privacy operator; student sees own status | High sensitivity | Retain request metadata under approved schedule; minimize details in audit |
| Export job/artifact | Job ID, requester, scope, state, expiry, private storage key, access timestamps | Secure data portability | Requester and authorized operator; worker only for job | High sensitivity | Short-lived artifact, automatic deletion on expiry/completion policy; no permanent public URLs |
| Audit event | Event ID, actor, action, target reference, timestamp, outcome, reason where needed | Accountability and incident review | Narrow authorized roles | Security-sensitive | Append-only; approved retention duration, restricted exports, no secrets or raw evidence |
| Public content/media | Content ID, approved copy, asset reference, rights/approval metadata | Inform the public | Public when published; editors manage | Public | Keep rights/consent records for as long as asset is used and according to policy |

## Field-level collection rules
- Every field must have a purpose, legal/policy basis as confirmed by the institution, owner, access role and retention/deletion rule before its form is built.
- Do not collect phone number, roll/hall-ticket number, branch/year, WhatsApp contact or proof documents simply because a form commonly asks for them. Collect only if a documented workflow needs it.
- Do not store uploaded evidence in a public repository, public object bucket, analytics event, URL, or application log.
- Normalize emails for uniqueness but preserve display form only if needed. Avoid account-enumerating responses.
- Use opaque internal identifiers; do not expose sequential database IDs as authorization controls.
- Logs must redact access tokens, OTPs, passwords, session secrets, private evidence, full message bodies and exported records.

## Retention and deletion policy gate
Exact durations are **not selected** because they depend on institutional/legal review and the final purpose. Before launch, the authorized owner must approve a schedule covering:
1. Unverified accounts and expired verification/recovery tokens.
2. Rejected eligibility applications and enrollment evidence.
3. Event registrations, attendance and cancellations.
4. Membership and volunteer records.
5. Support requests and communication preferences.
6. Export artifacts and failed jobs.
7. Account deletion requests, minimal retained records and immutable audit events.
8. Logs, backups and disaster-recovery copies.
9. Public media, copyright/licence and consent evidence.

Recommended default: minimize retention, automatically expire ephemeral tokens/exports, delete evidence after verification unless a documented appeal requirement applies, and make backup expiry explicit. These are design recommendations, not approved legal durations.
