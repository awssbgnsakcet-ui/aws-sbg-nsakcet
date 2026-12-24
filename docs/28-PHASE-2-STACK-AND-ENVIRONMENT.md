# Phase 2 — Stack, Provider and Environment Evaluation

**Status:** Evaluation baseline; providers remain unapproved  
**Date:** 2026-12-24  
**Scope:** Technical options and decision gates only. No services were provisioned and no spend was authorized.

## Verified tooling baseline

- Next.js 16.5.3-compatible range, React 19, TypeScript, CSS.
- Node.js 24.x declared in `.nvmrc`, CI and Node type definitions.
- npm with committed `package-lock.json` (lockfile version 3).
- CI uses read-only repository permissions, `npm ci`, `npm audit --audit-level=moderate`, typecheck, ESLint and production build.
- Dependabot is configured for weekly npm and GitHub Actions update PRs.
- The site remains a public frontend scaffold; authentication, persistence, admin workflows, notifications and production deployment are not implemented.

## Recommended evaluation baseline (not provider approval)

Prefer a single Node.js-compatible Next.js application backed by managed PostgreSQL, a mature managed identity system, private object storage, an official email provider and idempotent scheduled/background jobs. Keep authorization and business rules server-side. Avoid microservices and custom authentication.

Given the club's AWS context, evaluate an AWS-aligned option first, but compare it against a low-operations managed Next.js option on actual cost, data location, operational burden and exit strategy. AWS context is a reason to evaluate AWS, not authorization to purchase it.

## Provider comparison matrix

| Capability | Candidate options | Strengths to validate | Risks / required checks | Decision |
|---|---|---|---|---|
| Next.js hosting | AWS Amplify Hosting; Vercel; Node.js container on AWS | Amplify aligns with AWS operations; Vercel has first-party Next.js support and PR previews; container offers broad Node.js compatibility | Confirm Next.js 16 feature support, adapter behaviour, India-region/logging controls, preview access, build minutes, bandwidth, compute cost, rollback and account ownership | Open |
| PostgreSQL | Amazon RDS for PostgreSQL; managed serverless PostgreSQL such as Neon; Supabase managed PostgreSQL | Managed backups; PostgreSQL transactions and uniqueness constraints support event capacity and duplicate prevention | Confirm India-region fit, private networking, pooling, point-in-time recovery, restore evidence, quotas, idle cost, growth cost and migration/export | Open |
| Identity and sessions | Amazon Cognito; managed identity service; Auth.js with supported provider | Prefer proven account lifecycle, email verification, session/recovery controls and MFA; managed identity reduces custom security code | Validate deletion, rate limits, admin MFA, session revocation, eligibility workflow, role mapping, pricing, support and data location | Open; no custom auth |
| Private file storage | Amazon S3 private bucket; provider object storage | Private objects, lifecycle/expiry rules, access policy and short-lived authorized download links | Block public access; verify encryption, least privilege, access audit, upload limits, retention cleanup, region, egress and restore | Open |
| Official email | Amazon SES; Resend or another transactional provider | Transactional delivery, verified sending domain, bounce handling and API integration | Verify domain ownership, sending limits, regional availability, data processing, cost and support process | Open |
| Background jobs | AWS Lambda + EventBridge; provider-native scheduler/queue | Retries, bounded execution, scheduling and visibility | Require idempotency, dead-letter/failure handling, concurrency control, monitoring and cleanup | Open |
| WhatsApp | Defer; evaluate approved official provider only if needed | May support opt-in announcements | Consent, template approval, data processing, account ownership, costs and withdrawal must be approved | Deferred |

Do not select a provider based only on a free tier or marketing claim. Compare feature compatibility, India-region/data location, total monthly costs and overages, security and restore controls, account ownership, vendor lock-in, data portability, and operational burden for student maintainers. Before approval, record the provider, region, cost ceiling, account owner, recovery contact, data-processing review and exit plan in a separate architecture decision record.

## Environment separation and secret handling

| Environment | Allowed data | Required controls |
|---|---|---|
| Local development | Synthetic fixtures only | `.env.local` is gitignored; never use production credentials or real student records |
| CI/test | Synthetic fixtures only | Lockfile-based install; no production secrets needed for baseline checks |
| Preview/staging | Synthetic or formally approved test data | Separate project/database/storage/identity from production; restrict preview access |
| Production (future) | Approved minimum necessary live data | Separate credentials/resources, least privilege, managed secret storage, admin MFA, monitoring, backups/restore and incident procedures before launch |

- `.env.example` documents names/placeholders only; it must never contain usable credentials.
- Never commit `.env`, `.env.local`, keys, tokens, database URLs, OTPs, student data or exports.
- Do not log secrets or unnecessary personal data; redact request payloads and provider errors.
- `NEXT_PUBLIC_*` values are browser-visible and must not contain secrets.
- Do not provision production services or enable collection without required approvals.
- If a secret is exposed, revoke/rotate it and investigate; deleting the line alone does not invalidate it.

## Local setup and quality commands

Requirements: Node.js 24.x and npm.

```bash
nvm use
npm ci
npm run dev
```

Before submitting a dependency or code change:

```bash
npm ci
npm audit --audit-level=moderate
npm run typecheck
npm run lint
npm run build
```

Change dependency manifests and lockfile together. Never use `npm audit fix --force` as a routine response; inspect advisories, supported versions, peer constraints and breaking changes first.

## Verification evidence and limitations

- Initial lockfile generation and audit workflow: [run #51613029250](https://github.com/awssbgnsakcet-ui/aws-sbg-nsakcet/actions/runs/51613029250), which reported 0 vulnerabilities after the Next.js and matching ESLint config upgrade.
- The temporary lockfile-bootstrap workflow was removed after generating the committed lockfile.
- The PR CI run must independently verify `npm ci`, audit, typecheck, lint and production build on the final branch head.
- A clean audit is time-bound evidence, not a guarantee against future advisories.
- No provider has been selected or service provisioned; no production readiness is claimed.

## Public technical references

- [Next.js deployment options](https://nextjs.org/docs/app/getting-started/deploying)
- [Next.js platform guide](https://nextjs.org/docs/app/guides/deploying-to-platforms)
- [AWS Amplify Next.js guide](https://docs.aws.amazon.com/amplify/latest/userguide/ssr-amplify-support.html)
- [Vercel vs Cloudflare Next.js comparison](https://vercel.com/kb/guide/next-js-on-vercel-vs-cloudflare)
- [Auth.js documentation](https://authjs.dev/getting-started)
- [Amazon SES pricing](https://aws.amazon.com/ses/pricing/)

Re-check provider documentation and current pricing when a decision is approved.
