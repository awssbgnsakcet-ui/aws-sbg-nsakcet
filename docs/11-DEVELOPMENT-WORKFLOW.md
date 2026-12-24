# Development workflow

1. Confirm repository and default branch before work.
2. Use a focused feature branch for non-trivial changes; avoid direct pushes to a protected main branch.
3. Make small, reviewable commits with descriptive messages.
4. Include tests and documentation for behaviour changes.
5. Open a pull request describing intent, affected routes/data, security/privacy impact, test evidence and rollback.
6. Require CI checks and review before merge when repository settings permit.
7. Never commit `.env.local`, tokens, credentials, student records, exports or private evidence.
8. Update phase status and release notes after verified work.

## Local commands
- `npm install`
- `npm run dev`
- `npm run typecheck`
- `npm run lint`
- `npm run build`

Use `npm ci` only after a package lockfile has been generated and committed.
