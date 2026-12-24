# System context and components

```mermaid
flowchart LR
  Visitor[Public visitor] --> Web[Next.js website]
  Student[Verified student] --> Web
  Admin[Authorized club administrator] --> Web
  Web -. planned .-> Auth[Managed identity provider]
  Web -. planned .-> DB[(PostgreSQL database)]
  Web -. planned .-> Store[Private object storage]
  Web -. planned .-> Email[Email delivery provider]
  Jobs[Scheduled/background jobs] -. planned .-> DB
  Jobs -. planned .-> Store
  Jobs -. planned .-> Email
```

Solid arrows indicate user access to the current frontend; dotted links are proposed components and are not implemented. Every external integration needs documented credentials handling, failure modes, privacy terms, monitoring, retry/idempotency behaviour and a fallback.

## Delivery workflow and phase gate

System boundaries and external dependencies are reviewed in Phase 1 and finalized through Phase 2 architecture decisions. Do not provision providers or introduce real-data integrations before required owner approval.

The authoritative sequence, detailed task lists, deliverables, acceptance criteria, exit gates and phase-report template are in [20 — Sequential Workflow and Phase Plan](20-SEQUENTIAL-WORKFLOW-AND-PHASE-PLAN.md). Work one phase at a time. Do not mark a phase complete without recorded evidence, and do not begin dependent implementation before the current phase gate passes.
