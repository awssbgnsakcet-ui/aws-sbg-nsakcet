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
