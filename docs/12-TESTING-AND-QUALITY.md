# Testing and quality plan

## Current evidence
The repository has a CI workflow configured to install dependencies and run typecheck, lint, and build. A workflow file is not evidence that these checks have passed; inspect the latest GitHub Actions run before claiming success.

## Required test layers
- Typecheck, lint and production build on each pull request.
- Route smoke tests for every public page and 404 behaviour.
- Unit tests for validation and state transitions as features are implemented.
- Integration tests for authorization, transactions, capacity and duplicate prevention.
- End-to-end tests for account approval, event registration/cancellation, volunteer applications, exports and deletion.
- Accessibility checks and manual keyboard/screen-reader review.
- Security tests for unauthorized access, IDOR, rate limiting, upload restrictions and session recovery.
- Recovery tests for backups, job retries, export expiry and provider outage.

## Definition of done
Acceptance criteria are testable and met; errors and permission denials are handled; tests are run and results recorded; documentation is updated; privacy/security implications are reviewed; rollback is understood. Never label a feature complete based only on its UI.
