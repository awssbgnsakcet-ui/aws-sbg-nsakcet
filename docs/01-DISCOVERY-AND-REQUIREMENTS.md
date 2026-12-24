# Discovery and requirements register

Statuses: **Confirmed** means supplied by the project owner; **Proposed** means recommended default; **Open** means real-world information is missing; **Blocked** means dependent work must not launch.

| ID | Requirement | Status | Acceptance evidence |
|---|---|---|---|
| REQ-001 | Public club site for AWS SBG NSAKCET | Confirmed | Public pages build and render |
| REQ-002 | Home, about/team, events, membership, volunteering, projects, resources/gallery, FAQ/contact, account access | Confirmed | Routes exist and navigation links work |
| REQ-003 | Protected member features require approved student accounts | Confirmed | Server-side authorization tests pass before launch |
| REQ-004 | Email verification and approved enrollment evidence before account approval | Confirmed | Positive and negative verification tests |
| REQ-005 | Super admins alone manage admin roles | Confirmed | Authorization tests prove other roles cannot change roles |
| REQ-006 | Event capacity and duplicate registrations are enforced transactionally | Confirmed | Concurrent integration test proves capacity cannot be exceeded |
| REQ-007 | Deletion/export requests have authorized review and auditable outcomes | Confirmed | End-to-end tests and retention policy approved |
| REQ-008 | WhatsApp updates require consent and an approved provider | Confirmed | Consent capture, opt-out, and delivery logs tested |
| REQ-009 | Official domain, support email, logos, provider choices and budget | Open | Owner/college confirmation recorded |
| REQ-010 | Production launch and real-data collection | Blocked | Security, privacy, accessibility, recovery, and owner gates passed |

## Non-functional requirements
- Target WCAG 2.2 AA.
- Server-side validation and authorization for protected operations.
- Mobile-first responsive experience, maintainable documentation, and repeatable CI.
- Privacy-by-design, least privilege, data minimization, documented retention, and recovery testing.

Update this register whenever scope or acceptance criteria change.

## Delivery workflow and phase gate

Requirements are completed in Phase 1. Each requirement must be testable, linked to a workflow and acceptance evidence, and marked Confirmed, Proposed, Assumption, Open, Blocked or Verified. Do not implement dependent features while material requirements remain unresolved.

The authoritative sequence, detailed task lists, deliverables, acceptance criteria, exit gates and phase-report template are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Work one phase at a time. Do not mark a phase complete without recorded evidence, and do not begin dependent implementation before the current phase gate passes.

## Detailed Phase 1 baseline

This concise REQ-001–REQ-010 summary is the discovery index. The detailed, testable requirement IDs, priorities, dependencies and acceptance evidence are maintained in [22 — Phase 1 Requirements Register](22-PHASE-1-REQUIREMENTS-REGISTER.md). Record implementation evidence against the detailed IDs; keep open owner/institutional decisions open and do not treat this summary as approval to collect real data.
