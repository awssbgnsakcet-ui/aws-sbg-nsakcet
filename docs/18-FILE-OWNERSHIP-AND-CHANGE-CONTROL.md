# File ownership and change control

| Area | Primary owner | Change rule |
|---|---|---|
| Requirements and decisions | Product/club owner | Material scope or policy changes require owner confirmation |
| Public page copy | Club communications owner | Verify facts, dates, names and permissions before publication |
| UI/CSS | Frontend maintainer | Keep responsive/accessibility checks with changes |
| Authentication/authorization | Backend/security maintainer | Require security review and authorization tests |
| Data model/migrations | Backend/data maintainer | Review migration, integrity, rollback and recovery impact |
| CI/deployment/secrets | Repository/operations maintainer | Least privilege; never store secrets in files |
| Privacy/export/deletion | Authorized privacy administrator | Document lawful purpose, review, retention and audit behaviour |

Before changing accepted shared files, explain reason, dependencies and risk, make the smallest safe change, run regression checks, and update documentation. Destructive or material changes require owner approval.

## Delivery workflow and phase gate

Use the standard work cycle: inspect, scope, implement focused changes, test, review the diff, update docs/status, verify the gate, then report. Preserve existing work and seek owner approval for material scope, privacy, security, cost or architecture changes.

The authoritative sequence, detailed tasks, deliverables, acceptance criteria and exit gates are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Do not begin dependent implementation before the current phase gate passes.
