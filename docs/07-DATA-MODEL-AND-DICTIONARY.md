# Data model and data dictionary

Proposed entities: User, StudentProfile, EnrollmentEvidence, VerificationToken, Session, AdminRole, Event, EventRegistration, WaitlistEntry, MembershipPlan, Membership, VolunteerOpportunity, VolunteerApplication, NotificationPreference, DataRequest, ExportJob, AuditEvent, Project, Resource.

| Entity | Purpose | Sensitive fields / rules |
|---|---|---|
| User | Identity and account state | Normalized verified email; never store raw passwords if provider-managed auth is used |
| StudentProfile | Eligibility and contact data | Minimize fields; protect academic identifiers |
| EnrollmentEvidence | Proof of enrollment | Private storage, limited reviewer access, expiry/retention policy |
| AdminRole | Privilege assignment | Super-admin-only mutations; audit every change |
| Event / Registration | Event configuration and participation | Unique user/event registration; capacity allocation transaction |
| WaitlistEntry | Ordered overflow | Unique entry, explicit state, transactional promotion |
| Membership | Plan and validity state | Manual renewal; separate from event eligibility |
| VolunteerApplication | Role-specific or general applications | Restrict to assigned reviewers and applicant |
| DataRequest / ExportJob | Export/deletion processing | Reviewer, reason, status, expiry and cleanup timestamps |
| AuditEvent | Security and administrative history | Append-only; avoid secrets and excessive personal data |

Use opaque IDs, indexes for common lookups, explicit foreign keys, state constraints and migrations. Keep enrollment evidence and export files private. Retention must be purpose-based and reviewed against applicable requirements; do not retain indefinitely by default.

## Delivery workflow and phase gate

Data modelling is specified during Phases 1–2 and implemented in Phase 5 after provider/region approval. Document purpose, sensitivity, access, minimization, retention and deletion for every personal-data category; use synthetic data outside production.

The authoritative sequence, detailed task lists, deliverables, acceptance criteria, exit gates and phase-report template are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Work one phase at a time. Do not mark a phase complete without recorded evidence, and do not begin dependent implementation before the current phase gate passes.

## Detailed data dictionary and retention gate

Use [25 — Data Dictionary and Retention Baseline](25-DATA-DICTIONARY-AND-RETENTION.md) for data-category purposes, access boundaries, sensitivity, field minimization and retention approval requirements. The entities here are proposed only. Exact retention periods and evidence-collection policy require institutional approval before live collection.
