# Risk register and backlog

| Risk | Priority | Mitigation / next action | Status |
|---|---|---|---|
| Placeholder pages mistaken for live account system | High | Keep explicit warning; no real-data forms until backend and release gates pass | Open |
| Public repository exposes future secrets or student data | High | Secret scanning, review, `.gitignore`, no real data in fixtures | Ongoing |
| No official support email/domain or approved content | High | Confirm with club/college before launch; publish only verified facts | Open — owner decision |
| No backend authentication or authorization | Critical | Implement established identity provider and server-side RBAC before protected features | Blocked on Phase 5–6 |
| Event capacity could be exceeded if frontend-only logic is used | High | Transactional persistence, uniqueness constraints and concurrency tests | Blocked on Phase 5/7 |
| Retention/privacy terms not formally approved | High | College/legal review and documented retention schedule; no real-data collection before approval | Open — owner/institutional approval |
| Dependency drift or vulnerable transitive package | High | Lock dependency graph; CI uses `npm ci` and `npm audit --audit-level=moderate`; review Dependabot PRs before merging | Mitigated by lockfile, audit CI and reviewed updates; PR and post-merge CI passed; ongoing control |
| Hosting/provider costs or data region unknown | Medium | Compare options and get authorized owner approval before procurement | Open — Phase 2 |
| Enrollment evidence is over-collected or retained too long | High | Minimize fields, restrict reviewer access and approve deletion/retention rules | Open — privacy gate |
| Privileged account compromise or role escalation | Critical | Server-side deny-by-default RBAC, strong admin MFA recommendation, fresh auth, reasoned audit records and role review | Required control; implementation pending |
| Export or deletion job leaks data or partially completes | High | Private storage, short-lived links, idempotent state machines, cleanup and integration tests | Blocked on Phase 5/7/8 |
| Provider outage creates duplicate or misleading workflow results | Medium | Idempotency, bounded retries, visible failed states and manual fallback | Required design; implementation pending |

## Prioritized backlog

1. Phase 3: begin UI/UX research and design after Phase 2 gate passed; keep dependency audit and Dependabot as ongoing maintenance controls.
2. Owner/institutional gate before dependent backend work: use [provider and environment evaluation](28-PHASE-2-STACK-AND-ENVIRONMENT.md) to approve hosting, database, identity, email, storage and jobs; record ADRs without committing spend or region prematurely.
3. Phase 2: validate CI configuration, test scripts, environment separation, security scanning and local setup instructions.
4. Phase 3: design the approved sitemap, mobile/desktop states, accessibility behaviour and content/assets inventory.
5. Phase 4: implement public UI only after design/content acceptance; keep account/data collection disabled.
6. Phase 5–8: implement backend, identity, workflows and privacy/operations controls in dependency order.
7. Phase 9: obtain institutional policy/content approval and explicit release authorization before production or real-data collection.

## Delivery workflow and phase gate

Prioritize work by phase dependency and risk. The active phase's acceptance criteria take precedence; later-phase implementation must not bypass prerequisites. Update this register when evidence, blockers or owner decisions change risk.

The authoritative sequence, detailed task lists, deliverables, acceptance criteria, exit gates and phase-report template are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Work one phase at a time and do not mark a phase complete without recorded evidence.
