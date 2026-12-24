# Integration contracts and dependency map

This Phase 1 contract defines behaviour expected from external systems without selecting a vendor. Provider selection is a Phase 2 decision and must be supported by a reviewed ADR and authorized approval.

## Provider-neutral contracts

### Identity provider
Required capabilities: verified email, secure sessions, recovery, MFA support, rate limiting, account/session revocation, audit hooks, data export/deletion support, documented incident response and acceptable region/subprocessor terms.

Application responsibilities: server-side authorization and eligibility state; role assignment; generic recovery responses; fresh-auth checks; mapping provider identity to an opaque local account ID. Provider claims alone do not establish NSAKCET eligibility or admin privileges.

Failure behaviour: fail closed for protected operations; never silently downgrade authorization. Existing approved public pages remain readable. Show a safe recovery/support path without exposing account existence.

### Relational database
Required capabilities: managed PostgreSQL-compatible relational transactions, unique constraints, migrations, encrypted connections/storage, backup and restore, least-privilege credentials, monitoring and export portability.

Application responsibilities: enforce event capacity/uniqueness transactionally; keep separate domain states; use migrations and reviewed schema changes. Avoid provider-specific SQL unless documented.

Failure behaviour: no success response for a write that did not commit; idempotent retries; public pages may serve approved cached/static content if safe.

### Email delivery
Required capabilities: verified sender/domain, templating, delivery/bounce events, rate controls, suppression management, region/subprocessor transparency and appropriate data-processing terms.

Application responsibilities: approved templates, minimum personal information, idempotent notification keys, bounded retries, redaction and monitoring.

Failure behaviour: core database action remains committed; notification job is marked retryable/failed and visible to operators. Do not duplicate the business operation to retry an email.

### Private object storage
Required capabilities: private-by-default buckets/containers, scoped service identity, encryption, short-lived signed URLs or authenticated proxy, lifecycle deletion and audit events.

Application responsibilities: content/type/size validation, malware scanning where available, no public evidence URLs, authorization before issuing a download, artifact expiry and cleanup.

Failure behaviour: if storage is unavailable, do not claim upload/export completion; retry safely or report a supportable failure.

### Background jobs/queue
Required capabilities: durable retries, idempotency keys, bounded backoff, dead-letter/failure visibility and access controls.

Application responsibilities: transactional enqueue/outbox for notifications and workflow side effects, state machine validation, correlation IDs and redacted logs.

Failure behaviour: jobs must not perform duplicate registrations, repeated deletion, duplicate role changes or repeated notifications without idempotency protection.

### Monitoring and error reporting
Required capabilities: access-controlled logs, retention controls, alerting, incident export and secrets/PII redaction.

Application responsibilities: distinguish expected validation failures from operational errors; never log passwords, OTPs, session tokens, evidence or export contents.

## Dependency map

| Capability | Depends on | Blocks |
|---|---|---|
| Public design and content | Approved facts, logo/media rights, sitemap and accessibility requirements | Phase 4 completion |
| Student account approval | Identity provider, approved eligibility process, private evidence handling and retention | Member features and registration eligibility |
| Event registration | Database transactions, identity/eligibility, approved event rules | Live event registration |
| Membership | Database, approved membership policy, assigned membership operator | Membership management |
| Volunteering | Database, eligibility, approved application fields and coordinator | Live applications |
| Email notifications | Approved sender/domain, email provider, templates and consent/purpose rules | Verification, security alerts and workflow notifications |
| Export/deletion | Data dictionary, approved retention schedule, authorization, private storage, jobs and email | Privacy requests in production |
| Production release | Domain/hosting, monitoring, backups/restore, incident owner, privacy/security review and owner approval | Any real-data collection |

## Provider evaluation checklist
Compare security controls and certifications where relevant, data residency and subprocessors, total cost at expected usage, quotas/rate limits, accessibility, reliability/SLA, backups, portability/export, account recovery, support, observability, lock-in, deletion guarantees and exit costs. Record evidence and trade-offs; do not select based on familiarity alone.

## Current decision
No hosting, database vendor, identity provider, email provider, object-storage provider, queue provider, analytics service, official domain or official support email is selected. These remain open pending cost/security/region and institutional approval. No credentials are required for Phase 1 and none should be added to source control.
