# Development workflow

This document implements the task cycle in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Phase order and gates are mandatory.

## Before work

1. Confirm repository `awssbgnsakcet-ui/aws-sbg-nsakcet`, current branch, HEAD commit and recent changes.
2. Identify the active phase and its acceptance criteria; do not start later-phase implementation prematurely.
3. Inspect the relevant files and docs before editing; preserve existing work.
4. State the task scope, dependencies, risks, expected files, acceptance checks and rollback/undo approach.
5. Ask the owner only for material decisions affecting scope, cost, privacy, security, providers, official facts or policy. Use safe defaults for routine choices.

## Implementation and review

1. Use a focused branch for non-trivial work; avoid direct pushes to protected `main` where settings permit.
2. Make a small, coherent, reviewable change with a descriptive commit message.
3. Include tests and documentation for behaviour changes.
4. Inspect the full diff for unintended changes, regressions, secrets, privacy/security issues, accessibility and misleading UI/content.
5. Run applicable automated checks and manual review; record exact outcomes rather than assuming success.
6. Open a pull request describing intent, affected routes/data, security/privacy impact, tests, known gaps and rollback.
7. Require CI checks and review before merge when repository settings permit.
8. Update phase status, risks, ADRs, README and release notes as applicable.
9. Verify the phase exit criteria before advancing.

## Local commands

- `npm install` (until reproducible lockfile setup is established)
- `npm ci` (only after a committed lockfile exists)
- `npm run dev`
- `npm run typecheck`
- `npm run lint`
- `npm run build`

## Safety

Never commit `.env.local`, tokens, credentials, student records, exports or private evidence. Do not place secrets in issue descriptions, logs or screenshots. Use synthetic test data. Do not collect real student data until approved privacy terms, retention and minimum security controls are operational.

## Required task report

- Active phase and task:
- Files/commit/PR:
- Checks and evidence:
- Manual review:
- Risks/defects:
- Docs/status updated:
- Gate result and next permitted task:
