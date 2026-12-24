# Deployment and environments

## Current state
No deployment target or production domain has been confirmed. `.env.example` contains a local site URL placeholder; no production secrets should be added to Git.

## Environment plan
Separate local development, staging/test and production where practical. Use distinct credentials and data. Keep production student data out of development fixtures. Configure secrets through the approved hosting secret manager.

## Release steps
1. Confirm domain, hosting region, budget and provider approvals.
2. Verify CI, dependencies, environment variables and HTTPS.
3. Apply reviewed database migrations and verify backups.
4. Check access controls, storage permissions, email deliverability and security headers.
5. Run smoke, accessibility and critical workflow checks.
6. Deploy with rollback plan and monitor errors.
7. Record release version, approver, test evidence and rollback outcome.
