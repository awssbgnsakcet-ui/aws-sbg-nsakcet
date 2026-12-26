# Release notes

## 2026-12-24 — sequential workflow and Phase 0 audit
- Merged PR [#1](https://github.com/awssbgnsakcet-ui/aws-sbg-nsakcet/pull/1) into `main` (`90f0b3725e743ef4870eaf3a2592d488764860bf`).
- Added the authoritative Phases 0–10 workflow with task details, deliverables, acceptance criteria and exit gates.
- Added the Phase 0 repository audit report and reconciled existing project Markdown docs; corrected two broken local links.
- Pre-merge CI passed on the exact PR head. Post-merge CI remains to be verified.

## Unreleased — Phase 3 design preparation (documentation only)\n- Drafted route-by-route UX/design specification, design tokens, responsive rules, component states, accessibility checklist, and implementation boundary.\n- Added a content/asset approval register and recorded Phase 3 as in progress pending owner review.\n- Updated README, roadmap, decision index and current task tracking. No application code, dependencies, providers, or student-data collection were changed.\n\n## Unreleased — initial scaffold and documentation
- Added Next.js/React/TypeScript public website scaffold and shared responsive styling.
- Added public route placeholders for club information, events, membership, volunteering, projects, resources/gallery, FAQ/contact, privacy and account access.
- Added GitHub Actions workflow and issue templates.
- Added requirements, architecture, security, data model, decisions, launch checklist and expanded project delivery documentation.
- Explicitly documented that authentication, database, admin workflows, notifications, and production deployment are not implemented.

This is not a production release. Test evidence and owner approval remain outstanding.

## Delivery workflow and phase gate

Release notes record verified changes only. Distinguish documentation/code changes, passing checks, deployed changes and owner approval. A phase or release is not complete merely because CI passes.

The authoritative sequence, detailed tasks, deliverables, acceptance criteria and exit gates are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Do not begin dependent implementation before the current phase gate passes.
