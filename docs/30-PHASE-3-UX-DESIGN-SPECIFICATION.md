# Phase 3 — UI/UX Research and Design Specification

**Project:** AWS Student Builder Group (SBG), NSAKCET, Hyderabad website  
**Status:** Draft for project-owner review; not approval to implement  
**Prepared:** 2026-12-26  
**Baseline reviewed:** `main` at `8484318503beae11879af733a13960dd3fe43c7a`  
**Scope:** Design and content preparation only. No application code, production service, or real-data collection is authorized by this document.

## 1. Design goal and guardrails

Create a clear, credible, student-friendly public website that helps a visitor understand the club, discover approved events and learning resources, and find a safe next step. Preserve the existing Next.js App Router, route structure, dark visual identity, CSS-first styling, and working content until a demonstrated defect justifies change.

**Confirmed from repository:** the club website is intended to explain club activities and eventually support events, membership, volunteering, resources, and secure student-member services. The current app is a public scaffold. Authentication, persistence, admin tools, notifications, registration submission, and production deployment are not implemented.

**Design principles**
1. Content first: clear headings, short paragraphs, descriptive calls to action.
2. Consistency: one shared navigation, page shell, spacing scale, typography system, card style, notices, and footer.
3. Honest state: never present an inactive form, login, registration, or application as operational.
4. Mobile first: prioritize narrow screens and low-friction navigation.
5. Accessible by default: target WCAG 2.2 AA, with automated and manual verification.
6. Privacy by design: no live personal-data collection during the frontend phase.
7. Evidence and approval: publish only verified facts, approved identities, authorized logos, and permission-cleared media.
8. Incremental delivery: improve shared components and routes without a wholesale redesign.

## 2. Current UI evidence and gaps

The inspected source currently defines:
- Next.js App Router pages under `src/app`; React and TypeScript.
- Global CSS in `src/app/globals.css`, with dark navy background (`#0b1020`), dark panel (`#111a2e`), light text (`#f4f7fb`), muted text (`#aab7cc`), orange accent (`#ff9900`), cyan accent (`#57d8ff`), and translucent border token.
- DM Sans body and Space Grotesk display typography imported from Google Fonts.
- A home-page hero, feature cards, CTA section, page headers, notices, and footer styles.
- Individual inner pages currently repeat their own compact header/footer rather than using one shared site shell.
- Some pages use raw anchor elements where Next.js `Link` is already used elsewhere.
- The navigation includes multiple links and may wrap; no explicit mobile menu interaction is currently specified.
- The privacy page is explicitly a draft; support contact, official domain, approved team roster, and approved brand permissions are open.
- The account page correctly warns that authentication is not implemented and instructs visitors not to enter passwords, OTPs, or real student data.
- The events page references AWS CloudQuest 2026 dates but directs visitors to official announcements for final details; these facts must be checked before publication because the event dates are now in the past relative to this document's preparation date.

These are source-level observations, not browser-based visual verification. The existing application has not been visually inspected in a live browser as part of this design phase.

## 3. Proposed design system (review draft)

Keep the current dark-tech identity unless owner review requests otherwise. Reuse existing tokens before adding new ones.

### 3.1 Colour and semantics

| Token | Current value | Intended use |
|---|---|---|
| `--bg` | `#0b1020` | Main page background |
| `--panel` | `#111a2e` | Raised panels and cards |
| `--text` | `#f4f7fb` | Primary text and headings |
| `--muted` | `#aab7cc` | Supporting text; verify contrast at actual sizes |
| `--orange` | `#ff9900` | Primary action and emphasis; verify text contrast |
| `--cyan` | `#57d8ff` | Accent, eyebrow labels, links; verify contrast |
| `--line` | `rgba(255,255,255,.12)` | Subtle separators and card borders |

Add semantic tokens only when needed: focus ring, success, warning, error, disabled, surface-hover, and overlay. Do not communicate status through colour alone. Verify all foreground/background pairs against WCAG 2.2 AA; adjust combinations that fail rather than assuming the current palette passes.

### 3.2 Typography

- Body: DM Sans, 16px minimum default, comfortable line height (approximately 1.6–1.75 for prose).
- Display/headings: Space Grotesk, clear hierarchy; avoid overly tight line-height on small screens.
- Keep paragraph line length around 60–80 characters where practical.
- Use sentence case for page headings and action labels; reserve uppercase/letter spacing for short eyebrow labels.
- Provide a system-font fallback and avoid layout shifts if web fonts fail or load late.

### 3.3 Spacing, layout, and responsive behaviour

- Use a consistent 4px base spacing scale (4, 8, 12, 16, 24, 32, 48, 64, 80).
- Main content max width: retain the current approximately 1160px shell; long-form text max width approximately 820px.
- Desktop: horizontal primary navigation, 2–3 column card layouts where content supports them.
- Tablet: reduce gutters and card density; allow navigation to wrap without overlap.
- Mobile: one-column content, full-width or comfortably sized CTAs, no horizontal scrolling, navigation that remains discoverable and keyboard-operable.
- Breakpoint currently used by CSS: 760px. Validate against actual content; change only when responsive testing demonstrates need.
- Respect zoom/text enlargement and avoid fixed heights for content containers.

### 3.4 Components and states

Define reusable variants for:
- Site header / brand / primary navigation / mobile navigation.
- Main and inner-page layout shells.
- Page header (eyebrow, H1, lead).
- Primary, secondary, text, and disabled actions.
- Feature/event/resource cards.
- Notice variants: informational, warning, success, and error.
- Lists, section headings, metadata rows, breadcrumbs/back links where helpful.
- Site footer and privacy/support links.
- Form controls only when an approved, working backend workflow exists.

Every interactive component must define default, hover, keyboard focus, active, disabled, loading, success, and error behaviour as applicable. A disabled or unavailable workflow must explain why and offer a safe alternative; do not add decorative controls that do nothing.

### 3.5 Motion and media

- Keep motion subtle and nonessential; no autoplaying video or flashing effects.
- Respect `prefers-reduced-motion`; smooth scrolling must not be the only way to reach content.
- Use responsive image sizing, meaningful alternative text for informative images, empty alt text for decorative images, and captions/consent where relevant.
- Do not add logos, team photos, event photos, or partner marks until source and publication permission are confirmed.
- External Google Fonts import is a third-party network request; assess privacy/performance trade-offs before release. A self-hosted or system-font fallback may be considered later, but no migration is mandated by this spec.

## 4. Information architecture and navigation

### Primary navigation proposal
Home; About; Events; Membership; Volunteering; Projects; Resources; FAQs & Contact. Account access should be visually secondary and clearly labelled as planned/informational until authentication is delivered. Privacy remains in the footer and is linked contextually from relevant future forms.

The home page may keep a compact subset of links only if all routes remain reachable through a consistent navigation/footer. Do not add a hamburger menu unless it has accessible expanded/collapsed state, correct keyboard behaviour, and visible focus.

### Route inventory and page-level specification

#### `/` — Home
- **Purpose/audience:** orient prospective and current students; show what the club does and a clear next step.
- **Hierarchy:** brand/navigation; hero with concise value proposition; primary CTA to events; secondary CTA to club/about; community benefits; latest approved event or learning highlight only when verified; get-involved CTA; footer.
- **Actions:** navigate to events, about, volunteering, contact, and resources.
- **States:** if no approved upcoming event exists, show a general learning/community message rather than a stale event; no empty carousel or fabricated statistics.
- **Acceptance:** one H1; links work by keyboard; CTA hierarchy is obvious on mobile; no stale dates or unverified claims.

#### `/about` — About & Team
- **Purpose:** explain mission and ways of working.
- **Hierarchy:** page heading; purpose; community principles; team section only when names/roles are approved; contact CTA.
- **States:** if roster is unapproved, retain a transparent “team details will be published after confirmation” message.
- **Acceptance:** no invented identities or roles; headings and lists are semantic; content is readable at 200% zoom.

#### `/events` — Events & Workshops
- **Purpose:** help visitors understand approved activities and their current status.
- **Hierarchy:** page heading; upcoming/published event list; each event's date, format, location, eligibility, fee, capacity/status, registration deadline and accessibility/contact details only when confirmed; past-events area only if useful and approved.
- **Actions:** event detail/navigation; a registration CTA only when real registration is implemented and release-approved.
- **States:** upcoming, full, waitlist, cancelled, past, no published events, and loading/error states for a future data source.
- **Critical content gate:** CloudQuest 2026 is dated 25 and 29 December 2026 in existing copy. As of 26 December 2026, the online session date has passed and the quiz date is imminent. The event owner must confirm current status and any remaining event information before the page labels it upcoming or invites registration.
- **Acceptance:** no invented time, venue, capacity, price or registration availability; private meeting links and participant lists never appear publicly.

#### `/membership` — Membership
- **Purpose:** explain eligibility and approved terms.
- **Hierarchy:** eligibility; benefits/expectations; fee and validity only if approved; how to enquire; explicit state that online applications are not active yet.
- **Actions:** contact/enquiry only through an approved channel.
- **States:** no application CTA until account, backend, policy, and admin review are operational.
- **Acceptance:** no implied membership submission, payment or approval flow.

#### `/volunteering` — Volunteering
- **Purpose:** show contribution areas and current opportunities.
- **Hierarchy:** contribution categories; current approved openings if any; skills/availability expectations; contact CTA.
- **States:** if no openings are confirmed, explain how to enquire without presenting a fake application form.
- **Acceptance:** no collection of personal details until the approved workflow and privacy notice are ready.

#### `/projects` — Projects & Achievements
- **Purpose:** showcase verified club work.
- **Hierarchy:** approved projects with title, concise purpose, status, technologies, public links and consented contributors; submission suggestion route.
- **States:** clear empty state until verified entries exist.
- **Acceptance:** verify project facts and link safety; no private repositories, secrets, or unconsented personal details.

#### `/resources` — Resources & Gallery
- **Purpose:** help students learn and revisit club activities.
- **Hierarchy:** curated learning resources; categories/tags if volume justifies; approved gallery with captions and accessible alternatives.
- **States:** no-results and empty state; broken external resources should be reportable or removed.
- **Acceptance:** attribute sources; check external links; obtain photo/recording permissions and provide alt text/captions.

#### `/faq` — Frequently Asked Questions
- **Purpose:** answer common questions and reduce avoidable contact.
- **Hierarchy:** grouped questions on eligibility, events, membership, account status, privacy, and support.
- **Interactions:** native disclosure elements may be used if keyboard and screen-reader behaviour remain clear; otherwise keep answers visible.
- **States:** answers must distinguish current functionality from planned functionality.
- **Acceptance:** no conflicting eligibility, fee, account, privacy or event claims.

#### `/contact` — FAQs & Contact
- **Purpose:** direct visitors to a real, approved support route.
- **Hierarchy:** approved channel and response expectations; FAQ shortcuts; privacy/account support guidance.
- **States:** until the official contact is confirmed, retain a transparent placeholder and do not invent an email address or embed a live form.
- **Acceptance:** no unsupported contact claim; no unnecessary personal-data collection; abuse/rate limiting is required before any form is enabled.

#### `/privacy` — Privacy Notice
- **Purpose:** provide a truthful, approved notice for actual processing.
- **Hierarchy:** who operates the service; data collected and purpose; legal/consent basis as approved; sharing/providers; retention; rights and requests; security; contact; effective date/version.
- **State:** current source explicitly calls this a draft. It must remain labelled draft and not be represented as legal approval until institutional review is recorded.
- **Acceptance:** the published notice matches real data flows, vendors, retention, contact and applicable requirements; no collection before approval.

#### `/account` — Account Access
- **Purpose:** explain planned secure access without collecting credentials prematurely.
- **Hierarchy:** explicit “not available yet” status; high-level future safeguards; safe contact direction.
- **Actions:** no password, OTP, sign-in, sign-up, recovery, or upload controls before the identity/backend/security gates pass.
- **Acceptance:** warning remains prominent; page is excluded from search indexing as configured; no credential collection or implied working authentication.

## 5. Shared interaction and edge-state rules

- All routes have one descriptive H1, logical heading order, a skip link, a meaningful document title, and a visible focus indicator.
- Navigation works without a pointer. Focus order follows reading order and is not obscured by sticky elements.
- Links describe destinations; buttons describe actions. Avoid ambiguous repeated “Learn more” labels without context.
- No dead controls, fake form submission, false success messages, or placeholder links that look operational.
- Future forms must show field labels, required/optional state, inline error text, error summary when appropriate, retained safe input after recoverable errors, submission progress, success confirmation, and retry guidance.
- Errors must not expose stack traces, sensitive data, provider details, or internal identifiers.
- Future dynamic data needs explicit loading, empty, error, stale-data, and retry states.
- Confirm destructive actions and explain consequences before deletion/export or administrative state changes; these are future protected workflows, not Phase 4 UI-only features.

## 6. Accessibility and quality criteria

Target WCAG 2.2 AA. Use automated tools as a supplement, not a replacement for human checks.

Minimum review checklist:
- Text contrast and non-text control contrast are measured for every token combination in use.
- Full keyboard navigation, logical focus order, visible/unobscured focus, skip link, and no keyboard traps.
- Semantic landmarks, one primary H1, meaningful link names, alt text, labels, and announced validation/status messages.
- 200% text zoom and narrow viewport reflow without loss of content or two-dimensional scrolling (except where inherently necessary).
- Touch targets and spacing are practical; no information relies only on colour, hover, or animation.
- Reduced-motion preference is respected.
- Screen-reader spot checks on navigation, notices, cards, and any later form interactions.
- Manual review plus automated axe/Lighthouse or equivalent; record tool/version, route, viewport, issues, and disposition.
- Check actual contrast values; the existing muted and accent colours are candidates for testing, not assumed compliant.

## 7. Content and asset approval register

Open owner/institutional decisions that affect publication:
- Official domain and canonical URL.
- Official club support/privacy email and response expectations.
- Team roster, titles, photos, and permission to publish.
- College and club logo source files, use permissions, and any institutional brand rules.
- Approved event status/details, venue/timing/registration links and prizes.
- Project facts and public repository/demo links.
- Gallery/photo/recording permissions and consent.
- Final privacy notice, retention periods, and applicable institutional/legal review.
- Approved hosting/provider/data region/budget and named operational administrators (needed later, not for design documentation).

Use a content inventory before launch with fields: route, content item, source of truth, owner, approval status, last checked date, expiry/review date, publication permission, and alt text/caption where applicable. Do not treat a draft or prior chat as formal institutional approval.

## 8. Frontend implementation boundary (future Phase 4)

Only after this design has been reviewed:
1. Inspect the branch/HEAD and latest CI again.
2. Implement shared shell/navigation and tokens as the smallest coherent change.
3. Migrate route pages incrementally, preserving current content and warning states.
4. Fix internal navigation consistency and broken/dead links.
5. Add route tests and accessibility/responsive checks; do not add backend workflows.
6. Review full diff, update docs/status, run actual repository scripts and record evidence.
7. Obtain review/approval of major visual/content choices before broad rollout.

**Explicit exclusions for Phase 4:** database, authentication, student-data collection, admin console, registration persistence, membership/volunteer submissions, notification integrations, and production deployment.

## 9. Phase 3 exit checklist

| Criterion | Draft status | Evidence needed to pass |
|---|---|---|
| Every existing route has purpose, hierarchy, actions and edge states | Drafted | Owner/design review |
| Shared design tokens/components and responsive rules documented | Drafted | Owner/design review and contrast validation plan |
| Accessibility target and test approach documented | Drafted | Confirm test plan; actual checks occur during implementation |
| Public content and asset approval dependencies recorded | Drafted | Content owners and permissions confirmed or visibly deferred |
| Current event copy reviewed for stale/past dates | Blocked pending owner confirmation | Confirm CloudQuest 2026 event status before public updates |
| Design reviewed before major frontend implementation | Pending | Owner approval recorded in PR/repository |
| No application implementation in this phase | Pass by scope | PR diff contains documentation only |

Phase 3 must not be marked complete until the owner has reviewed the design direction and material content/asset decisions are either approved or explicitly deferred with dependent work blocked.

## 10. Research references

- W3C, **Web Content Accessibility Guidelines (WCAG) 2.2**, W3C Recommendation (12 December 2024): https://www.w3.org/TR/WCAG22/ — accessibility criteria are testable and technology-independent; use the current published Recommendation as the design baseline. Accessed 2026-12-26.
- W3C Web Accessibility Initiative, **WCAG Overview**: https://www.w3.org/WAI/standards-guidelines/wcag/ — explains versions and recommends using the most current WCAG version. Accessed 2026-12-26.
- Next.js, **App Router documentation**: https://nextjs.org/docs/app — supports retaining the repository's established file-system App Router rather than replacing the framework during design. Accessed 2026-12-26.
- Next.js Learn, **Improving Accessibility**: https://nextjs.org/learn/dashboard-app/improving-accessibility — describes validation and accessibility practices; used as implementation guidance, not as proof that this app is accessible. Accessed 2026-12-26.

No competitor feature was copied or treated as validated demand. This phase focuses on the repository's stated audience and journeys; user analytics and usability testing are not currently available and should not be fabricated.
