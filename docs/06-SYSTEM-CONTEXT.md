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
