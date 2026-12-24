# Operations, backup and recovery

## Required before production
- Name accountable owners for support, security incidents, vendor billing and recovery.
- Monitor availability, application errors, background job failures, auth abuse and notification delivery without logging sensitive payloads.
- Define backup frequency, encryption, access, retention and recovery-point/recovery-time objectives with the owner.
- Test restore from backup, not merely backup creation.
- Document provider outage fallback, credential rotation, administrator offboarding, incident triage, data-breach escalation and rollback.
- Automatically expire export files and clean up eligible temporary files.
- Review admin access and connected integrations regularly.

No production monitoring, backups, or incident response integration is currently implemented in this scaffold.

## Delivery workflow and phase gate

Operational controls are designed early and implemented/tested in Phase 8 before release. Backups, restore drills, monitoring, incident response, cleanup jobs and support ownership must be evidenced rather than assumed.

The authoritative sequence, detailed task lists, deliverables, acceptance criteria, exit gates and phase-report template are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Work one phase at a time and do not mark a phase complete without recorded evidence.
