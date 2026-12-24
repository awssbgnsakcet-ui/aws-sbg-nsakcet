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


## Phase 2 verified tooling baseline (2026-12-24)

- **Runtime default:** Node.js 24.x, declared in `.nvmrc` and CI. Revisit when Node.js support status changes.
- **Package manager:** npm; `package-lock.json` is committed and uses lockfile version 3.
- **Reproducible install:** CI uses `npm ci`, not an unconstrained install.
- **Framework/security update:** Next.js and `eslint-config-next` were upgraded to the 16.5.3 line after the initial audit identified a moderate Next.js advisory and a high-severity transitive PostCSS advisory. ESLint was upgraded to 10.x and `eslint.config.mjs` migrated from legacy `FlatCompat` to the official flat-config imports; the unused direct `@eslint/eslintrc` dependency was removed. Node types align with Node 24.
- **Audit evidence:** `npm audit` reported 0 vulnerabilities (0 info, low, moderate, high, critical) against the updated lockfile in the Phase 2 lockfile-generation workflow. PR CI must repeat the audit against a clean install.
- **Maintenance:** Dependabot is configured for weekly npm and GitHub Actions update PRs. Updates must pass CI and be reviewed; automated updates are not automatically trusted or merged.
- **CI baseline:** read-only repository permissions; Node 24; npm cache; `npm ci`; `npm audit --audit-level=moderate`; typecheck; lint; production build.

Lockfile generation/audit workflow [#51613029250](https://github.com/awssbgnsakcet-ui/aws-sbg-nsakcet/actions/runs/51613029250) and lockfile refresh/audit workflow [#51613755395](https://github.com/awssbgnsakcet-ui/aws-sbg-nsakcet/actions/runs/51613755395) reported zero vulnerabilities. Final PR CI [#51614039580](https://github.com/awssbgnsakcet-ui/aws-sbg-nsakcet/actions/runs/51614039580) passed locked install, audit, typecheck, ESLint and production build on head `758db2297d12666de6cafb52b473852df4fcaf2e`. Temporary lockfile workflows were removed after use; post-merge CI remains required.

## Provider evaluation status

The provider-neutral shortlist and criteria are recorded in [Phase 2 Provider Comparison](28-PHASE-2-STACK-AND-ENVIRONMENT.md). No hosting, database, identity, storage, email, background-job provider, domain, region or spend is approved. Use a single Node.js-compatible Next.js deployment model first; avoid microservices until real requirements justify them.
