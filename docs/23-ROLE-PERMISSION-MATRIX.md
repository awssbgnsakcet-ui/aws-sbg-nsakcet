# Role and permission matrix

**Status:** Phase 1 baseline; implement and test in Phases 5–7.  
**Principle:** deny by default. Permissions are enforced on the server for every request and every record; hiding a UI control is not authorization.

## Roles

- **Guest:** unauthenticated visitor.
- **Registered student — pending:** email verified but eligibility review incomplete.
- **Approved student:** verified account and approved NSAKCET eligibility.
- **Suspended student:** access restricted by authorized review; can use approved support/recovery paths only.
- **Event operator:** assigned admin role limited to event content and registrations.
- **Membership operator:** assigned admin role limited to membership records.
- **Volunteer coordinator:** assigned admin role limited to volunteer opportunities/applications.
- **Content editor:** assigned admin role limited to public content and announcements.
- **Support/privacy operator:** assigned role for support and privacy requests only, with sensitive records minimized.
- **Super admin:** designated trusted operator; only role allowed to grant/change/revoke administrative roles.
- **System worker:** non-human service identity with narrow task-specific permissions; never used for interactive login.

One person may hold multiple explicitly assigned admin capabilities, but all permissions must be granted by a super admin, logged, periodically reviewed and revoked when no longer needed. No role is inferred from email domain, client payload or URL.

## Permission matrix

Legend: **Y** = allowed within own scope; **A** = allowed only for assigned records/actions; **N** = denied.

| Capability | Guest | Pending | Approved student | Event operator | Membership operator | Volunteer coordinator | Content editor | Support/privacy operator | Super admin | System worker |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Read approved public content | Y | Y | Y | Y | Y | Y | Y | Y | Y | N |
| Submit account/eligibility request | Y | Y | Y | N | N | N | N | N | N | N |
| Read/edit own basic profile | N | Y | Y | N | N | N | N | N | N | N |
| Read own event registrations | N | N | Y | A | N | N | N | N | A | N |
| Register/cancel where rules allow | N | N | Y | A | N | N | N | N | A | N |
| Manage event content/capacity | N | N | N | A | N | N | N | N | Y | N |
| Read/manage membership records | N | N | own status only | N | A | N | N | N | Y | N |
| Manage volunteer vacancies/applications | N | N | own applications | N | N | A | N | N | Y | N |
| Publish public content | N | N | N | N | N | N | A | N | Y | N |
| Handle support/privacy requests | N | N | own request | N | N | N | N | A | Y | N |
| Request own data export | N | N | Y | N | N | N | N | N | A | N |
| Review deletion request | N | N | N | N | N | N | N | A | Y | N |
| Withdraw deletion request | N | N | Contact support only | N | N | N | N | A | Y | N |
| Grant/change/revoke admin roles | N | N | N | N | N | N | N | N | Y | N |
| Read audit records | N | N | own security events only | scoped | scoped | scoped | scoped | scoped privacy actions | Y | task-specific only |
| Run expiry/notification jobs | N | N | N | N | N | N | N | N | configure only | A |

## Mandatory authorization rules
1. Every protected API/server action performs authentication, eligibility, role, object ownership and state checks server-side.
2. A role or status supplied by the browser is never authoritative.
3. Admin roles are separate from student status. Suspending a student does not silently grant or preserve privileged access.
4. Super-admin role changes require fresh authentication, a reason, audit record and (when technically feasible) a second-person review for high-impact changes. No self-service escalation.
5. Support/privacy access is purpose-bound and should expose only the fields needed for the task; sensitive evidence is not generally visible to all admins.
6. System workers use separate credentials, narrow permissions and idempotent jobs; they cannot grant roles.
7. Failed authorization must not disclose whether another student's record exists.
8. Every admin role has an owner, scope, grant date, review date and revocation path.
9. Emergency access must be time-bounded, logged and reviewed; no hidden permanent backdoor.
10. Tests cover direct URL/API access, cross-account object IDs, revoked sessions, role changes and pending/suspended accounts.

## Open owner approvals
- Names of actual authorized operators and institutional authorization are not yet supplied; no real identities are inferred.
- The college must approve any evidence used to verify student eligibility and the process for suspension/appeal.
- Whether dual approval is mandatory for super-admin changes is a security recommendation for institutional approval; the baseline requires fresh auth, reason and audit regardless.
