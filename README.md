# AWS SBG NSAKCET Website

Official website project for the AWS Student Builder Group (SBG), NSAKCET, Hyderabad.

## Project status

**Current phase: public frontend scaffold and project documentation.** The public routes and baseline styling are in the repository. Authentication, server-side authorization, database persistence, admin tools, notifications, event registration, membership/volunteering workflows, and production deployment are **not implemented**. Do not collect real student information or treat the account page as functional.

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

## Requirements and local development

- Node.js 20+
- npm

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

The GitHub Actions workflow runs these checks on pushes and pull requests. A configured workflow is not proof of success; inspect the [latest Actions run](https://github.com/awssbgnsakcet-ui/aws-sbg-nsakcet/actions).

## Project documents

Start with [project overview](docs/00-PROJECT-OVERVIEW.md), [requirements register](docs/01-DISCOVERY-AND-REQUIREMENTS.md), [roles and permissions](docs/02-ROLES-AND-PERMISSIONS.md), [workflows](docs/03-WORKFLOWS-AND-BUSINESS-RULES.md), [roadmap](docs/04-SCOPE-AND-ROADMAP.md), [architecture](docs/05-ARCHITECTURE-AND-STACK-DECISION.md), [testing plan](docs/12-TESTING-AND-QUALITY.md), [security/privacy threat model](docs/09-SECURITY-PRIVACY-THREAT-MODEL.md), and [launch checklist](docs/LAUNCH_CHECKLIST.md).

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