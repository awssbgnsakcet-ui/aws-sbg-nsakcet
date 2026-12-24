# AWS SBG NSAKCET Website

Official website starter for the AWS Student Builder Group (SBG), NSAKCET, Hyderabad.

## Status
This repository currently contains a frontend scaffold and project documentation. It is not production-ready: authentication, authorization, database persistence, email delivery, and other backend features must be implemented and security-reviewed before launch.

## Public pages
- Home
- About & Team
- Events & Workshops
- Membership
- Volunteering
- Projects & Achievements
- Resources & Gallery (planned)
- FAQs & Contact
- Account Access

## Requirements
- Node.js 20+
- npm

## Local development
```bash
npm install
npm run dev
```

## Checks
```bash
npm run typecheck
npm run lint
npm run build
```

Read `docs/REQUIREMENTS.md`, `docs/ARCHITECTURE.md`, `docs/DATA_MODEL.md`, `docs/SECURITY.md`, `docs/DECISIONS.md`, and `docs/LAUNCH_CHECKLIST.md` before implementing backend features.

## Security
Never commit secrets, real student data, credentials, or private enrollment documents. Use environment variables and least-privilege access. Do not enable real student accounts until identity verification, access control, deletion/export workflows, audit logging, and security testing are complete.

## Club details to confirm before launch
- Official support email and domain
- Approved college and club logos
- Authorized super-admin identities
- Hosting, database, email provider, budget, and data-retention policy

## License
See `LICENSE`.