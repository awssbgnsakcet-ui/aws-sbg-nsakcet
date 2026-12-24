# Testing and quality plan

This plan is applied phase-by-phase according to [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Test depth grows with the system; do not claim future workflow tests pass before those workflows exist.

## Current evidence

The Phase 2 CI baseline is configured to run on Node.js 24 with `npm ci`, `npm audit --audit-level=moderate`, typecheck, ESLint and production build. A workflow definition is not evidence of success; inspect the actual Actions run and record its commit, URL, checks and result. Passing these checks is not full product acceptance and does not replace functional, accessibility, security or operational testing.

## Phase-aligned test layers

- **Phase 0–2 — Baseline/tooling:** clean dependency install, lockfile reproducibility, typecheck, lint, production build, dependency audit review and CI behaviour.
- **Phase 3 — Design:** manual information hierarchy, responsive wireframe review, keyboard/focus specification, contrast and WCAG 2.2 AA checklist.
- **Phase 4 — Frontend:** route smoke tests, internal links, 404 behaviour, responsive layouts, semantic structure, keyboard-only navigation, focus visibility, reduced motion, accessible form/error states and content accuracy.
- **Phase 5 — Backend/data:** schema/migration checks, validation, transactions, unique constraints, concurrent capacity tests, idempotency, storage permissions, file restrictions and failure handling.
- **Phase 6 — Identity/security:** verified account states, server-side authorization, IDOR, privilege escalation, session revocation, recovery abuse, rate limiting and admin role-change audit.
- **Phase 7 — Workflows:** end-to-end event registration/cancellation/waitlist, membership, volunteering, notification retries, duplicate submission and concurrency/race tests.
- **Phase 8 — Operations/privacy:** retention/deletion/export expiry, access logging, backup restoration, job retry/cleanup, incident response and provider outage exercises.
- **Phase 9 — Release:** integrated regression, accessibility, performance, security/privacy, production smoke tests and rollback rehearsal.
- **Phase 10 — Operations:** monitoring/alert review, patch verification, access reviews, restore drills and incident follow-up.

## General quality requirements

- Test happy paths plus boundary, invalid, unauthorized, duplicate, concurrent and failure cases.
- Validate and authorize every protected operation on the server; UI hiding is not security.
- Never use real student information in test fixtures.
- Do not log secrets, OTPs, tokens or unnecessary personal data.
- Record defects and their severity; a passing build does not mean the feature is accepted.
- Track accessibility toward WCAG 2.2 AA and include manual keyboard/screen-reader review.
- Test evidence must include exact command or procedure, result, commit/CI URL, and unresolved gaps.

## Definition of done

Acceptance criteria are testable and met; tests actually ran and results are recorded; errors and permission denials are handled; documentation is updated; privacy/security implications are reviewed; rollback is understood; and required owner approval is captured. Never label a feature complete based only on its UI.
