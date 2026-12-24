# Architecture and stack decision

This is a living decision record. Stack and provider work must follow Phase 2 in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Do not provision paid services, enable real-data collection or lock in material providers before required owner approval.

## Current implemented scaffold

- Next.js App Router
- React
- TypeScript
- CSS
- npm
- GitHub Actions checks for typecheck, lint and production build

This is a starting point, not a validated final production architecture. A successful CI run verifies only the checks executed in that run.

## Proposed production approach

Prefer one maintainable web application, managed PostgreSQL, an established authentication provider, private object storage for enrollment evidence/export files, transactional background jobs, and an email provider after evaluating budget, data region, access controls, quotas, retention, accessibility, reliability and exit costs. This remains a proposal until the owner approves the relevant decisions.

## Phase 2 decision tasks

- Confirm supported Node.js/npm versions and package manager.
- Commit a lockfile and establish clean, reproducible CI installs.
- Review dependency audit findings and plan compatible updates without blind force upgrades.
- Verify typecheck, lint, build and the next appropriate test layers.
- Compare hosting, database, identity, storage, email and optional WhatsApp providers against a documented scorecard.
- Define local/test/staging/production environment separation and secret management.
- Record decisions and rationale in ADRs; keep unresolved items visibly open.

## Decision criteria

Functional fit, security, transaction integrity, reliability, accessibility, maintainer skills, hosting/data location, total cost, vendor lock-in, testability, backups, monitoring, recovery and ease of exit.

## Not yet decided

Database/auth provider, hosting, storage, email/WhatsApp vendors, domain, region, expected traffic, monthly budget, authorized production administrators and data-retention schedule. Do not invent credentials or enable services before owner approval.

## Guardrails

Avoid custom authentication and unnecessary microservices. Keep secrets server-side. Validate and authorize all mutations on the server. Use database constraints and transactions for event capacity, duplicate prevention and role changes. Use synthetic data outside production. Do not collect real student data until the privacy and security gates are passed.
