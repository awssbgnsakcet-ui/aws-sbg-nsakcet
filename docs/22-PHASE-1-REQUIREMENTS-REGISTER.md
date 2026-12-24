# Phase 1 — Testable requirements register

**Status:** Baseline approved for planning; implementation remains gated by later phases.  
**Last updated:** 2026-12-24  
**Source of truth:** This register supplements the product summaries in `REQUIREMENTS.md`. Where a legacy summary is less specific, this register and the canonical phase plan take precedence.  
**Priority:** P0 = safety/privacy/release prerequisite; P1 = core product; P2 = useful enhancement; P3 = explicitly out of initial scope.

## Product scope

The website serves as the official digital home for AWS Student Builder Group (SBG), NSAKCET, Hyderabad. It should explain the club, publish approved activities and resources, support student participation, and eventually provide protected member and administrative workflows.

### In scope
- Public club information and approved announcements.
- Events and workshops, registrations, cancellations, capacity and optional waitlists.
- Student account verification and admin-reviewed eligibility.
- Membership information and manually managed membership records.
- Volunteering opportunities and applications.
- Projects, achievements, resources, gallery and FAQs/contact.
- Privacy-conscious account security, data export/deletion request handling, auditability and operational controls.

### Out of scope for initial release
- Payment/card processing, paid membership checkout, automated refunds.
- Public self-service admin-role assignment.
- Collecting real student data before privacy/security release gates pass.
- Unapproved WhatsApp automation, analytics/advertising trackers, scraping or sale of data.
- Native mobile applications, public member directory, direct messaging, and unapproved third-party integrations.
- Claims about official domain, contact details, staff identities, legal approval, vendor or data region until confirmed.

## Requirements

Every requirement has an observable acceptance test. Tests must be implemented at the relevant phase; a requirement is not considered delivered merely because it is documented.

| ID | Priority | Requirement | Acceptance evidence | Dependency |
|---|---|---|---|---|
| PUB-01 | P1 | Public pages cover Home, About & Team, Events & Workshops, Membership, Volunteering, Projects & Achievements, Resources & Gallery, FAQs & Contact, and Account Access. | Route test confirms each page loads, has one clear page heading, useful content and working navigation. | Phase 3–4 |
| PUB-02 | P0 | Public claims, names, logos, event details and contact information must be approved and factual. | Content inventory records source/approval; placeholders are visibly identified and no invented facts are published. | Owner content approval |
| PUB-03 | P1 | Public pages are usable on mobile, tablet and desktop and by keyboard and assistive technology. | Responsive test plus WCAG 2.2 AA-oriented manual/automated review; visible focus and semantic headings verified. | Phase 3–4 |
| PUB-04 | P0 | Account/access placeholder pages must not imply that real authentication or data submission is available until implemented and tested. | Pre-release route/content review confirms no misleading or nonfunctional submission affordance. | Phase 4 onward |
| ID-01 | P0 | Protected features require an account with verified email and an approved NSAKCET student eligibility check. | Integration tests deny unverified, pending, rejected and suspended accounts; accepted account succeeds. | Phase 5–6 |
| ID-02 | P0 | Enrollment evidence is collected only when necessary, kept private, access-limited, and deleted according to an approved retention rule. | Storage/access tests and deletion job evidence; no public URL or log leakage. | Privacy approval; Phase 5–8 |
| ID-03 | P0 | Authorization is enforced server-side for every protected read and mutation; client-provided roles/status are never trusted. | Negative tests across roles and object IDs return no unauthorized data or state changes. | Phase 5–6 |
| ID-04 | P0 | Only super admins may grant, change or revoke administrative roles. | Authorization tests deny students and ordinary admins; successful changes record actor, target, time and reason. | Phase 6 |
| ID-05 | P1 | Students may review and revoke their own sessions; sensitive actions require recent authentication. | Session-management and step-up-auth tests pass. | Phase 6 |
| ID-06 | P0 | Recovery and verification tokens are short-lived, single-use, rate-limited and never logged in plaintext. | Expiry, replay, rate-limit and log-redaction tests pass. | Phase 6 |
| EVT-01 | P1 | Public event details show only approved dates, venue, eligibility, capacity and registration state. | Content tests ensure unknown facts remain unpublished/marked pending. | Phase 3–7 |
| EVT-02 | P0 | Registration capacity and duplicate prevention are enforced atomically in persistent storage. | Concurrency test with more simultaneous attempts than remaining seats never exceeds capacity and creates no duplicate user/event registration. | Phase 5, 7 |
| EVT-03 | P1 | Event cancellation follows an explicit state transition and records actor/time; any refund review is separate. | State-transition tests reject invalid transitions; audit event is written. | Phase 7 |
| EVT-04 | P2 | Optional waitlists are ordered, admin-controlled, duplicate-safe and promoted transactionally. | Ordering, cancellation, race and duplicate tests pass. | Phase 7 |
| MEM-01 | P1 | Membership plans, benefits and validity are admin-configured; renewal is manual in the initial scope. | Role tests and boundary-date tests verify membership status; membership does not bypass event eligibility. | Phase 7 |
| VOL-01 | P1 | Eligible students can apply to a general volunteer pool or a specific approved vacancy with relevant skills, motivation and availability. | Validation, eligibility and duplicate-application tests pass. | Phase 7 |
| VOL-02 | P1 | Students can view their own application status and receive official email status updates. | Authorization tests and delivery/retry tests pass without exposing other applicants. | Phase 7 |
| CNT-01 | P1 | Students can contact the club through an approved support channel; contact form collection is minimized and abuse-protected. | Form validation, spam/rate-limit, privacy notice and delivery failure tests pass. | Support channel approval; Phase 4–7 |
| NTF-01 | P0 | Official email is the default for security and important record notifications; notification delivery is idempotent and failures are observable. | Template/privacy review, retry/idempotency tests, and delivery-failure monitoring. | Email provider approval; Phase 5–8 |
| NTF-02 | P2 | WhatsApp messages are permitted only after explicit consent and approval of provider, cost and purpose. | No WhatsApp integration runs without consent and approved configuration; opt-out is enforced. | Owner/provider approval |
| PRI-01 | P0 | Collect only data needed for a documented purpose; disclose purpose, access, retention, contact and user rights before collection. | Data inventory maps every field to purpose, access, retention and notice; privacy review signed off. | Owner/legal/college review |
| PRI-02 | P0 | Students can request export; approved exports use authorization, minimal scope, short-lived links and automatic expiry/deletion. | Cross-account denial, expiry, cleanup and access-log tests pass. | Phase 7–8 |
| PRI-03 | P0 | Deletion requests are reviewed by authorized admins; active obligations are flagged and any retain/anonymize/delete decision has a reason. | Workflow tests cover flags, review, decision and completion notification. | Approved retention policy; Phase 7–8 |
| PRI-04 | P0 | A student withdraws a deletion request by contacting the club; an authorized admin performs and records withdrawal. | Student cannot self-change reviewed request state; authorized action is audited. | Phase 7–8 |
| PRI-05 | P0 | Completion of account deletion sends a privacy-conscious confirmation email without unnecessary personal details. | Template review and end-to-end deletion-notification test pass. | Email provider approval |
| AUD-01 | P0 | Privileged and sensitive actions produce append-only audit events with actor, action, target, timestamp and reason where required. Secrets and full sensitive payloads are excluded. | Tests verify audit creation, restricted access, redaction and no update/delete path for ordinary operators. | Phase 5–8 |
| OPS-01 | P0 | Production requires documented backups, tested restore, monitoring, incident response, dependency/security review and named operational ownership. | Release checklist includes evidence and an authorized release approval. | Phase 8–9 |
| OPS-02 | P0 | No real student data is collected until identity, authorization, privacy, retention and operational release gates pass. | Release gate is documented; public routes contain no live collection path before approval. | Phase 8–9 |
| INT-01 | P0 | External providers are selected only after security, data region, total cost, accessibility, quotas, reliability, portability and exit costs are compared. | ADR records alternatives, evaluation and authorized approval; secrets remain server-side. | Phase 2 |
| INT-02 | P1 | External side effects (email, exports, waitlist jobs) are idempotent, retried with bounds and monitored. | Failure/retry tests prove no duplicate business outcome and visible terminal failures. | Phase 5–8 |

## Non-functional baseline
- **Security:** least privilege, deny by default, server-side authorization, safe secrets, rate limits, validated input, safe output handling and security headers.
- **Privacy:** purpose limitation, data minimization, transparent notices, defined retention, controlled exports and verified deletion.
- **Reliability:** transactional invariants for capacity and uniqueness; bounded retries; explicit failure states.
- **Accessibility:** target WCAG 2.2 AA; keyboard access, focus visibility, labels, accessible validation and reduced-motion support.
- **Performance:** responsive, content-first pages; optimize images/fonts and avoid unnecessary client JavaScript.
- **Maintainability:** TypeScript, documented decisions, reproducible installs, automated checks, migrations and reviewable changes.
- **Observability:** structured, redacted logs; actionable errors and health/backup/notification monitoring.
- **Portability:** avoid premature provider lock-in; document export/exit strategy for chosen services.

## Success measures
1. All approved public routes pass route/navigation/content checks.
2. No critical/high-priority accessibility or security defects remain open at release without explicitly approved mitigation.
3. Automated tests prove role isolation, event-capacity invariants, duplicate prevention, export expiry and deletion state handling.
4. CI reproducibly installs, typechecks, lints, tests and builds.
5. No unapproved data collection or unapproved public claims.
6. Operations owner can demonstrate backup restore and incident-response readiness before launch.

## Assumptions and decision handling
- Use the least-privilege, privacy-preserving option as the default.
- Keep official domain, support email, named admins, legal/policy text, data retention durations, hosting/vendor/data region and approved content as **open owner-controlled decisions**.
- User delegation authorizes me to select low-risk implementation defaults and document deferrals; it does not establish institutional/legal approval or authorize spending, public launch or real-data collection.
- Features depending on open decisions remain blocked. Do not silently replace an open decision with a guess.
