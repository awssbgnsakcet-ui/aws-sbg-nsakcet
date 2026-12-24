# Architecture and stack decision

## Current verified choice
**Implemented scaffold:** Next.js App Router, React, TypeScript, CSS, npm. This is a starting point, not yet a validated final production architecture.

## Proposed production approach
Keep one maintainable web application and add a managed PostgreSQL database, established authentication provider, private object storage for enrollment evidence/export files, transactional background jobs, and an email provider only after evaluating budget, data region, access controls, quotas, retention, and exit costs.

## Decision criteria
Functional fit, security, transaction integrity, reliability, accessibility, maintainer skills, hosting/data location, total cost, vendor lock-in, testing, backups, monitoring and recovery.

## Not yet decided
Database/auth provider, hosting, storage, email/WhatsApp vendors, domain, region, expected traffic, monthly budget and data-retention schedule. Do not invent credentials or enable services before owner approval.

## Guardrails
Avoid custom authentication and unnecessary microservices. Keep secrets server-side. Validate and authorize all mutations on the server. Use database constraints and transactions for event capacity, duplicate prevention, and role changes.
