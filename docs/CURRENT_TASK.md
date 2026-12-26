# Current Task — Phase 3 UI/UX Design Preparation

**Updated:** 2026-12-26  
**Repository:** `awssbgnsakcet-ui/aws-sbg-nsakcet`  
**Branch:** `docs/phase-3-design-preparation`  
**Base inspected:** `main` at `8484318503beae11879af733a13960dd3fe43c7a`  
**Status:** Draft prepared; awaiting owner review. No application implementation in scope.

## Objective
Complete pre-implementation design preparation for the public AWS SBG NSAKCET website, using the existing code and requirements as the source of truth.

## In scope
- Document route-by-route UX, responsive layouts, shared design tokens/components, interaction and edge states, accessibility requirements, and acceptance criteria.
- Record content, asset, branding, event, privacy, and contact approval dependencies.
- Update README, roadmap, phase status, and decision/release records.
- Keep changes documentation-only and use a reviewable pull request.

## Out of scope
- Editing application source/styles, adding dependencies, or changing routes.
- Provisioning providers, changing production configuration, or deploying.
- Enabling login, registration, membership/volunteer forms, data persistence, or student-data collection.
- Treating content drafts as institutional/legal approval.

## Acceptance criteria
- [ ] All 11 existing routes have page-level purpose, content hierarchy, interactions and important states.
- [ ] Design tokens and responsive/component rules are documented and traceable to the current UI.
- [ ] WCAG 2.2 AA target and a practical test plan are documented.
- [ ] Open content/asset approvals and CloudQuest date/status ambiguity are explicitly recorded.
- [ ] Documentation references, status and roadmap agree.
- [ ] Pull request diff contains no application code or secrets.
- [ ] CI and documentation-link review are checked and results recorded.
- [ ] Owner reviews the design draft before Phase 4 implementation starts.

## Risks and blockers
- The CloudQuest online-session date (25 Dec 2026) is past as of this update; the quiz is listed for 29 Dec 2026. Event owner must confirm actual status and publication copy.
- Official domain/support contact, logo permissions, team roster, privacy notice, retention periods, providers/region/budget, and production administrators remain unconfirmed.
- Source inspection has not been followed by live-browser visual testing or contrast measurements.
- Existing open Dependabot PRs #4 and #5 are independent and are not included in this change.

## Next actions
1. Review the documentation-only pull request and CI evidence.
2. Owner approves or adjusts the design direction and explicitly defers unresolved items.
3. Complete any required design/content corrections and record owner decision.
4. Only after Phase 3 gate passes, begin Phase 4 frontend implementation on a separate scoped change.
