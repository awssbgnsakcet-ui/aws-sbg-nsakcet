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
