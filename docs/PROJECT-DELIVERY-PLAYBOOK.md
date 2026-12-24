# Project delivery playbook — AWS SBG NSAKCET

This file adapts the reusable discovery, architecture, and delivery playbook to this repository. The uploaded source playbook remains the general reference; this document records how its rules apply here.

## Source of truth
- Use owner-approved requirements and the verified GitHub repository state as authoritative.
- Label facts Confirmed, Proposed, Assumption, Open, Blocked, or Verified.
- Never claim a feature is complete, tested, secure, or deployed without evidence.
- Keep the README, requirements register, phase status, risk register, and release notes current.

## Required delivery sequence
1. Audit repository, history, routes, documentation, CI and deployment state.
2. Complete requirements, role/permission boundaries, workflows and acceptance criteria.
3. Confirm architecture and provider choices before selecting paid services or collecting data.
4. Complete UX, design-system and accessibility foundations.
5. Verify frontend foundation and automated checks.
6. Implement backend, persistence and migrations.
7. Implement authentication, authorization, sessions, recovery and audit controls.
8. Implement complete event, membership, volunteering and privacy-request workflows with tests.
9. Implement monitoring, backups, restore drills, deployment and rollback.
10. Run integrated acceptance, security, accessibility, privacy and recovery checks before release.

## Change control
- Make small, reviewable changes and update relevant documentation.
- Preserve existing user work; inspect a file before replacing it.
- Material changes to scope, privacy, security, cost, data handling or architecture require owner confirmation.
- Use pull requests, meaningful commits, CI and review where available.
- Never commit secrets, tokens, student records, enrollment evidence or exports.

## Quality gates
- Target WCAG 2.2 AA.
- Test happy paths plus boundary, invalid, unauthorized, duplicate, concurrent and failure cases.
- Validate and authorize every protected operation on the server; UI hiding is not security.
- Use transactions and uniqueness constraints for event capacity, duplicate prevention and privileged state changes.
- Define data minimization, retention, access control, export expiry and deletion before real data is collected.
- Separate implemented, tested, deployed and owner-approved status.

## Current verified project status
- Frontend scaffold and public page routes are present in GitHub.
- Planning documents cover requirements, roles, workflows, architecture, data, security, UX, testing, deployment, operations, risks and acceptance status.
- Backend authentication, database, admin functions, persistent registration, notification delivery, backups and production deployment are not implemented.
- CI is configured to run typecheck, lint and build; inspect Actions results for actual outcomes.

## Definition of done
A phase is complete only when acceptance criteria are met, tests have actually run, results and defects are documented, relevant documentation is updated, security/privacy implications are reviewed, and required owner approval is recorded. Do not move to production while required launch checklist items remain unchecked.
