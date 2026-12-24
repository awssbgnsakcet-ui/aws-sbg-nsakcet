# Deployment and environments

## Current state
No deployment target or production domain has been confirmed. `.env.example` contains a local site URL placeholder; no production secrets should be added to Git.

## Environment plan
Separate local development, staging/test and production where practical. Use distinct credentials and data. Keep production student data out of development fixtures. Configure secrets through the approved hosting secret manager.

## Release steps
1. Confirm domain, hosting region, budget and provider approvals.
2. Verify CI, dependencies, environment variables and HTTPS.
3. Apply reviewed database migrations and verify backups.
4. Check access controls, storage permissions, email deliverability and security headers.
5. Run smoke, accessibility and critical workflow checks.
6. Deploy with rollback plan and monitor errors.
7. Record release version, approver, test evidence and rollback outcome.

## Delivery workflow and phase gate

Deployment planning belongs to Phase 2; production deployment is deferred until Phase 9. Keep local/test/staging/production separated, keep secrets out of Git, and require smoke checks, monitoring, backup verification, rollback and explicit owner approval.

The authoritative sequence, detailed task lists, deliverables, acceptance criteria, exit gates and phase-report template are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Work one phase at a time. Do not mark a phase complete without recorded evidence, and do not begin dependent implementation before the current phase gate passes.
