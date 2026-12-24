# Roles and permissions

| Role | Intended permissions | Restrictions |
|---|---|---|
| Public visitor | Read published public pages and public resources | No access to private student records or admin actions |
| Student applicant | Manage own application and permitted profile fields | Pending until email verified and enrollment approved |
| Approved student | Manage own profile/contact details, sessions, eligible event and volunteer actions | Cannot access another student's records or override eligibility/capacity |
| Event administrator | Manage assigned events, registrations and cancellations | No global role management; only assigned scope |
| Membership/volunteer administrator | Review assigned membership/volunteer workflows | Least privilege; only necessary records |
| Support/privacy administrator | Handle authorized support and data requests | Access only for assigned cases; reason and actions audited |
| Super admin | Grant/change/revoke admin roles and manage system configuration | Strong authentication recommended; all privileged actions audited |

**Implementation rule:** This table is a plan, not active access control. Enforce permissions on the server for every operation and verify resource ownership. Never rely on hidden buttons or client-side role values.

## Delivery workflow and phase gate

Role and permission rules are established in Phase 1 and enforced/tested during Phase 6. All protected reads and mutations require server-side authorization; UI-only hiding is not a security control.

The authoritative sequence, detailed task lists, deliverables, acceptance criteria, exit gates and phase-report template are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Work one phase at a time. Do not mark a phase complete without recorded evidence, and do not begin dependent implementation before the current phase gate passes.

## Detailed permission matrix

Use [23 — Role and Permission Matrix](23-ROLE-PERMISSION-MATRIX.md) as the detailed planning baseline, including pending/suspended states, assigned admin scopes, system-worker boundaries and negative authorization tests. This file remains a summary; no permissions are implemented until server-side checks are delivered and tested.
