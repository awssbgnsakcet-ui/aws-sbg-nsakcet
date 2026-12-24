# Project delivery playbook — AWS SBG NSAKCET

This file adapts the reusable discovery, architecture, and delivery playbook to this repository. The detailed, authoritative phase sequence and per-phase acceptance criteria live in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). If summaries in other documents differ, follow that phase plan and update the conflicting document.

## Source of truth and status

- Use owner-approved requirements and verified GitHub repository state as authoritative.
- Label facts Confirmed, Proposed, Assumption, Open, Blocked, or Verified.
- Never claim a feature is complete, tested, secure, or deployed without evidence.
- Keep README, requirements, phase status, risk register and release notes current.
- Distinguish implemented, verified, owner-approved and deployed; they are not interchangeable.

## Mandatory sequential delivery order

0. Repository and documentation audit.
1. Planning and requirements.
2. Stack, tooling and system readiness.
3. UI/UX research and design.
4. Frontend implementation.
5. Backend and data foundation.
6. Identity, authorization and account security.
7. Core club workflows.
8. Privacy, security and operational readiness.
9. Integrated acceptance and release.
10. Post-launch operations and improvement.

Each phase must pass its documented exit gate before implementation moves to the next phase. Future-phase planning is allowed; bypassing prerequisites is not. Follow the detailed tasks, deliverables and acceptance criteria in the phase plan.

## Standard task cycle

1. Inspect current branch, commit, relevant files, docs, CI and existing behaviour.
2. Define scope, dependencies, risks, acceptance criteria and rollback.
3. Identify material owner decisions; use safe defaults for routine choices.
4. Make focused, reviewable changes without overwriting uninspected work.
5. Run applicable automated and manual checks and record evidence.
6. Review the diff for regressions, accessibility, privacy, security, secrets and misleading claims.
7. Update relevant docs, phase status, risk register and release notes.
8. Verify the phase gate and report outcomes before proceeding.

## Change control and safety

- Prefer focused branches and pull requests for substantive work; use meaningful commits and CI.
- Material changes to scope, privacy, security, cost, data handling, providers or architecture require owner confirmation.
- Never commit secrets, tokens, student records, enrollment evidence or exports.
- Do not collect real student data until approved privacy terms, retention and minimum security/release controls are operational.
- Do not invent official contacts, credentials, approvals, administrators, content or integrations.
- Never use force dependency upgrades without reviewing breakage and security impact.

## Quality gates

- Target WCAG 2.2 AA.
- Test happy paths, boundaries, invalid input, unauthorized access, duplicates, concurrency and failure cases as relevant.
- Validate and authorize every protected operation on the server; UI hiding is not security.
- Use transactions and constraints for capacity, duplicate prevention and privileged state changes.
- Define minimization, retention, access, export expiry and deletion before real data collection.
- Production requires tested rollback, monitoring, backups/restoration, approved content/policies and explicit owner approval.

## Current verified project state

- Public frontend scaffold and public routes are present in GitHub.
- Planning documents cover requirements, roles, workflows, architecture, data, security, UX, testing, deployment, operations, risks and acceptance.
- Backend authentication, database, admin functions, persistent registration, notification delivery, backups and production deployment are not implemented unless later evidence confirms a change.
- CI is configured for typecheck, lint and build; check actual run outcomes before claiming success.

## Definition of done

A phase is complete only when every acceptance criterion is met, tests actually ran, results and defects are documented, relevant documentation is current, security/privacy implications are reviewed, and required owner approval is recorded. Never promote production readiness solely because CI passes or a UI exists.
