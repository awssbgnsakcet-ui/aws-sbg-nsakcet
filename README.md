# AWS SBG NSAKCET Website

Official website project for the AWS Student Builder Group (SBG), NSAKCET, Hyderabad.

## Project status

**Current state: public frontend scaffold and project documentation.** Public routes and baseline styling exist. Authentication, server-side authorization, database persistence, admin tools, notifications, event registration, membership/volunteering workflows, and production deployment are **not implemented**. Do not collect real student information or treat the account page as functional.

**Delivery rule:** this project follows a strict sequential phase workflow. The detailed phase plan, tasks, acceptance criteria, gates and reporting template are in [Sequential Workflow and Phase Plan](docs/20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Work must not jump ahead of the active phase's verified exit gate.

## Public routes

- `/` — Home
- `/about` — About & Team
- `/events` — Events & Workshops
- `/membership` — Membership
- `/volunteering` — Volunteering
- `/projects` — Projects & Achievements
- `/resources` — Resources & Gallery
- `/faq` — FAQs
- `/contact` — Contact
- `/privacy` — Draft privacy notice (requires approval)
- `/account` — Informational placeholder only

## Development setup

- Node.js 24.x (see `.nvmrc`)
- npm bundled with the supported Node.js release
- A network connection for the first dependency installation

```bash
nvm use
npm ci
npm run dev
```

If you do not use nvm, install Node.js 24.x and verify `node --version` before running `npm ci`. Do not use `npm install` for routine clean setup; update dependency manifests and lockfile together only when intentionally changing dependencies. Copy `.env.example` to `.env.local` only if local configuration is needed; never put real secrets in tracked files.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

The GitHub Actions workflow is configured to run these checks. A configured workflow is not evidence of success; inspect the [latest Actions run](https://github.com/awssbgnsakcet-ui/aws-sbg-nsakcet/actions) and record the run URL and outcome in the phase status document.

## Documentation map

- [Sequential workflow and detailed phase plan](docs/20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md) — authoritative phase order, tasks, acceptance criteria, exit gates and reporting rules.
- [Project overview](docs/00-PROJECT-OVERVIEW.md)
- [Requirements register](docs/01-DISCOVERY-AND-REQUIREMENTS.md)
- [Roles and permissions](docs/02-ROLES-AND-PERMISSIONS.md)
- [Workflows and business rules](docs/03-WORKFLOWS-AND-BUSINESS-RULES.md)
- [Scope and roadmap](docs/04-SCOPE-AND-ROADMAP.md)
- [Architecture and stack decision](docs/05-ARCHITECTURE-AND-STACK-DECISION.md)
- [Development workflow](docs/11-DEVELOPMENT-WORKFLOW.md)
- [Testing and quality](docs/12-TESTING-AND-QUALITY.md)
- [Security/privacy threat model](docs/09-SECURITY-PRIVACY-THREAT-MODEL.md)
- [Phase status and acceptance](docs/16-PHASE-STATUS-AND-ACCEPTANCE.md)
- [Phase 2 stack, provider and environment evaluation](docs/28-PHASE-2-STACK-AND-ENVIRONMENT.md)
- [Phase 2 exit report](docs/29-PHASE-2-EXIT-REPORT.md)\n- [Phase 3 UX and design specification — draft for owner review](docs/30-PHASE-3-UX-DESIGN-SPECIFICATION.md)\n- [Phase 3 content and asset approval register](docs/31-PHASE-3-CONTENT-ASSET-APPROVAL-REGISTER.md)
- [Risk register and backlog](docs/17-RISK-REGISTER-AND-BACKLOG.md)
- [Launch checklist](docs/LAUNCH_CHECKLIST.md)

## Security and privacy

Never commit secrets, credentials, tokens, student records, private enrollment evidence, or exports. Use environment variables and least-privilege access. Protected actions must be validated and authorized server-side. Privacy notice, retention schedule, official support contact, and domain must be confirmed before real-data collection.

## Open decisions before launch

- Official domain and club support/privacy email
- Approved college and club logos and publication permissions
- Authorized super-admin identities and access process
- Hosting, database, authentication, storage, email provider, region, and budget
- Approved privacy notice and purpose-based retention schedule

## License

See [LICENSE](LICENSE).
