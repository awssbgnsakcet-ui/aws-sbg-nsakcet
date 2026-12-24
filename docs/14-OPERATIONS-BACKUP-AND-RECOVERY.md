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
