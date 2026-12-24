# Risk register and backlog

| Risk | Priority | Mitigation / next action | Status |
|---|---|---|---|
| Placeholder pages mistaken for live account system | High | Keep explicit warning; no real-data forms until backend exists | Open |
| Public repository exposes future secrets or student data | High | Secret scanning, review, `.gitignore`, no real data in fixtures | Ongoing |
| No official support email/domain or approved content | High | Confirm with club/college before launch | Open |
| No backend authentication or authorization | Critical | Implement established identity provider and server-side RBAC before protected features | Blocked |
| Event capacity could be exceeded if frontend-only logic is used | High | Transactional persistence and concurrency tests | Blocked |
| Retention/privacy terms not formally approved | High | College/legal review and documented retention schedule | Open |
| Dependencies/CI may fail due to missing lockfile or config issue | Medium | Generate lockfile, run checks and inspect Actions | Open |
| Hosting/provider costs or data region unknown | Medium | Compare options and get owner approval | Open |

## Prioritized backlog
1. Verify all files and latest CI result; add lockfile and fix build/lint failures.
2. Run public route, responsive and accessibility checks.
3. Confirm domain, support channel, logo rights, policies and provider budget.
4. Choose backend architecture and document ADRs.
5. Implement identity and server-side permissions.
6. Implement transactional event workflows and admin controls.
7. Implement membership, volunteering, notifications, export/deletion and operations.

## Delivery workflow and phase gate

Prioritize work by phase dependency and risk. The active phase's acceptance criteria take precedence; later-phase implementation must not bypass prerequisites. Update this register when evidence, blockers or owner decisions change risk.

The authoritative sequence, detailed task lists, deliverables, acceptance criteria, exit gates and phase-report template are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Work one phase at a time and do not mark a phase complete without recorded evidence.
