# Architecture

## Current state
Next.js App Router frontend scaffold. Public content pages are static and use shared CSS. There is no database, authentication provider, email integration, payment processing, or member/admin backend.

## Recommended production architecture
- Next.js frontend with server-side validation for all protected mutations.
- Managed relational database (PostgreSQL) with migrations and least-privilege service credentials.
- Established authentication provider supporting verified email, secure sessions, MFA, recovery, and rate limiting.
- Role-based authorization enforced server-side on every protected operation.
- Email provider for verification, security alerts, and official status notifications.
- Private object storage for enrollment evidence and export files, with short-lived signed URLs and automatic cleanup.
- Background jobs for notifications, export expiry, deletion workflows, and waitlist processing.
- Centralized monitoring and append-only audit events with restricted access.

## Boundaries
Keep secrets server-side. Never trust client-supplied role, status, capacity, price, or identity claims. Use transactions/unique constraints for capacity and duplicate registrations. Do not store card data. Do not launch real student data collection until privacy review and security tests pass.

## Delivery workflow and phase gate

This legacy architecture summary must remain consistent with the canonical phase plan and current architecture decision. Provider choices remain open until Phase 2 review and owner approval; do not treat proposals as implemented services.

The authoritative sequence, detailed tasks, deliverables, acceptance criteria and exit gates are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Do not begin dependent implementation before the current phase gate passes.
