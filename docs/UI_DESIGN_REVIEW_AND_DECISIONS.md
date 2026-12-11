# UI Design Review and Product Decision Register

**Status:** Confirmed product and governance decisions through D424; D70 and D85 remain explicitly deferred. E15-S08 (D425–D432) closes the documentation consistency review. No application implementation is authorized by this register.  
**Purpose:** Bring the UI/UX specification and both wireframe documents into one review checkpoint before high-fidelity design and implementation planning.  
**Scope:** Product and interaction decisions only. This document does not authorize application implementation.

## 1. Design documents in scope

| Document | Coverage | Review role |
|---|---|---|
| UI/UX Design Specification | Shared shell, role navigation, journeys, component standards, responsive behavior, accessibility, localization | Product-wide design rules |
| Core Screen Wireframes | Owner/Admin and tenant shell, dashboards, property/unit, tenants, invitations, leases and rent | Core rental lifecycle |
| Operational Screen Wireframes | Maintenance, inspections, inventory, tasks, calendar, expenses, utilities, vendors, enquiries, listings and discovery | Day-to-day operations |
| Role and Permission Matrix | Role actions, property scope, tenant visibility, sensitive data and approvals | Authorization boundary for every screen |
| MVP Roadmap and Implementation Backlog | Feature priority, dependencies and acceptance criteria | MVP scope boundary |

The documents are complementary. If a screen-level proposal conflicts with the role/permission matrix or agreed product scope, the more restrictive privacy/authorization rule and approved product scope take precedence until the conflict is resolved.

## 2. Consolidated experience model

### 2.1 Shared experience

- One application with a shared design language and role-aware navigation.
- Active organization, organization type and current role remain discoverable.
- Organization switching clears stale organization-scoped state and revalidates permissions.
- Web favors dense operational workspaces; mobile favors focused workflows and field capture.
- The tenant portal is a distinct experience, not a restricted copy of the management dashboard.
- Every list/detail/form has consistent loading, empty, validation, error, forbidden, success and conflict states.
- Permission hiding in the UI is never treated as a substitute for server-side authorization.

### 2.2 Role destinations

| Role | Primary landing experience | Main navigation focus |
|---|---|---|
| Platform Super Admin | Platform overview | Organizations, support, moderation, platform health |
| Organization Owner | Portfolio dashboard | Properties, people, leasing, operations, insights, administration |
| Organization Admin | Organization dashboard | Day-to-day organization management within delegated authority |
| Property Manager | Assigned portfolio dashboard | Assigned properties, tenants, leases, maintenance, inspections, tasks |
| Staff | My Work | Assigned tasks, maintenance and inspections, capture/sync |
| Tenant | Tenant home | My tenancy, rent/deposit information, requests, messages, account |

### 2.3 Shared visual and interaction direction

- Calm, professional and operationally focused; avoid decorative dashboard clutter.
- Use cards for meaningful summaries, tables for dense desktop operations and readable cards/lists on mobile.
- Use semantic color plus text/icon/shape; never encode status by color alone.
- Use one clear primary action per screen where possible; group secondary actions.
- Avoid nested scroll regions and overlapping panels.
- Use review-before-save for financial actions and clear confirmation for destructive actions.
- Keep exact brand colors, logo, typography selection and light/dark theme open until explicitly approved.

## 3. Cross-document consistency review

The following baseline should be applied consistently across all screens:

| Concern | Consistent rule |
|---|---|
| Organization scope | Every organization record is scoped to the active organization; switch clears stale results and reloads permissions |
| Property scope | Property Managers see assigned properties; Staff see assigned work and explicitly delegated capabilities |
| Tenant privacy | Tenant sees own profile and tenancy plus explicitly shared lease information; no other tenant's private documents/contact data |
| Joint tenancy | Shared vs split rent is explicit; private identity documents and private conversations remain private |
| Financial records | Amount, currency, date, payer, allocation and remaining balance are explicit; recorded payment is not payment collection |
| Internal vs public content | Internal notes, vendor costs and support notes never leak into tenant/public threads |
| Inspections | Prior reports remain immutable; comparisons and findings link to follow-up work without silently triggering financial actions |
| Offline mobile | Only agreed recent authorized property/unit data and inspection/maintenance drafts; revalidate permission at sync |
| Public listings | Only published and permitted fields are exposed; locality/approximate address is the default, with more precise disclosure only by explicit organization choice; no tenant/owner personal data |
| Maps | MVP is structured address/locality search; interactive maps and distance filters remain post-MVP |
| Agreements | Draft preview/download in MVP; formal digital approval/signing remains post-MVP |
| Localization | English and Telugu MVP; locale-aware values and organization timezone |
| Accessibility | WCAG 2.2 AA target, keyboard/screen-reader support, contrast, focus and text resizing |

### Consistency items to verify during visual design

1. Shared page header, breadcrumb, primary action and filter placement are consistent.
2. Tables, responsive cards, pagination and bulk-action confirmation use the same patterns.
3. Status labels and lifecycle transitions use the same names in lists, details, notifications and reports.
4. Tenant-visible comments are visually and technically separated from internal notes.
5. Currency, date, timezone and decimal precision are consistent across dashboards, forms, ledgers and exports.
6. File upload, camera capture, retry and offline sync patterns are consistent.
7. Permission-denied and restricted-field behavior does not reveal sensitive values.
8. Every dashboard metric links to the filtered records that explain it.

## 4. Product decision register

The options below are proposed for review. The recommended default is a conservative starting point, not a final decision. No unresolved decision should be treated as approved merely because it appears in a wireframe.

### A. Tenant, lease and financial visibility

| ID | Decision required | Recommended default | Why it matters |
|---|---|---|---|
| D01 | <escape>CONFIRMED</escape> — Shared-rent tenants: full lease balance | Every tenant party to the shared-rent lease sees the full shared lease balance, clearly labelled as shared, including total due, total paid and outstanding balance. Shared lease payment history/allocations are visible; payer-specific disclosure remains governed by D03. Private profile, contact and identity-document data remain private. | Tenant home, lease and rent screens |
| D02 | <escape>CONFIRMED</escape> — Split-rent tenants: aggregate lease progress | Each tenant sees their own assigned rent responsibility, payments and outstanding balance, plus aggregate lease-level total paid and outstanding. Other tenants' individual transactions and personal payment details are not shown. | Tenant home, lease and rent screens |
| D03 | <escape>CONFIRMED</escape> — Show payer identity on visible joint-lease transactions | For shared-rent transactions visible to all lease parties, show the payer's name. Keep private payment references and unrelated personal details hidden. For split rent, payer identity is visible only on the signed-in tenant's own transactions; other tenants' individual transactions remain hidden under D02. | Tenant rent history and lease ledger |
| D04 | <escape>CONFIRMED</escape> — Tenant-visible lease documents | Each tenant sees the lease/draft, their relevant receipts and statements, and documents explicitly shared with all lease parties. Identity and verification documents remain private to the submitting tenant and authorized reviewers. | Tenant documents and joint leases |
| D05 | <escape>CONFIRMED</escape> — Organization-configurable Property Manager financial visibility | Each organization configures whether Property Managers see full rent/deposit amounts or only operationally necessary financial details. Sensitive financial visibility requires explicit permission and remains limited to assigned properties. | Manager dashboards and financial screens |

### Confirmed decision — D01: Full shared lease balance

For a lease configured as shared rent, each tenant who is a party to that lease sees the same lease-level financial position: total rent due, total paid, remaining shared balance and the shared payment/allocation history needed to understand that balance. The tenant UI must label these values as **Shared lease** amounts and must not present them as the individual tenant's personal contribution or responsibility. D03 separately determines payer attribution on transactions visible to the lease parties. This does not grant access to another tenant's private profile, contact details, identity/verification documents or private conversations.

### Confirmed decision — D02: Aggregate split-rent visibility

For a lease configured as split rent, each tenant sees their own assigned rent responsibility, personal payment transactions and personal outstanding balance. They also see aggregate lease-level progress (total due, total paid and total outstanding) so they can understand the overall lease position. They do not see other tenants' individual rent allocations, payment transactions, payer details or personal payment references. The signed-in tenant's own visible transactions identify the payer.

### Confirmed decision — D04: Own lease documents and relevant receipts

Each tenant may view the lease or draft associated with their tenancy, receipts and statements relevant to that tenant, and documents explicitly shared with all lease parties. Identity and verification documents remain private to the submitting tenant and authorized reviewers; joint tenancy alone does not grant access to another tenant's private documents. Document visibility must be clear in the tenant portal and enforced by document-category and sharing permissions.

### Confirmed decision — D05: Organization-configurable financial visibility

Each organization controls whether Property Managers can view full rent and deposit amounts or only the financial details needed for assigned-property operational follow-up. Access to sensitive financial values must be granted explicitly, scoped to assigned properties and enforced consistently in dashboards, lists, details, reports, exports and APIs. The UI must not reveal masked values through summaries, search, notifications or exports.

### B. Organization roles and operational permissions

| ID | Decision required | Recommended default | Why it matters |
|---|---|---|---|
| D06 | <escape>CONFIRMED</escape> — Limited Organization Admin role management | Admin can invite, assign, change and deactivate Staff and Property Manager memberships. Any action involving another Admin requires Owner approval. Admins cannot manage Owners or transfer ownership. | Members, invitations and settings |
| D07 | <escape>CONFIRMED</escape> — Task-only Staff access | Staff can access only tasks explicitly assigned to them by default. Access to property, maintenance, inspection, vendor, utility or other operational features requires a separate explicit capability grant; property assignment alone grants no broader access. | Staff navigation and action controls |
| D08 | <escape>CONFIRMED</escape> — No expense/vendor access by default | Staff cannot browse vendor records or view expense/financial information by default. Expense evidence submission is allowed only through an explicit, scoped capability grant. | Operations and expense screens |
| D09 | <escape>CONFIRMED</escape> — Shared inspection findings only | Joint tenants can view the final inspection report and findings relevant to their shared unit/lease. Private conversations, unrelated personal information and individually restricted findings remain hidden. | Inspection and document views |

### Confirmed decision — D06: Limited Organization Admin role management

Organization Admins may invite, assign, change and deactivate Staff and Property Manager memberships. Any action to invite, assign, change or deactivate another Organization Admin requires approval from the Organization Owner. Admins cannot create, assign, change or deactivate Owner memberships, and cannot transfer organization ownership. The membership workflow must identify when Owner approval is required, record the requester and approver, and audit the resulting role or membership change. An Admin must not approve their own request to change another Admin's membership.

### Confirmed decision — D07: Task-only Staff access

By default, Staff can view and work only on tasks explicitly assigned to them. They may see the minimum property, unit, contact and task details necessary to complete each assigned task, but this does not create general browse access to the property or its records. Access to maintenance requests, inspections, inventory, vendors, utilities, expenses, tenant records, documents or other operational areas requires a separate explicit capability grant, scoped to the relevant properties and actions. A property assignment alone grants no additional permissions. Apply these restrictions server-side across navigation, search, APIs, notifications, exports and offline/mobile data; revalidate permissions whenever assigned work is accessed or synchronized.

### Confirmed decision — D08: No expense/vendor access by default

Staff have no default access to vendor records, vendor directories, expense screens, expense amounts or other financial information. Staff may submit expense evidence only when an Owner or Admin explicitly grants that capability, scoped to the relevant property and task. Any vendor information needed for a particular assignment must likewise be explicitly authorized and limited to the minimum information necessary; an assigned task alone does not grant vendor-directory access. Enforce these restrictions server-side across navigation, search, APIs, notifications, exports and offline/mobile data.

### Confirmed decision — D09: Shared inspection findings only

All tenants linked to the same lease may view the final inspection report and findings relevant to their shared unit/lease. Do not expose private conversations, unrelated personal information, or findings explicitly restricted to another individual. Inspection evidence and report access must be authorized by lease-party relationship, unit/lease relevance and explicit sharing rules; being a joint tenant does not grant unrestricted access to another person's private records. Apply the same rules in web/mobile screens, document downloads, notifications, exports and offline data.

### C. Workflow and approval behavior

| ID | Decision required | Recommended default | Why it matters |
|---|---|---|---|
| D10 | <escape>CONFIRMED</escape> — Configurable approval rules for expenses, rent corrections and deposit refunds | Each organization configures approval requirements by operation, amount threshold and approver. Owner/Admin bypass is permitted only where the organization's policy explicitly allows it, and every approval, rejection and permitted bypass is audited. Require reasons/evidence for corrections and deductions. | Workflow settings, financial forms and approval inbox |
| D11 | <escape>CONFIRMED</escape> — No default approval thresholds | Do not prepopulate monetary thresholds. Each organization must explicitly configure its own thresholds before threshold-based approval rules are used. | Approval setup and workflow |
| D12 | <escape>CONFIRMED</escape> — Tenant inspection acknowledgement | Tenants may acknowledge that they viewed a report; record the actor and timestamp. Acknowledgement is not agreement with findings, approval or signing. | Inspection report and tenant portal |
| D13 | <escape>CONFIRMED</escape> — Responsive calendar defaults | Month on desktop; agenda/week on mobile. Users can switch to any supported calendar view on either device. | Calendar entry experience |
| D14 | <escape>CONFIRMED</escape> — Tenant maintenance visibility | Tenants see only maintenance requests they submitted and tenant-visible updates. Internal notes, staff discussions, assignments and costs remain private. Joint tenancy does not automatically expose another tenant's requests. | Maintenance list, detail and messages |

### Confirmed decision — D10: Configurable financial approval rules

Each organization configures whether and how expenses, rent corrections and deposit refunds require approval. Rules can vary by operation, amount threshold and designated approver. The workflow must show the applicable rule and required approver before submission, track Pending/Approved/Rejected/Cancelled states, retain requester/approver identity, comments and timestamps, and write an immutable audit record. Owner/Admin bypass is available only when explicitly permitted by that organization's policy; a bypass must record who used it, why, and which rule allowed it. Require a reason for rent corrections and supporting reason/evidence for deposit deductions or refunds as applicable. Do not invent universal monetary thresholds; D11 confirms that no thresholds are prepopulated and each organization must explicitly configure its own.

### Confirmed decision — D11: No default approval thresholds

The system must not prepopulate monetary approval thresholds or apply universal preset limits. Each organization must explicitly configure its own thresholds before threshold-based approval rules are used. The approval setup should make unconfigured thresholds visible and must not imply that a monetary threshold has been established when none exists.

### Confirmed decision — D12: Tenant inspection acknowledgement\n\nTenants may acknowledge that they have viewed an inspection report. Record the tenant account and acknowledgement timestamp, and display the acknowledgement as a viewing receipt only. It must not imply agreement with the inspection findings, approval, acceptance of liability, or a digital signature. Acknowledgement does not alter the report or its findings. Formal agreement approval/signing remains post-MVP.\n\n### Confirmed decision — D13: Responsive calendar defaults\n\nThe calendar opens in Month view on desktop and Agenda/Week view on mobile. Users may switch among supported calendar views on either device; the default is a responsive starting point, not a device-enforced restriction.\n\n### Confirmed decision — D14: Tenant maintenance visibility\n\nTenants may view and track only maintenance requests they personally submitted, together with status changes and updates explicitly marked as tenant-visible. Internal notes, staff/vendor discussions, assignment details and maintenance costs remain restricted to authorized organization members. A joint tenant does not automatically gain access to another tenant's submitted requests; any explicit sharing must be separately authorized and scoped. Enforce this boundary in lists, search, detail screens, attachments, notifications, exports and offline/mobile data.\n\n### Confirmed decision — D17: Organization-configurable listing publication approval

Each organization can configure its listing publication policy:

- **Direct publishing:** authorized members with listing-publish permission may publish a listing without a separate organization approval.
- **Approval-based publishing:** a listing submitted by an authorized member enters Pending Approval and becomes public only after the designated organization approver approves it. The organization configures the eligible approver role(s) or user(s); approval actions and decisions are recorded in listing history.
- The policy is organization-specific. The listing editor must clearly show the active policy and the resulting next step before submission.
- Platform moderation is a separate platform-level process. The Platform Super Admin may review reported public listings and unpublish or require correction for policy/safety reasons regardless of the organization's publication policy. Platform moderation is not a substitute for organization approval and does not grant routine access to private organization or tenant data.
- Direct publication does not bypass public-field disclosure rules, listing validation, audit history or platform moderation.

### D. Enquiries, listings and public discovery

| ID | Decision required | Recommended default | Why it matters |
|---|---|---|---|
| D15 | <escape>CONFIRMED</escape> — Prospective tenant enquiry contact visibility | Only members explicitly assigned to or otherwise authorized for the enquiry may view prospect contact details; tenant users cannot access enquiry records or contact details. | Enquiry list, profile, search and follow-up |
| D16 | <escape>CONFIRMED</escape> — Public listing address visibility | Show locality and an approximate address by default. The organization may explicitly choose to disclose a more precise address. | Listing editor, preview, public listing, search and public API |
| D17 | <escape>CONFIRMED</escape> — Organization-configurable listing publication approval | Each organization chooses direct publishing or approval-based publishing, with designated approver rules; platform moderation remains separate. | Listing lifecycle, organization settings and moderation |
| D18 | <escape>CONFIRMED</escape> — Public enquiry and visit-request forms only | Visitors contact the responsible organization through enquiry/visit-request forms; do not display personal owner/tenant contact details by default. | Public listing detail and enquiry intake |
| D19 | <escape>CONFIRMED</escape> — Account-based saved listings | Registered prospective renters can save listings to a private favorites list; guest browsing remains available, but saving requires sign-in. | Public discovery and account experience |
| D20 | <escape>CONFIRMED</escape> — Saved-listing availability notifications | Notify a user when a saved listing becomes unavailable/expires or becomes publicly available again, using their notification preferences. | Saved listings and notifications |
| D21 | <escape>CONFIRMED</escape> — Share individual public listings only | Share a currently public listing link through WhatsApp, email or the device's native share menu; do not share a user's Favorites collection. | Listing details and Saved Listings/Favorites |
| D22 | <escape>CONFIRMED</escape> — Request-and-confirm property visits | Visitors submit preferred visit dates/times; the organization confirms, proposes an alternative or declines. A visit is scheduled only after confirmation. | Public listing visit request and organization enquiry workflow |
| D23 | <escape>CONFIRMED</escape> — Organization-approved visit changes | Visitors request cancellation or rescheduling; the organization must confirm the change. The original confirmed visit remains in effect until the change is confirmed. | Confirmed visit details and organization enquiry workflow |
| D24 | <escape>CONFIRMED</escape> — Organization-configurable visit permissions | Each organization configures which roles or members can confirm, reschedule and decline visits, and whether an additional approval step is required. | Organization visit settings and enquiry workflow |
| D25 | <escape>CONFIRMED</escape> — Visitor reference and secure request access | Give every enquiry/visit request a unique reference code and secure link; require contact verification to view status or request changes. | Public submission confirmation and visitor request-status page |
| D26 | <escape>CONFIRMED</escape> — Visitor enquiry withdrawal | Visitors can withdraw their enquiry through the secure request link after contact verification; mark it Withdrawn, stop routine follow-ups and retain required audit/retention records. | Visitor request-status page and organization enquiry workflow |

### Confirmed decision — D20: Saved-listing availability notifications

Notify a signed-in user when a listing in their Favorites changes public availability: when it becomes unavailable (including unpublishing or expiry) and when it becomes publicly available again. Use the application's existing notification infrastructure and the user's enabled channels/preferences (in-app, email and mobile push where enabled); do not introduce a new provider or bypass notification preferences. Notifications must identify the listing safely and link to its current public detail or the user's Saved Listings page. If it is unavailable, show an unavailable state without exposing private listing content. Do not send duplicate alerts for repeated processing of the same status transition, and do not notify users who have removed the listing from Favorites before the event is processed. These are informational notifications, not reservations or guarantees of availability. D20 does not add alerts for price changes or unrelated listing edits.

### Confirmed decision — D19: Account-based saved listings

Public rental discovery remains browseable without signing in. A visitor must sign in to an existing user account or create a prospective-renter account to save a listing to Favorites. Guest visitors can continue to browse and submit the enquiry/visit-request forms under D18 without creating an account. A prospective-renter account is a general user identity and does not create a tenancy, tenant profile or access to any organization's private portal; tenant access continues to require the established invitation/linking process.

Favorites are private to the signed-in user, synchronized across that user's authenticated sessions/devices, and never visible to listing organizations or other users. Users can add/remove favorites and view them in a dedicated Saved Listings/Favorites area. If a listing is unpublished, expired or otherwise no longer publicly available, show an unavailable state in the user's saved list where appropriate and do not expose private listing data. Enforce ownership server-side; do not rely on client-side filtering. Saving a listing does not reserve a unit, submit an enquiry, or guarantee availability.

### Confirmed decision — D18: Public enquiry and visit-request forms only

Public visitors contact the responsible organization through enquiry and/or visit-request forms on the public listing experience. Do not display personal owner or tenant phone numbers, email addresses or other direct contact details by default. Submissions are routed to the organization responsible for the listing and become enquiry records for authorized follow-up. Show a clear submission confirmation and explain the expected next step without promising a response time unless the organization has configured one. Prospect contact details remain visible only to members assigned to or otherwise authorized for that enquiry under D15. The public form must not reveal private organization, owner or tenant data in page markup, search metadata, client payloads or responses. Organizations may respond using their authorized internal workflow; public direct-contact disclosure is not part of this confirmed MVP behavior.

### Confirmed decision — D15: Assigned/authorized enquiry contact visibility\n\nOnly organization members explicitly assigned to an enquiry or otherwise granted the relevant enquiry access may view the prospect's phone number, email address and other direct contact details. Authorization is limited to the relevant enquiry and permitted actions; being a member of the organization, having a tenant account, or being a joint tenant does not itself grant access. Tenant users cannot access the enquiry pipeline or prospective tenant contact details. Enforce this restriction server-side in enquiry lists and details, search, APIs, notifications, exports, attachments and mobile/offline data. Public listing enquiries must route to the responsible organization without exposing private owner, tenant or prospect contact information beyond the explicitly authorized recipients.\n\n### Confirmed decision — D16: Locality/approximate address by default\n\nPublic rental listings display the property's locality and an approximate address by default, rather than the full street address or exact unit location. An authorized organization user may explicitly choose a more precise level of public disclosure for a listing. The selected disclosure level must be visible in the listing editor and preview, and the public listing must expose only the approved location fields. Enforce the same rule in public detail pages, search results, metadata/SEO output, feeds, exports and public APIs; do not leak the full address through hidden fields, image metadata or client-side payloads. Keep the full structured address available to authorized organization workflows.\n\n### E. Brand, layout and platform behavior

| ID | Decision required | Recommended default | Why it matters |
|---|---|---|---|
| D19 | Product logo, final palette and typography? | Approve a brand direction before high-fidelity visual screens; retain neutral placeholders until then. | All screens |
| D20 | Light/dark theme in MVP? | Light theme first; design tokens should not block adding dark theme later. | Design system and implementation scope |
| D21 | Desktop navigation structure? | Group related areas in a collapsible sidebar; keep high-frequency destinations visible. | Owner/Admin shell |
| D22 | Tablet navigation? | Compact sidebar/rail for tablet landscape; mobile-style navigation for narrow portrait where it improves usability. | Responsive shell |
| D23 | Exact dashboard metrics/order by role? | Keep the agreed role-specific metric categories; finalize ordering after review with representative tasks and data availability. | All dashboards |
| D24 | Tenant invitation entry points? | Support both Tenant directory and Unit/lease context; both create the same invitation workflow. | Tenant onboarding |
| D25 | Lease wizard steps and document timing? | Keep the five-step guided flow for now; allow saving a draft before optional document upload/completion. | Lease creation |
| D26 | Mobile vs web feature priority? | Mobile prioritizes daily operational tasks and capture; bulk imports, dense reporting and complex administration remain web-first. | Product parity and navigation |

## 5. Review and approval checklist

The design package can be marked product-reviewed when:

- [ ] Role journeys and navigation are accepted for all six roles.
- [x] Shared organization switching and scope behavior are accepted (organization context and permission revalidation are specified in the shared experience and authorization rules).
- [x] Property/building/unit hierarchy and entry points are accepted in the approved product scope and core workflows.
- [x] D01: Shared-rent tenants see the full shared lease balance; other joint-tenant private data remains restricted.
- [x] D02: Split-rent tenants see their own transactions plus aggregate lease progress, not other tenants' individual transactions.
- [x] Tenant invitation and joint-tenancy visibility rules are accepted (D01–D04, D117, D130–D134).
- [x] D03: Payer identity is shown on shared-rent transactions visible to all lease parties; split-rent payer identity is limited to the tenant's own visible transactions.
- [x] D04: Tenants see their lease/draft, relevant receipts/statements and explicitly shared lease-party documents; identity and verification documents remain private.
- [x] D05: Property Manager rent/deposit amount visibility is organization-configurable, with explicit sensitive permissions and assigned-property scope.
- [x] D06: Admins manage Staff and Property Manager memberships; changes involving another Admin require Owner approval; Owners and ownership transfer remain Owner-only.
- [x] D07: Staff have task-only access by default; additional operational capabilities require explicit grants, and property assignment alone grants no broader access.
- [x] D08: Staff have no vendor or expense/financial access by default; expense evidence submission and any assignment-specific vendor details require explicit, scoped authorization.
- [x] D09: Joint tenants can view final inspection reports and findings relevant to their shared unit/lease only; private conversations, unrelated personal details and individually restricted findings remain hidden.
- [x] Lease creation flow, party access, draft lifecycle, template versioning, rent schedule history and tenant visibility are documented through D137. Major date/proration, rent calculation, late-fee and deposit allocation rules remain explicitly open for product-owner confirmation.
- [x] Maintenance public/internal conversation boundary is accepted (tenant-visible request updates are separated from internal operational details under D14 and the maintenance workflow rules).
- [x] D12: Tenants may acknowledge viewing an inspection report; the acknowledgement is not agreement, approval or signing.\n- [x] D13: Calendar defaults to Month on desktop and Agenda/Week on mobile; users can switch views on either device.\n- [x] D14: Tenants see only their submitted maintenance requests and tenant-visible updates; internal operational details remain private.
- [x] Expense approval and staff financial access rules are accepted through scoped permissions and organization approval policy (D05–D11); no broader staff financial access is implied.
- [x] D15: Only assigned/authorized organization members may view prospective tenant contact details; tenant users cannot access enquiry records or contact details.\n- [x] D16: Public listings show locality/approximate address by default; more precise address disclosure requires an explicit organization choice.\n- [x] Public listing contact routing is accepted: visitors use controlled enquiry forms and do not receive direct owner/tenant contact details (D18).
- [x] Dashboard priorities and responsive navigation are accepted (D41–D64 and responsive UI specifications).
- [x] Visual direction and theme scope are accepted at MVP level (modern professional SaaS, light theme with dark-ready tokens); final brand assets and high-fidelity polish remain design deliverables, not unresolved product-policy decisions (D41–D42).
- [x] English/Telugu, accessibility and limited offline behavior are accepted (D106, D114, D234, D283–D295, D334–D350, D416).
- [x] Remaining non-MVP capabilities and production-specific choices are explicitly classified as deferred or production-readiness dependencies in the backlog and E15-S01–E15-S08 records.

## 6. High-fidelity design deliverables after review

Once product decisions and information architecture are accepted, the next design deliverable should include:

1. A finalized design token sheet (brand colors, typography, spacing, radii, semantic status colors and theme policy).
2. High-fidelity responsive screens for the primary Owner/Admin web journeys.
3. High-fidelity mobile screens for Owner/Manager, Staff field work and Tenant portal.
4. Component states: default, hover, focus, selected, disabled, loading, validation, error, empty, forbidden and offline/sync.
5. Click-through prototype for the highest-risk journeys:
   - Organization switch and first-run setup.
   - Property/unit creation.
   - Tenant invitation and acceptance.
   - Lease creation and shared/split rent setup.
   - Payment record with allocation review.
   - Tenant maintenance request and manager triage.
   - Inspection capture and report review.
6. Accessibility and English/Telugu layout review, including long labels and text expansion.

A Figma or equivalent editable design source may be used if the product owner chooses a design tool. The markdown wireframes in this repository are not a substitute for a high-fidelity visual prototype.

## 7. Implementation readiness gate

UI implementation should not start solely because wireframe documents exist. Before UI coding begins:

- Product owner confirms the MVP screen scope and decisions that affect permissions, tenant privacy and financial behavior.
- High-fidelity design review is complete for the first release slice.
- UI component/token choices are recorded.
- Screen acceptance criteria map to the implementation backlog.
- API/data dependencies and loading/error/permission states are understood.
- Web/mobile differences and iOS compatibility are reviewed.
- Accessibility and localization requirements are included in acceptance criteria.
- User explicitly authorizes application implementation.

### Confirmed decision — D21: Share individual public listings only

Users may share an individual listing that is currently publicly available from its public listing detail page or from Saved Listings/Favorites. Provide the platform's native share menu and convenient WhatsApp/email sharing where supported. Do not provide a share action for an entire Favorites collection or expose the user's saved-list membership. A shared link must resolve only to the listing's current public presentation and expose only fields approved for public disclosure under D16; it must not expose private Favorites, account data, owner/tenant contact details or hidden address fields. Sharing is unavailable for unpublished, expired or otherwise non-public listings; do not generate a public share link that bypasses listing visibility or moderation.

### Confirmed decision — D22: Request-and-confirm property visit scheduling

Public visitors may submit a visit request from a public listing without creating an account. The request captures the visitor's preferred date(s) and time window(s), contact details and any optional note, with clear validation and privacy notice. It is routed to the organization responsible for the listing and handled by members authorized for that enquiry under D15. An authorized member may confirm the requested time, propose an alternative date/time, or decline the request with an optional reason. The visitor is notified of the decision through the existing notification system. A visit is considered scheduled only after the organization confirms a specific date/time; a submitted request or proposed alternative is not a booking. MVP does not include instant slot booking, a public real-time availability calendar or automatic conflict-free slot allocation. Apply the organization's timezone when displaying and recording visit times.

### Confirmed decision — D23: Organization-approved visit cancellation and rescheduling

For a confirmed visit, visitors may submit a cancellation request or propose alternative date(s)/time window(s). Requests are routed to the organization responsible for the listing and handled only by members authorized for that enquiry under D15. An authorized member reviews each request and confirms or declines it; an optional reason may be provided when declining. For rescheduling, the new date/time becomes effective only when the organization confirms a specific time. Until a cancellation or reschedule is confirmed, the original confirmed visit remains in effect. Preserve the original visit details and the complete request/response history, including requester, responding actor and timestamps. Notify the visitor of the decision through existing notification infrastructure and preferences. Apply the organization's timezone. This is a request-and-confirm workflow, not direct self-service cancellation or booking changes.

### Confirmed decision — D24: Organization-configurable visit confirmation permissions

Each organization configures which roles and/or specifically designated members may confirm a requested visit, confirm a reschedule or cancellation, and decline requests. The organization may require an additional approval step before a visit or requested change becomes final; the approval rule identifies the eligible approver role(s)/user(s). These visit-specific permissions are separate from permission to view or work an enquiry under D15. Enforce the configured policy server-side for web, mobile, APIs, notifications and any exports. The workflow must clearly show pending confirmation/approval versus a confirmed visit, prevent an unauthorized member from finalizing a change, and record requester, acting member, approver (when applicable), decision and timestamps in the visit history. Do not assume a universal role is authorized; each organization must configure its policy.

### Confirmed decision — D25: Visitor reference code and secure request access

Every public enquiry/visit request receives a unique, non-sequential reference code and a secure access link delivered to the visitor's submitted contact channel(s). The link must use a high-entropy, unguessable token; apply expiry and revocation controls and avoid exposing the token in logs or analytics. Before revealing request details or accepting a cancellation/reschedule request, verify control of the submitted email address or mobile number using an appropriate one-time verification challenge. The reference code alone is not an authentication credential and must not grant access. Visitors can view their own request status and submit permitted follow-up/change requests through this flow; organization confirmation and D24 permissions still govern whether any visit change takes effect. Expose only visitor-safe status, dates/times and responses. Never expose internal notes, staff/vendor discussions, other enquiries or private organization data. Rate-limit verification attempts and access requests, audit sensitive actions, and allow secure link revocation/reissue. Preserve guest access; no account is required.

### Confirmed decision — D26: Visitor enquiry withdrawal

A visitor may withdraw their public enquiry through the D25 secure request link after verifying control of the contact address/mobile number submitted with the enquiry. Record the enquiry as Withdrawn, record the withdrawal actor and timestamp, notify the responsible organization and stop routine follow-ups and reminders for that enquiry. Preserve the enquiry and withdrawal event in the organization's audit/history; withdrawal is not an automatic request to erase personal data or legally required records. Apply the existing retention and privacy rules, including any separately applicable deletion-request process. If the enquiry has an already confirmed property visit, withdrawing the enquiry does not silently cancel that appointment: the visitor must separately submit a cancellation request under D23, which is handled under D24 permissions. Do not permit withdrawn enquiries to be treated as active or converted without an explicitly authorized reopening process and audit trail.


### Confirmed decision — D27: Separate visitor personal-data deletion request

A visitor may submit a separate personal-data deletion request through the D25 secure request link after verifying control of the email address or mobile number submitted with the enquiry. This request is distinct from withdrawing an enquiry under D26 and must not be treated as an automatic deletion command. The responsible organization reviews the request, verifies its scope and identity, and determines which personal data may be deleted or anonymized and which records must be retained for applicable legal, audit or operational obligations. Track the request through Pending Review, Approved, Rejected/Partially Fulfilled and Completed states, with decision/reason, responsible actor and timestamps; notify the visitor of the outcome. Retain only the minimum audit evidence needed and avoid retaining unnecessary personal data. Where data is controlled by more than one organization or by the platform, route the request to the appropriate controller/processor and communicate its scope. Do not assume statutory deadlines; the handling timeline remains configurable pending legal policy.


### Confirmed decision — D28: Deletion request scope is the current enquiry only

A visitor's personal-data deletion request under D27 applies only to personal data associated with the specific enquiry from which the request is submitted. It does not automatically include other enquiries associated with the same email address or mobile number. A visitor who wants other enquiries considered must submit a separate request for each enquiry through its verified secure request flow. The organization reviews and processes each request independently under D27, including applicable retention obligations. Do not search for, disclose, or delete unrelated enquiry records merely because they share a contact identifier.

## 8. Scope and change control

- This is a design review and decision register only.
- It does not modify product scope, database design, API contracts or implementation backlog stories.
- Decisions marked recommended remain proposals until confirmed by the product owner.
- Any approved decision that changes data visibility, authorization or financial behavior must be reflected in the role/permission matrix, UI/UX specification, relevant wireframes and implementation acceptance criteria.
- Digital agreement approval/signing, interactive map discovery, external rental portal integrations, vendor portal and AI support remain deferred as previously agreed.
- No application code or production infrastructure work is authorized by this document.


### Confirmed decision — D29: Deletion-request progress tracking and notifications

Visitors can use the existing verified secure request page to track the status of their personal-data deletion request and receive a notification when its status changes. The page shows the visitor-safe status (Pending Review, Approved, Rejected/Partially Fulfilled or Completed), outcome, safe explanation where applicable, and submitted/updated timestamps. It must not expose internal notes, reviewer-only details or other enquiries. Notifications use the visitor's enabled existing channels/preferences, are deduplicated, avoid sensitive details in previews, and link to the secure page; verification is required again when appropriate.


### Confirmed decision — D30: Separate review for deletion requests after enquiry conversion

If an enquiry has been converted into a tenancy, a deletion request submitted from that enquiry's secure visitor link is reviewed against the original enquiry data only. Eligible enquiry personal data may be deleted or anonymized subject to applicable retention obligations. Tenancy, lease, rent/payment and other legally or operationally required records remain governed by their separate retention rules. The request must not automatically delete or deactivate the tenant account, tenancy or lease. Any tenant-account or tenancy-related privacy request follows its own authenticated process and review.


### Confirmed decision — D31: Request clarification during deletion review

An organization reviewer may request clarification when a visitor's personal-data deletion request needs more information. The request moves to **Pending Information** and the visitor is notified through the existing verified secure request page and enabled notification channels. The visitor must verify control of the submitted contact channel before responding. Their response is added to the same request history with actor and timestamp, after which the organization resumes review. Keep internal review notes private. This does not change the request's scope: it remains limited to the original enquiry. Include Pending Information as a visitor-safe status alongside Pending Review, Approved, Rejected/Partially Fulfilled and Completed.


### Confirmed decision — D32: Reminders for unanswered clarification requests

If a visitor does not respond to a deletion-request clarification by the configured deadline, keep the request in **Pending Information** and send configurable reminders through the visitor's enabled existing notification channels. Do not automatically reject, approve or close the request. An authorized organization reviewer decides the next step. Record reminder attempts and delivery outcomes; deduplicate reminders and avoid sensitive details in notification previews.


### Confirmed decision — D33: Organization-level clarification reminder settings

The Organization Owner and Organization Admin may configure organization-wide response deadlines and reminder schedules for visitor deletion requests in Pending Information. Individual reviewers may review requests and issue clarification questions, but cannot override these organization-wide settings. Setting changes must be recorded in the organization audit history, including actor and timestamp. Apply the same settings consistently to requests handled by the organization.


### Confirmed decision — D34: Configurable clarification reminder intervals and limits

The Organization Owner and Organization Admin can configure reminder intervals and a maximum reminder count for deletion requests awaiting visitor clarification. Configuration must enforce sensible platform-defined bounds so reminders cannot be scheduled excessively or without limit. Send reminders only through the visitor's enabled existing notification channels, respect the configured response deadline and D32 Pending Information behavior, deduplicate each scheduled reminder, and retain reminder attempts and delivery outcomes. Individual reviewers cannot override the organization-wide schedule.


### Confirmed decision — D35: Apply reminder-setting changes to pending requests

When an Organization Owner or Admin changes the organization's clarification reminder intervals or maximum reminder count, the latest settings apply to all existing Pending Information deletion requests as well as future requests. Do not resend reminders that were already sent; preserve prior reminder attempts and delivery outcomes. Recalculate only future eligible reminders under the updated schedule, deduplicate scheduled occurrences, and retain the original request deadline unless the organization explicitly changes the deadline policy. Record the settings change and its effective time in the audit history.


### Confirmed decision — D36: Authority to approve visitor deletion requests

Only the Organization Owner or Organization Admin may make the final approval or rejection decision on a visitor personal-data deletion request. Other members who have been explicitly authorized to review the request may investigate, request clarification, gather evidence and submit a recommendation, but cannot finalize the outcome. Enforce this authority server-side, show the required final approver in the workflow, and record the decision-maker, decision, rationale and timestamp. Existing retention obligations and request scope remain unchanged.


### Confirmed decision — D37: Mandatory explanation for rejected or partially fulfilled deletion requests

When an Organization Owner or Admin rejects a visitor deletion request or approves only partial fulfillment, they must provide a clear visitor-safe explanation before finalizing the decision. For partial fulfillment, identify the categories or scope that could not be fulfilled and explain the applicable reason without exposing internal notes, security-sensitive details or other people's information. Show the explanation to the visitor on the verified request-status page and notify them through enabled existing channels. Keep internal reviewer notes separate and private; record the final decision, explanation, decision-maker and timestamp in the audit history.


### Confirmed decision — D38: One appeal for a rejected or partially fulfilled deletion request

A visitor may submit one appeal for a rejected or partially fulfilled deletion request through the existing verified secure request page. Require the visitor to verify control of the submitted email/mobile and provide an appeal reason. The Organization Owner or Organization Admin reviews the appeal and records the final appeal decision and rationale. Preserve the original decision and explanation alongside the appeal submission, review, final outcome, actors and timestamps; do not overwrite the original history. The appeal remains limited to the original enquiry and does not bypass applicable legal or operational retention requirements. Notify the visitor through enabled existing channels and show the visitor-safe appeal outcome on the verified page. No second appeal is permitted for the same deletion request.


### Confirmed decision — D39: Successful appeal automatically approves the original deletion request

When the Organization Owner or Admin upholds a visitor's one permitted appeal, automatically change the original deletion request to Approved; do not create a separate replacement request or require another approval step. The approval covers the original request's full enquiry-only scope, including any portion previously rejected or left unfulfilled, subject to applicable legal and operational retention obligations. The organization must proceed with deletion or anonymization of eligible data and record any data that must be retained with the applicable reason. Preserve the original decision, appeal decision, resulting approval, execution/outcome details, actors and timestamps as separate linked history events. Notify the visitor through enabled existing channels and show the updated visitor-safe status on the verified page.


### Confirmed decision — D40: Rejected appeal is final

If the Organization Owner or Admin rejects the visitor's one permitted appeal, the original rejection or partial-fulfillment decision remains final. Show the appeal outcome and a visitor-safe explanation on the verified request page and notify the visitor through enabled existing channels. No second appeal or automatic escalation to Platform Super Admin is available. Preserve the original decision and appeal outcome as separate linked history events, including decision-maker, rationale and timestamps. The original enquiry-only scope and applicable legal/operational retention obligations remain unchanged.


### Confirmed decision — D41: Modern professional SaaS brand direction

Adopt a modern, professional SaaS visual direction: clean, trustworthy, contemporary and suitable for both individual landlords and property-management companies. Use a restrained, coherent palette, clear typography, consistent spacing and purposeful visual hierarchy. Keep screens calm and operationally focused rather than decorative; prioritize readability, clear status communication and accessible contrast across web and mobile. Treat this as the approved visual direction, not approval of exact brand assets or token values: the final logo, specific palette/hex values, typography family and light/dark theme policy remain to be selected and reviewed during high-fidelity design.


### Confirmed decision — D42: Light theme for MVP, dark-theme ready

Launch the MVP with the light theme only. Define semantic color and surface tokens so a dark theme can be added later without redesigning screens or rewriting component-specific colors. Dark theme is not an MVP launch requirement. Keep the final light-theme token values aligned with the approved modern professional SaaS brand direction and validate accessible contrast; do not treat future dark-theme readiness as a commitment to deliver dark mode in MVP.


### Confirmed decision — D43: Collapsible grouped desktop navigation

The Owner/Admin desktop experience uses a left sidebar with expandable/collapsible groups for Properties, People, Leasing, Operations, Insights and Administration. Keep frequently used destinations easy to reach and preserve clear labels and accessible names when the sidebar is collapsed. Navigation items and available actions remain role-, organization- and permission-aware; this desktop structure does not grant access beyond the user's authorization. Other roles may receive a tailored navigation subset while retaining consistent navigation patterns.


### Confirmed decision — D44: Responsive tablet navigation

Tablet navigation adapts to available viewport space. In landscape orientation, use a compact sidebar or navigation rail to preserve access to role-relevant destinations without consuming excessive content width. In narrow portrait orientation, use the mobile-style bottom navigation pattern. Preserve consistent destination labels, active-state indication, accessible names and organization/role context. The responsive layout changes presentation only; it does not change permissions or grant access to additional features.


### Confirmed decision — D45: Role-specific dashboard priorities

Dashboards use role-specific priorities rather than presenting an identical metric layout to every user. Owner/Admin dashboards prioritize portfolio and organization oversight; Property Manager dashboards prioritize assigned properties and operational follow-up; Staff dashboards prioritize assigned work; Tenant dashboards prioritize their own tenancy, rent, requests and notifications; Platform Super Admin dashboards prioritize platform organizations, usage, support and system health. Preserve the previously agreed dashboard metric categories. Where appropriate, users may configure or reorder supported widgets, but full unrestricted dashboard customization is not an MVP requirement. Exact widget order, layout and configuration controls are refined during high-fidelity design. All metrics and widgets remain subject to organization, role, assignment and record-level permissions.


### Confirmed decision — D46: Limited dashboard widget customization

Users may reorder, show or hide approved dashboard widgets within their role-specific dashboard. Essential role-specific metrics and required operational/security information remain available and cannot be removed; where a widget is hidden or moved, those essential metrics must remain accessible in an appropriate dashboard location. Only widgets approved for the user's role and permissions may be configured. Full unrestricted customization, including arbitrary widget creation or adding unauthorized data sources, is not an MVP requirement. Persist preferences per user and organization context, without changing underlying access permissions.


### Confirmed decision — D47: Dashboard date-range defaults with user control

Each dashboard uses a sensible default date range appropriate to its metrics and purpose. Users may change the date range using clear, consistent controls. Remember the selected range per user and active organization so preferences do not leak or carry incorrectly when switching organizations. Different dashboards may use different defaults where the data requires it; a single global date range is not imposed across all dashboards. Date-range selection changes the reporting view only and does not change access permissions or underlying records.


### Confirmed decision — D48: Automatic and manual dashboard refresh

While a dashboard is open, periodically refresh key metrics and provide a clear manual refresh action. Refreshes must preserve the user's current dashboard context, including selected date range, filters, widget arrangement and scroll position where practical; avoid disruptive full-page reloads. Show a discreet refreshing or last-updated indicator and communicate refresh failures without clearing usable data. Refresh intervals and metric eligibility should be designed to avoid unnecessary load. Full real-time streaming updates for every dashboard metric are not an MVP requirement. All refreshed data remains subject to the same authorization and tenant-isolation rules as initial loads.


### Confirmed decision — D49: Progressive dashboard loading

Render the dashboard shell and page structure immediately. Load essential role-specific metrics first, then load secondary widgets progressively and independently. Use skeleton placeholders that preserve layout and communicate loading state. A failure in one widget must not block or erase successfully loaded dashboard content; show a clear widget-level error and an appropriate retry action. Preserve dashboard context during loading and retries, and ensure placeholders/errors do not reveal data the user is not authorized to access.


### Confirmed decision — D50: Contextual dashboard empty states

When a dashboard widget has no data, show a contextual empty state that explains why and offers a relevant next action where appropriate (for example, add a property or invite a tenant). Display zero values only when they accurately represent the underlying data; do not use zeros to disguise missing, unavailable or not-yet-configured data. Keep empty states distinct from loading, error and permission-denied states, and never expose restricted information through explanatory text or suggested actions.


### Confirmed decision — D51: Balanced responsive dashboard density

Use comfortable spacing and readable cards as the default dashboard presentation. On large desktop screens, allow denser layouts where they improve operational efficiency without sacrificing hierarchy or readability. Adapt layout density automatically for tablet and mobile constraints. Preserve essential role-specific metrics, controls, accessibility and information hierarchy across breakpoints; responsive density must not hide required information.


### Confirmed decision — D52: Role-based dashboard widget catalogue

Provide a catalogue of optional dashboard widgets filtered by the user's active role, organization, property assignments and explicit permissions. Users may choose among the widgets available to them, in addition to the D46 reorder/show/hide behavior. Essential role-specific widgets remain mandatory. Widget availability and displayed data must be authorized server-side; customization is presentation-only and cannot grant access or expose data beyond the user's permissions.


### Confirmed decision — D53: Automatically save dashboard preferences

Automatically persist dashboard widget selection, visibility, ordering and date-range preferences when the user changes them. Restore preferences when the user returns, scoped independently to the user and organization. Switching organizations must load that organization's preferences and must not carry over another organization's layout or date range. Saving preferences changes presentation only and does not grant data access; validate widget availability and permissions whenever preferences are loaded or applied.


### Confirmed decision — D54: Reset dashboard to role defaults

Provide a user-initiated reset option that restores the dashboard's default widget set, ordering and date-range defaults for the active role and organization. Require explicit confirmation before applying the reset. The reset affects only the current user's dashboard preferences in the active organization; it does not change organization settings, permissions, underlying records or other users' dashboards. Revalidate role and permissions when applying defaults.


### Confirmed decision — D55: Partial dashboard preference synchronization

Synchronize optional widget selection across the user's devices for each organization. Keep widget ordering and dashboard date-range preferences local to each device; changes to those settings on one device must not overwrite another device's settings. Essential role-specific widgets remain mandatory and authorization is revalidated on every device. Reset behavior must respect this split: widget selection resets according to role defaults, while ordering and date-range defaults reset on the device where the reset is performed.


### Confirmed decision — D56: No dashboard layout sharing in MVP

Dashboard customizations remain personal to each user. MVP does not support sharing layouts with selected members or publishing organization-wide/role-wide layouts. This does not change role-based default dashboards or the per-user preference behavior defined in D46 and D53–D55. Organization-wide default layouts may be considered in a later phase.


### Confirmed decision — D57: Independent dashboard widget refresh

Each dashboard widget loads and refreshes independently. A slow, unavailable or failed widget must not block other widgets from rendering or refreshing. Preserve per-widget loading, error and retry states, and keep the dashboard shell and other successful widgets usable. Respect D48's automatic and manual refresh behavior while applying refresh status and retry independently per widget.


### Confirmed decision — D58: Configurable dashboard refresh interval

Use a sensible default automatic refresh interval of 60 seconds for dashboard widgets, with organization-level configuration and a manual refresh option. Apply the configured interval consistently to eligible widgets while preserving D57's independent widget refresh and failure handling. Avoid unnecessary polling when the dashboard is not actively visible; resume refresh safely when it becomes active. The interval is a dashboard data-refresh setting, not a guarantee of real-time data.


### Confirmed decision — D59: Pause dashboard refresh while inactive

- Pause automatic dashboard widget refresh when the browser tab or mobile app is in the background, or when the dashboard is not visible.
- Resume automatic refresh when the dashboard becomes active/visible again, using the configured organization interval (D58).
- Preserve the user's active organization, filters, date range, widget selection and layout when pausing and resuming.
- Keep manual refresh available while the dashboard is active.
- Resume safely with current authorization checks and independent per-widget refresh behavior (D57); do not display cached data the user is no longer authorized to access.
- Do not perform unnecessary background polling while the dashboard is inactive.


### Confirmed decision — D60: Per-widget dashboard data freshness

- Show a discreet **Last updated** timestamp independently on each dashboard widget.
- Display a subtle refreshing indicator while that widget is fetching updated data.
- Update the timestamp only after a successful data refresh; a failed refresh must never make stale data appear current.
- If refresh fails, retain the last successful update time and show the widget-level error/retry state defined in D57.
- Keep freshness indicators visually quiet and accessible, without distracting from the widget's primary information.
- Preserve D59 pause/resume behavior and D58's configured refresh interval; timestamps describe the last successful update, not a real-time guarantee.


### Confirmed decision — D61: Dashboard metric drill-down

Selecting a dashboard metric opens the relevant filtered detail view or report, with filters pre-applied to match the metric's scope, status and reporting period. The destination must retain the user's active organization and authorization boundaries. When the user returns, restore the dashboard context, including its selected date range, filters, widget layout and scroll position where practical. The detail view must clearly communicate the applied filters and allow authorized users to refine them; navigation and filters never grant additional data access.


### Confirmed decision — D62: Global dashboard search

Provide a single global search entry point from the dashboard for relevant records across the active organization, including properties, buildings/units, tenants, leases, maintenance requests and other supported operational records. Search results must be restricted server-side to records the signed-in user is authorized to access, respecting active organization, role, property assignments, tenant relationship and field-level permissions. Do not expose restricted records, sensitive fields, hidden counts or snippets through suggestions, result titles, filters, empty states or search metadata. Clearly identify result types and provide useful grouping/filtering where appropriate. Selecting a result opens its authorized detail view; search is a navigation aid and does not grant access.


### Confirmed decision — D63: Lightweight contextual search filters

Global search provides only concise, contextually relevant filters for the result types returned, such as record category, property, status or date range where applicable and authorized. Filters must remain simple and easy to clear; do not introduce an advanced filter builder or saved searches in MVP. Search query and filter selections are transient interaction state and are not persisted as search history or saved-search records. Keep storage limited to the existing dashboard preferences already approved in D53–D55; do not add a separate search-preferences store or database solely for this feature. All filters and results remain subject to D62 authorization rules.


### Confirmed decision — D64: Compact dashboard notification panel

Show a compact unread-notification panel near the dashboard profile area, with a clear link to the full notifications page. Do not add a dedicated notification dashboard widget or embed a full notification center in the dashboard. Reuse the existing notification records and notification-center experience; the dashboard panel is a lightweight summary/navigation entry point, not a second notification store. Keep the panel visually small, show only notification information the signed-in user is authorized to see, and avoid duplicating notification data or adding dashboard-specific persistence.


### Confirmed decision — D65: Three-item unread notification preview

The compact dashboard notification panel (D64) displays at most the latest three unread notifications and provides a “View all” link to the full notifications page. Do not automatically load older notifications or expand the dashboard panel into a full notification feed. Reuse the existing notification data and authorization rules; retrieve only the small preview needed for the panel and avoid duplicate storage or dashboard-specific notification persistence.


### Confirmed decision — D66: Explicit notification read actions

Opening the dashboard notification panel does not mark notifications as read. Clicking an individual notification marks only that notification as read, while a separate “Mark all as read” action lets the user intentionally mark all currently eligible unread notifications as read. Apply the same clear, explicit behavior in the full notifications page. Enforce user ownership/authorization server-side and update unread counts consistently; do not infer read status from panel visibility or preview loading.


### Confirmed decision — D67: Chronological notification list

Display notifications in a simple chronological list, newest first, with a clear unread indicator. Do not introduce category-based sections, date/category grouping or complex notification filters in MVP. Keep the same ordering and unread-state behavior in the compact dashboard preview and full notifications page; the dashboard preview remains limited to the latest three unread notifications under D65.


### Confirmed decision — D68: 90-day notification retention

Retain read and unread notification records for 90 days, then automatically delete expired notification records through routine cleanup. This policy applies only to notification records and does not change retention for leases, payment records, audit history or other business records, which follow their own applicable retention requirements. Do not duplicate notification content in dashboard-specific storage or preserve expired notifications solely for dashboard previews.


### Confirmed decision — D69: Daily notification cleanup

Run one lightweight scheduled cleanup job daily to delete notification records older than the 90-day retention period defined in D68. Do not wait for a user to open the notifications page to trigger cleanup, and do not add a separate notification archive. Keep the job bounded and idempotent so repeated runs are safe; cleanup affects notification records only and must not delete leases, payment records, audit history or other business records.


### Deferred decision — D70: Notification cleanup failure handling (post-MVP)

Defer the cleanup failure-handling policy until after MVP. Do not decide or implement automatic retries, failure alerts, administrator recovery controls or additional cleanup operations infrastructure as part of MVP. Revisit this decision during post-MVP operational readiness. This deferral does not change the confirmed D68 90-day notification retention policy or D69 daily cleanup requirement; the detailed failure/recovery behavior remains undecided.


### Confirmed decision — D71: Simple user notification channel preferences

Provide each user with simple independent enable/disable preferences for supported notification channels: in-app, email and push. Keep MVP controls at the channel level rather than introducing per-category preference matrices or advanced notification rules. Mandatory critical account-security and account-related messages cannot be disabled through ordinary channel preferences. Apply preferences to optional notifications consistently across supported clients and enforce them server-side when dispatching notifications. Preferences belong to the individual user; changing them must not alter another user's settings. Reuse the existing notification and delivery infrastructure without adding duplicate notification content stores or unnecessary preference data.


### Confirmed decision — D72: Default notification channel preferences

For new users, enable in-app and email notifications by default. Enable push notifications only after the user grants the relevant device/OS notification permission; do not treat account creation or a stored preference as a substitute for OS permission. Users can change their channel preferences at any time. Mandatory critical account-security and account-related messages remain enabled regardless of ordinary optional-notification preferences. Apply these defaults to new user preferences only; do not overwrite existing users' saved choices.


### Confirmed decision — D73: Immediate effect of notification preference changes

Apply a user's notification channel preference changes immediately to future notification delivery. Do not retroactively delete, rewrite, hide or otherwise modify notification records already created or delivered. Existing notification history remains governed by the established read/unread behavior and D68 retention policy. Mandatory critical account-security and account-related messages remain deliverable regardless of ordinary optional-notification preferences.


### Confirmed decision — D74: Push notification revocation support process (MVP)

Do not provide an in-app control or self-service workflow for revoking push notification preferences in MVP. A user who wants push notifications disabled through the application's support process must email the designated rental-app support address; the support contact address must be configured/published before launch. Support staff handle and record the request through the agreed support process. This product limitation does not override device/OS controls: users can independently revoke notification permission in Android or iOS settings, and the app must respect the resulting permission state and stop push delivery to that device. In-app and email preferences remain independent and unchanged by a push-specific request unless the user separately requests otherwise.


### Confirmed decision — D76: User-level push notification preference (MVP)

Manage the user's push-notification preference at user level rather than limiting push registration to one device. The preference applies across all devices belonging to that user: when enabled, deliver push notifications to the user's registered device tokens where each device's Android/iOS notification permission allows delivery; when disabled, stop optional push delivery across the user's devices. Maintain device-level push tokens internally because delivery providers issue tokens per device, but do not provide device-management screens or a one-device restriction in MVP. In-app and email preferences remain independent. Respect OS-level permission independently on every device.


### Confirmed decision — D77: Automatic invalid push-token deactivation (MVP)

When a push provider reports a device token as invalid, expired or permanently unregistered, automatically deactivate that token so future delivery attempts do not target it. Keep the user's user-level push preference unchanged. Continue push delivery to the user's other registered devices with valid tokens and granted OS notification permission. Token invalidation is handled internally; no device-management UI or user action is required. Transient provider failures must not be treated as permanent token invalidation.


### Confirmed decision — D78: Push delivery when all device tokens are invalid (MVP)

If all of a user's registered push-device tokens become invalid, expired or permanently unregistered, pause push delivery because there are no valid destinations. Keep the user's user-level push preference enabled and unchanged. Resume push delivery automatically when a valid device token is registered again and that device's OS notification permission allows delivery. In-app and email delivery continue independently throughout. Do not treat temporary provider/network failures as proof that all tokens are invalid.


### Confirmed decision — D79: Temporary push delivery failure retries (MVP)

For temporary push-provider or network failures, retry delivery a limited number of times using increasing delays (bounded backoff). Stop retrying when the configured retry limit is reached. Do not retry tokens that the provider has explicitly identified as invalid, expired or permanently unregistered; deactivate those tokens under D77. A temporary failure must not deactivate a token. Push delivery failures and retries must not block or delay in-app or email delivery, which continue independently according to their own preferences. Exact retry counts, delay values and provider-specific response mapping are implementation configuration details to be set during technical design; do not expose retry controls in the MVP UI.


### Confirmed decision — D80: Push delivery retry exhaustion (MVP)

When a push notification delivery attempt reaches the configured retry limit without success, mark that channel delivery attempt as failed and stop retrying it indefinitely. Retain the underlying notification in the user's in-app notification history according to the existing notification retention policy. Do not delete or suppress the in-app notification because push delivery failed. Email and in-app delivery remain independent and continue according to their own preferences and outcomes. Record the final push delivery outcome for operational diagnostics; do not expose retry or failure-management controls in the MVP UI.


### Confirmed decision — D81: User visibility of push delivery failures (MVP)

Do not expose push delivery failure details, retry status or technical diagnostics to users in the MVP. Push delivery failures remain internal operational information. Users continue to see their in-app notifications normally according to existing notification behavior and retention. A push failure must not hide, delete or alter the read state of the in-app notification. No push-failure warning, status indicator or user-facing troubleshooting control is required in MVP.


### Confirmed decision — D82: Push notification delivery history (MVP)

Do not create a separate user-facing push delivery history or push-channel status screen in the MVP. Users use the existing in-app notification history as their notification history. Retain push-channel delivery outcomes internally for operational diagnostics, without exposing provider responses, retry details or delivery logs to users. This does not change the existing notification retention policy or the independent behavior of in-app, email and push channels.


### Confirmed decision — D83: Internal push delivery diagnostics retention (MVP)

Retain internal push delivery diagnostic records for 30 days, then automatically delete expired records using scheduled cleanup. This retention is independent of the 90-day in-app notification retention policy; deleting diagnostics must not delete or alter notification records. Diagnostic records may contain only the minimum operational metadata needed to investigate delivery (for example, timestamps, outcome category and non-sensitive provider error classification). Do not store notification message content, sensitive notification payloads or unnecessary personal data in diagnostics. Do not expose diagnostic records to users or provide a diagnostics-retention control in the MVP UI.


### Confirmed decision — D84: Push diagnostics cleanup schedule (MVP)

Run internal push delivery diagnostics cleanup daily. Each run deletes only diagnostic records older than the 30-day retention period defined in D83. Cleanup must be bounded so each run processes a limited batch, and idempotent so reruns are safe. Keep this job independent from the existing 90-day in-app notification cleanup (D69–D70); it must not delete, modify or delay notification cleanup or notification records. No user-facing cleanup controls or archive are required in MVP.


### Deferred decision — D85: Push diagnostics cleanup failure handling (post-MVP)

Defer push diagnostics cleanup failure handling until after MVP. Retry strategies, failure alerts, administrator recovery and related operational procedures are not defined for MVP. The daily bounded, idempotent cleanup schedule and 30-day diagnostics retention in D83–D84 remain the intended MVP behavior; this deferral does not remove or change those requirements. Revisit the failure-handling design during post-MVP operational planning.


### Confirmed decision — D86: Privacy-safe push notification content

Push notifications use generic, privacy-safe content by default. Lock-screen previews and other OS-level notification surfaces must not disclose rent amounts, tenant or other personal details, property addresses, payment information, private messages or other sensitive information. Users must authenticate in the app before viewing protected details. Apply this consistently across supported Android and iOS clients and notification presentation surfaces; do not rely on users configuring device preview settings to protect sensitive content.


### Confirmed decision — D87: Push notification tap behavior

Tapping a push notification opens its intended destination only after the app has authenticated the user and verified current authorization to access that destination. If the session has expired, require sign-in first; after successful authentication, continue to the intended destination only if access is still permitted. Re-check authorization at navigation time and do not expose protected data in notification links, deep-link parameters or unauthenticated previews. If access is no longer permitted or the destination is unavailable, show a safe fallback rather than protected content.


### Confirmed decision — D88: Safe fallback for inaccessible notification destinations

If a notification destination is no longer accessible because the user's authorization has been revoked or the target record has been deleted or archived, show a generic safe message such as “This notification is no longer available.” Do not reveal protected record details or confirm whether a restricted record exists. Apply the same safe behavior after authentication and authorization checks on Android, iOS and web.


### Confirmed decision — D89: Fallback navigation after notification destination failure

When a notification destination is unavailable, provide a “Return to Notifications” action that navigates to the user's existing notification list. Preserve the notification's current read/unread state; an unsuccessful destination navigation must not automatically mark it as read. The action must respect normal authentication and authorization requirements.

### Confirmed decision — D90: Notification list preserves read state

Opening or returning to the full notifications list never automatically marks notifications as read. This applies when the user opens the list normally and when returning through the D89 fallback after an unavailable notification destination. Read state changes only through an explicit user action: successfully opening an individual notification or selecting “Mark all as read,” consistent with D66. Failed navigation and list viewing preserve the existing read/unread state. Enforce notification ownership and read-state updates server-side.

### Confirmed decision — D91: Paginated notification history

The full notifications page loads the 20 newest notification records initially and provides a “Load more” action to retrieve older records on demand. Use server-side cursor-based pagination with a stable newest-first order (creation time descending with a unique tie-breaker) so loading more does not require downloading the entire history and minimizes duplicates or gaps as new notifications arrive. Preserve each notification's existing read/unread state across page loads and pagination; loading or scrolling older records never marks them read. Keep the dashboard preview separate and limited to the latest three unread notifications under D65; D91 pagination applies to the full notifications page. Respect the existing 90-day retention policy and server-side user/organization authorization.

### Confirmed decision — D92: Notification search deferred

Notification search is excluded from MVP. Users browse the full notifications history using the newest-first list and D91 server-side pagination. Do not add notification-specific search, search indexes, additional notification filters or search-specific storage in MVP. Revisit only if demonstrated user needs justify the added complexity.

### Confirmed decision — D93: Fixed notification categories

Use a small, fixed set of notification categories in MVP: Rent & Payments, Lease, Maintenance, Property & Operations, and Account & Security. Show a subtle category label or icon on notification items to help users recognize the notification type. Do not provide category filters, category management or user-configurable categories in MVP. Keep category assignment consistent across notification creation and presentation; category labels do not change access permissions or channel preferences.

### Confirmed decision — D94: One primary category per notification

Every notification belongs to exactly one primary category from the fixed D93 category set. Display that same category consistently in the compact dashboard notification preview and the full notifications page. Do not assign multiple category tags or introduce category-specific notification settings in MVP.


### Confirmed decision — D95: Notification order remains chronological

Keep the notifications list in newest-first chronological order regardless of category. Do not group or sort notifications by category; category labels are visual identifiers only and do not affect ordering. Preserve the existing D91 cursor-pagination behavior and the same ordering in the dashboard preview and full notifications page.


### Confirmed decision — D96: Consistent notification category icons and labels

Use one consistent, simple icon for each of the five fixed notification categories. Pair each icon with its readable category label; never rely on color or icon alone to communicate category. Keep the icon/label treatment subtle and consistent across web, Android and iOS, including the dashboard preview and full notifications page. Category icons are presentation only and do not affect permissions, ordering, read state or channel preferences.


### Confirmed decision — D97: Subtle notification category colors

Assign each fixed notification category a consistent, subtle semantic color treatment across web, Android and iOS. Keep category color secondary to the readable label and the consistent icon established by D96, and maintain accessible text/background contrast in the light-theme MVP. Never rely on color alone to communicate a category or priority; the color is a visual aid, not a severity indicator, and does not affect notification ordering, read state, permissions or delivery preferences.


### Confirmed decision — D98: Relative notification timestamps with exact details

Show concise relative timestamps in notification lists (for example, “5 minutes ago” or “Yesterday”) to support quick scanning. Make the exact date and time available when the user opens the notification or accesses its timestamp details. Format both relative and exact values using the user's locale and the organization's timezone. Keep timestamps informational; they do not affect notification ordering, read state or retention.


### Confirmed decision — D99: Lightweight relative timestamp refresh

While a notification list is visible, automatically refresh the displayed relative-time labels using lightweight client-side updates. Do not fetch notification records again or make API requests solely to update these labels. Pause the updates when the browser tab/mobile app is inactive or the notification list is not visible, and resume when it becomes active/visible. These display-only updates must not change notification data, read/unread state, chronological ordering or pagination. Preserve D98 locale formatting and the organization's timezone; retain the precise underlying timestamp for ordering and exact-date/time details.

### Confirmed decision — D100: Notification empty states

When the user has no notifications, show a clear, friendly empty state on the full notifications page (for example, “You're all caught up”) rather than a blank page. Do not insert sample notifications or add an unnecessary action. In the compact dashboard preview, remain unobtrusive when there are no unread notifications; do not show an empty notification list or placeholder items. Distinguish a genuinely empty result from loading, error and access-restricted states.

### Confirmed decision — D101: Notification loading and pagination feedback

Show lightweight skeleton placeholders during the initial notification-list load. When loading another page, show a small progress indicator alongside/near the “Load more” action without replacing or hiding notifications already loaded. If an initial or subsequent load fails, show a clear retry option; for pagination failures, preserve the already loaded list and its order/read states. Loading indicators must not fabricate notification rows or counts, mark notifications read, or alter pagination state unless a page request succeeds.

### Confirmed decision — D102: Mark-all-as-read result

After the server successfully confirms “Mark all as read”, immediately update unread indicators and the dashboard unread count to reflect the confirmed read state. Keep all notifications visible in the full notification history; do not remove them, navigate away, or change the user's current list position. If the operation fails, preserve the existing read states and show an actionable error/retry state.

### Confirmed decision — D103: Individual notification read confirmation

When a user opens an individual notification, mark it as read only after its destination has been successfully authenticated, authorized and opened. If authentication is required, complete login and re-check authorization before opening the destination; only a successful authorized open changes the notification to read. If the destination is unavailable, access is denied, or navigation fails, preserve the notification's existing unread state.

### Confirmed decision — D104: Keep notification actions simple for MVP

Do not add separate action buttons to notification items. Keep each notification item itself as the way to open its relevant destination, using the existing authentication, authorization, unavailable-destination and read-state behavior. Avoid extra controls or interaction complexity in MVP.


### Confirmed decision — D105: Minimal notification list actions

Keep the MVP notification list limited to the essential actions: open a notification, mark all as read, and load more. Do not add delete, archive, bulk selection or other notification-management controls in MVP. Record this as a deliberate simplicity choice for post-MVP review.


### Confirmed decision — D106: Accessible notification interactions

Notification lists and controls must support keyboard navigation and visible focus on web, screen readers and accessible labels on all platforms, and platform-standard touch interaction on mobile. Read/unread state and category meaning must not rely on color alone. Keep accessibility support within the existing MVP interface; do not add a separate accessibility settings panel.


### Confirmed decision — D107: Concise notification item content

Each notification item presents only the essential scan-friendly information: a clear title, concise message preview, primary category, relative timestamp and an unmistakable read/unread indicator. Long previews are visually limited to avoid oversized rows; the complete relevant information is available after opening the item. Do not add secondary metadata or extra controls to the list. Revisit preview length and density after MVP usability feedback.


### Confirmed decision — D108: Clear, restrained unread styling

Distinguish unread notifications from read notifications using a consistent, restrained visual treatment across web, Android and iOS, such as a small unread marker and modest text emphasis. Do not rely on color alone, avoid loud/high-contrast cards, and expose the read/unread state accessibly. Keep the visual treatment presentation-only and consistent with explicit read-state rules. Revisit styling only if usability testing identifies confusion.


### Confirmed decision — D109: Preserve notification list position during background updates

While the notifications page is visible, lightweight background updates must not unexpectedly move the user's current scroll position, replace the loaded list, or interrupt reading. Newly arrived notifications may be reflected through a discreet new-activity indicator or on the next explicit refresh/navigation; do not automatically prepend items into the actively read list. When the user refreshes or re-enters the page, show the current newest-first results. Preserve stable cursor pagination, avoid duplicates, and do not change read state merely because new notifications arrive. This is a presentation/interaction safeguard, not a new notification storage or delivery mechanism.


### Confirmed decision — D110: Prevent duplicate notification actions

While a notification item is being opened, prevent repeated taps/clicks from triggering duplicate navigation or concurrent read-state requests. Provide a brief, accessible in-progress state for the selected item and restore interaction if navigation fails. Apply the same protection to Mark all as read and Load more while each respective request is pending; do not block unrelated notification items unnecessarily. Only update read state or pagination after successful server responses, preserving D91, D101–D103. This is interaction-level protection and does not add user-facing controls or change notification behavior.


### Confirmed decision — D111: Idempotent notification creation

Generate at most one notification per intended recipient for the same underlying event and notification type. Use a stable event/idempotency key so retried jobs or repeated provider callbacks do not create duplicate in-app records or duplicate channel deliveries. Distinct meaningful state changes may create separate notifications. Preserve the existing per-channel delivery retry rules and notification retention.


### Confirmed decision — D112: Organization context in multi-organization notifications

When a notification relates to an organization, show a concise organization name/context in the item when needed to distinguish it, especially for users who belong to multiple organizations. Keep this secondary to the title and message, omit it when redundant, and never reveal an organization or record the user is not authorized to access. Selecting the notification must establish/resolve the correct organization context and revalidate authorization before opening the destination; do not silently switch into an inaccessible organization.


### Confirmed decision — D113: Cross-device read-state consistency

Treat notification read/unread state as user-account data, not device-local state. After a successful read action, synchronize the confirmed state to the user's other active sessions/devices on their next normal refresh or lightweight sync. Do not require real-time sockets or background polling solely for this purpose. If a device is offline, reconcile with the server on reconnect and do not overwrite a newer server-confirmed state with stale local state.


### Confirmed decision — D114: Notification language selection

Render notification titles, standard system wording, category labels and timestamps in the user's selected application language where a translation is available. Use the MVP-supported English/Telugu translations; fall back to English for untranslated system wording. User-authored message excerpts retain their original language. Language choice affects presentation only and does not change notification content permissions, delivery preferences or ordering.


### Confirmed decision — D115: Recheck channel preferences at dispatch time

For notifications queued for asynchronous delivery, evaluate the user's current channel preference and applicable push OS permission when the delivery attempt is dispatched, not only when the notification was first created. A preference disabled before dispatch suppresses that optional channel delivery; it does not delete the in-app notification or alter other channels. Mandatory account/security messages remain subject to the D71–D73 exception. Record the resulting channel outcome internally without exposing delivery diagnostics to users.


### Confirmed decision — D116: Notification destination context after organization changes

If the user changes active organization while a notification destination is pending or before it opens, resolve the destination against the notification's organization context and re-check membership, role and record access at navigation time. If access is unavailable, use the safe D88 fallback. Never rely on a previously cached organization selection or stale authorization decision.


### Confirmed decision — D117: Consistent tenant invitation entry points

Allow authorized organization users to start the same tenant-invitation workflow from either the Tenant directory or the relevant unit/lease context. Both entry points must use the same validation, invitation status, authorization, audit and notification behavior; the selected unit/lease context may prefill relevant fields but must not bypass required checks. Avoid duplicate invitation records when the same invite is already pending.


### Confirmed decision — D118: Guided lease creation with draft-first flexibility

Use a five-step guided lease-creation flow covering property/unit and parties, lease terms/dates, rent and deposit allocation, review, and optional documents. Allow saving an incomplete draft and returning later; document upload/completion must not block an early draft save. Validate required fields before activation/finalization, clearly distinguish draft from active lease, and do not imply digital signing or approval is included in MVP.


### Confirmed decision — D119: Mobile-first operational capture, web-first administration

Keep mobile focused on frequent daily operational work and field capture, including assigned tasks, maintenance updates, inspections, photos/documents and tenant-facing essentials. Keep bulk imports, dense reporting, complex configuration and administration web-first. Preserve the agreed core capabilities across platforms where needed; responsive layouts and role permissions remain consistent. This is a workflow-priority decision, not permission to remove required Android/iOS support.


- Record D120 as confirmed: lease drafts automatically save valid changes in the background, show a clear saved/saving/error state, and can be resumed by authorized users. Preserve the last successfully saved version if a save fails; retry safely without creating duplicate drafts. Autosave never activates, publishes, approves or signs a lease. Require an explicit authorized action for any transition out of Draft.


- Record D121 as confirmed: validate lease fields at the relevant step and again before activation; show clear, field-level errors with plain-language guidance, preserve entered data, and allow users to move between steps to correct issues. Distinguish required from optional fields and never silently discard input. Server-side validation remains authoritative.


- Record D122 as confirmed: warn users before leaving a lease draft with unsaved changes or navigating away during a failed/in-progress save. Offer to stay and retry or leave while clearly explaining that only the last server-confirmed version is recoverable. Never imply unsaved changes were saved.


- Record D123 as confirmed: show clear progress across the five lease-creation steps. Users may revisit completed steps; later steps unlock in sequence once the preceding step's required fields are valid. Optional documents may be skipped. Moving between steps never activates or approves a lease.


- Record D124 as confirmed: provide a read-only lease preview generated from the latest server-saved draft. Clearly label it Draft / Not active, show the current saved version and generation time, and refresh it after edits. Previewing or downloading never activates, approves, or signs the lease.


- Record D125 as confirmed: keep a clear lease-draft list with concise status, property/unit, primary tenant/party, last-updated time, and responsible creator/assignee where authorized. Default to recently updated first; provide simple status and property filters. Enforce organization and record permissions on both list and detail access.


- Record D126 as confirmed: provide a clear, explicit action to discard a lease draft, separate from archive/delete of an active lease. Confirm before discarding, identify that the draft and its draft-only data will be removed, and require the user to have authorized draft-management permission. No automatic deletion or bulk discard in MVP; retain audit evidence of the discard action.


- Record D127 as confirmed: distinguish draft discard from active-lease termination/cancellation and any archive operation. Active leases must use a separate authorized workflow with a reason, effective date, impact summary, and confirmation; retain the lease and its financial/audit history. Do not physically delete active leases.


- Record D128 as confirmed: ended leases remain available in a distinct Past/Ended view, are read-only for routine use, and retain links to related financial and operational history. Do not automatically delete or archive them after a fixed period; any correction or reopening requires a separately authorized, audited workflow.


- Record D129 as confirmed: provide a concise, read-only lease activity timeline showing key lifecycle events (draft created/updated, preview generated, activated, amended, ended, discarded where applicable) with actor and timestamp. Respect organization timezone and record-level access; do not expose private field contents or duplicate the full audit log.


### Lease decision closure — D130–D137
- **D130 — Lease party and portal access:** only legal tenants are leaseholders; guarantors and occupants are distinct relationships and receive no tenant-portal access by default. Any future access requires a separately authorized relationship.
- **D131 — Unit occupancy conflict protection:** one exclusive active occupancy arrangement per unit; joint tenants belong to the same lease. Check overlaps transactionally on the server so concurrent requests cannot create competing leases.
- **D132 — Renewal and amendment history:** renewals/extensions and material amendments create a new version with effective dates and preserve prior terms, schedules and documents. Never overwrite the historical agreement; apply configured approvals where required.
- **D133 — Template version snapshots:** generated draft agreements retain the exact template/version and populated terms used at generation. Editing a template affects future drafts only; existing drafts remain unchanged unless explicitly regenerated by an authorized user.
- **D134 — Move-in and move-out checklists:** use a standard guided checklist with organization-configurable required steps. Track each joint tenant's individual onboarding steps separately where applicable; incomplete checklist items must not silently change lease status.
- **D135 — Rent schedule changes:** preserve schedule versions and effective dates. Changes apply prospectively to not-yet-generated rent dues unless an authorized correction explicitly addresses an existing due; never silently rewrite generated dues or payment allocations.
- **D136 — Rent due generation safety:** generate dues using the organization's timezone and schedule boundaries; generation must be idempotent, bounded and safe to retry. A retry must not create duplicate dues. No automatic payment collection is introduced.
- **D137 — Lease expiry handling:** expiry reminders are configurable and informational. A lease must not renew automatically or create a new term solely because a reminder was sent or an expiry date passed; status transitions require the defined lifecycle operation and audit record.

**Historical note (superseded):** The lease questions listed here were subsequently resolved and approved in D138–D142. Those decisions are authoritative for MVP planning; only jurisdiction-specific legal review remains before production.


### Lease financial/date decisions — D138–D142
- **D138 — Lease date and proration:** lease start and end dates are inclusive calendar dates in the organization's timezone. For a partial first/last rent period, calculate daily rent as the scheduled amount divided by the number of calendar days in that billing period, multiplied by chargeable occupied days; round once to the currency's supported minor unit. Show the calculation before confirmation.
- **D139 — Custom rent intervals and increases:** custom schedules use an explicit positive interval and unit with a stated first due date and period boundaries. Rent increases are explicit, versioned schedule changes with amount/percentage, effective date and authorized actor; no automatic market/index-based increase.
- **D140 — Split-rent rounding and credits:** allocate each due using configured tenant shares/amounts; round to currency minor units using largest-remainder allocation so party allocations sum exactly to the lease due. Overpayments remain unapplied credits at the same responsibility scope (lease-level for shared rent, tenant responsibility for split rent); no automatic refund or cross-tenant transfer. Share changes apply prospectively; existing dues/allocations require an audited correction.
- **D141 — Late fees:** late fees are optional and disabled unless configured by the organization. Support a fixed amount or percentage of the overdue rent amount, applied once per rent due after its configured grace period; no compounding or repeated daily accrual in MVP. Preview and record the calculation. Organizations are responsible for configuring only legally permitted terms; any fee correction is authorized and audited.
- **D142 — Joint-tenant deposit allocation:** track each tenant's deposit contributions when known. Allocate refunds and deductions proportionally to recorded contributions by default. If contributions are unknown or parties agree to another allocation, an authorized user must enter an explicit allocation and reason; preserve evidence, approval where configured and immutable transaction history. Never infer equal shares or silently redistribute.

These are MVP product defaults for implementation planning, not legal advice or a substitute for jurisdiction-specific review. Before production, validate lease wording, proration, late-fee and deposit handling against applicable law and contract terms. Any legal restriction overrides the configurable product defaults.


### Rent collection record defaults — D143–D157
- **D143 — Manual receipt recording only:** MVP records payments that an authorized organization user confirms have actually been received. Do not create payment-gateway checkout, automatic debit, bank-feed ingestion or automatic collection. An expected/claimed payment is not treated as received.
- **D144 — Payment method catalogue:** support Cash, UPI, Bank Transfer, Cheque, Card and Other as descriptive methods. Organizations may use a simple display label for Other; no provider integration is implied.
- **D145 — Optional payment reference:** allow a transaction/reference/cheque number and payer note where available. Do not require a reference for cash; never store card PAN, CVV, PIN, UPI PIN, banking passwords or other authentication secrets.
- **D146 — Receipt generation:** after a payment is successfully saved, provide a uniquely numbered, downloadable/shareable payment receipt showing organization, payer/tenant as permitted, lease/property/unit, received date, amount/currency, method, reference when present and the allocation/unallocated status. A receipt is evidence of the recorded transaction, not a tax invoice or proof of independent bank settlement.
- **D147 — Receipt correction transparency:** a generated receipt remains tied to its original payment record. If a payment is corrected or reversed through an approved workflow, retain the original receipt/history and provide a linked correction/reversal record rather than silently editing or replacing the original.
- **D148 — Monetary precision:** persist amounts using exact decimal/fixed-point monetary types and the organization's configured currency precision; never use binary floating point for money. Validate positive amounts and reject unsupported precision rather than silently truncating.
- **D149 — Received timestamp:** store the actual received date and record-creation timestamp separately. Interpret user-entered date in organization timezone; retain canonical timestamps and actor metadata. Do not substitute device-local time for the organization date.
- **D150 — No implicit payment status:** a saved manual payment means received/recorded; do not represent a payment as settled, cleared or bank-reconciled unless that state is explicitly supported by verified evidence. Cheque clearance is governed by D161.
- **D151 — Payment record list:** provide organization-scoped payment history with default newest received first and simple filters for property/unit, lease/tenant, date range, method and allocation state. Apply permissions to every filter/result and paginate server-side.
- **D152 — Allocation visibility:** clearly distinguish fully allocated, partially allocated and unallocated amounts. Unallocated funds remain visible in an authorized work queue; never silently discard, hide or auto-apply them.
- **D153 — Duplicate-entry protection:** warn about likely duplicate entries using a combination of organization, lease/party, amount, received date, method and reference. Do not automatically merge or reject solely on a heuristic; enforce request idempotency for retries and let an authorized user review a possible duplicate.
- **D154 — Payment numbering:** assign a unique organization-scoped receipt/payment number when the record is committed. Numbers are not reused after reversal/void; gaps are acceptable and do not imply missing funds.
- **D155 — Receipt access:** tenants receive only receipts and payment details permitted by the established shared/split-rent visibility rules (D01–D04). Shared-rent tenants see shared lease payment progress and visible payer identity; split-rent tenants see their own transactions and aggregate lease progress, not other tenants' individual payment rows or private references.
- **D156 — Audit and history:** record creator, organization, lease/party scope, received date, amount, currency, method, reference changes, allocation events and subsequent corrections with actor/time/reason. Ordinary users cannot edit or delete financial history directly.
- **D157 — Payment capture UX:** use a short guided form with lease/tenant selection, amount, received date, method and optional reference/notes; show currency and remaining/unallocated context before save. Preserve entered values on validation/network failure and require explicit confirmation before committing.

**Historical note (superseded):** The payment-policy questions listed here were subsequently resolved and approved in D158–D163 and D173–D197. Those decisions are authoritative for MVP planning; no external bank integration or payment gateway is implied.


### Rent collection major decisions approved — D158–D163
- **D158 — Partial-payment FIFO:** a payment may partially settle the oldest outstanding rent due first, then subsequent oldest dues within the same responsibility scope. Do not automatically allocate rent payments to late fees or deposits. Shared-rent allocations remain lease-scoped; split-rent allocations remain tenant-responsibility-scoped.
- **D159 — Allocation boundaries:** one payment may be split across multiple rent dues only within its own responsibility scope. Rent principal, late fees and deposits are separate allocation categories and cannot be mixed in one allocation action in MVP. Preserve each allocation as a traceable record.
- **D160 — Overpayment and advance credits:** retain excess as unapplied credit at the responsibility scope established by D140 (shared lease or individual split-rent responsibility). Do not auto-apply to future dues; an authorized user must explicitly apply credit to a future rent due in the same scope. No cross-tenant transfer or automatic refund.
- **D161 — Cheque clearance:** cheque receipts enter Pending Clearance and do not reduce rent outstanding until an authorized user records Cleared. A bounced/rejected cheque remains in history, reverses its related allocation and reopens the corresponding rent balance. Preserve clearance actor, time and evidence/reference.
- **D162 — Corrections, reversals, refunds and chargebacks:** committed payments are never edited/deleted. Use linked append-only correction/reversal events with mandatory reason and supporting evidence where appropriate. Refunds are separate outgoing transactions linked to the original receipt; chargebacks/rejected payments reverse affected allocations and reopen balances. Apply organization approval policy D10–D11, including separation of requester/approver when configured.
- **D163 — Reconciliation scope:** MVP supports manual reconciliation status, reference and notes only. No bank API, automatic matching or statement import. CSV statement import and assisted matching are post-MVP candidates.

These decisions were explicitly approved by the product owner as one batch. They supersede the corresponding pending approval items listed with D143–D157. No payment gateway or bank integration is added to MVP.

### Outstanding balance, statements and financial controls — confirmed defaults D164–D172
- **D164 — Balance presentation:** show rent due, amount paid/allocated, unapplied credit and remaining outstanding separately. Do not net unapplied credit against outstanding rent in the headline balance; show both and explain their relationship.
- **D165 — Due status:** derive each rent due status from its due date, allocations, approved credit applications and current organization date: Upcoming, Due, Partially Paid, Paid, Overdue or On Hold (where an authorized dispute/hold exists). Do not let UI clients set financial status directly.
- **D166 — Balance calculation:** calculate outstanding from rent due principal less valid cleared/received allocations and explicitly applied credits, plus separately recorded applicable late fees. Pending-clearance cheques do not reduce outstanding. Reverse/rejected/charged-back payments restore the affected balance. Never double-count a payment or fee.
- **D167 — Tenant statement:** provide a read-only chronological statement for a selected lease/tenant and date range, showing opening balance, rent dues, payments/allocations, credits applied, adjustments/reversals and closing balance. Respect shared/split visibility and never expose another split-rent tenant's transaction rows or private references.
- **D168 — Statement export:** allow authorized users and permitted tenants to download/print a PDF statement; CSV export is limited to authorized organization users. Include generation timestamp, organization timezone/currency, selected period and a clear informational statement label; exports do not create invoices or alter ledger data.
- **D169 — Financial dashboard summaries:** show collected/allocated rent, outstanding rent, overdue rent, unapplied credits and pending cheque clearance as distinct metrics. Use consistent date-range and property filters; aggregate values must not reveal restricted split-rent party details.
- **D170 — Recalculation and traceability:** derive balances from persisted dues and append-only payment/allocation/adjustment events. Any cached summary must be reproducible from source records; corrections trigger recalculation without mutating historical events.
- **D171 — Dispute visibility:** an authorized organization user may flag a payment/due as under review with reason and status. A dispute/hold does not itself erase a due, mark it paid, waive a fee or reverse a payment; only a separately authorized financial event changes balances.
- **D172 — Statement consistency:** statements show transaction date, posting/record date where different, reference/receipt number, method and allocation details only where the viewer is authorized. Sort chronologically with deterministic tie-breaking and show reversals/adjustments as separate linked entries.

**Historical note (superseded):** These questions were resolved in D173–D177. MVP supports controlled opening balances and historical imports, explicit audited waivers/write-offs, tenant disputes, on-demand statements, and bounded backdating without a full accounting-period lock.
## Rent collection decisions — Batch 3 approved (D173–D177)

The product owner approved all five recommended decisions:

- **D173 — Opening balances and historical imports:** MVP supports controlled opening rent balances for existing tenancies and a separate historical transaction import workflow. Opening balances require an as-of date, reason, source/evidence and responsibility-scope allocation. Historical imports require authorized access, file validation, preview, duplicate/error reporting and an auditable commit. Imported historical entries are clearly identified as imported records; the system must not fabricate original receipts or imply independently verified receipt/settlement.
- **D174 — Waivers and write-offs:** Support explicit full/partial waivers and write-offs as distinct financial adjustments, never as payments or refunds. Record amount, affected due/fee, reason, actor, timestamp and approval outcome. Apply organization approval policy D10–D11; no automatic age- or inactivity-based write-offs.
- **D175 — Tenant payment/rent disputes:** A tenant may flag a specific rent due or payment with a reason and optional evidence. Create an Under Review case and notify authorized finance users. A dispute alone does not pause due dates, late fees or collection status, waive an amount, or reverse a payment. Authorized organization users record the response/outcome; tenants see status and only permitted explanations.
- **D176 — Statement issuance:** Statements are generated on demand in MVP for tenants and authorized organization users. No scheduled monthly statement generation or automatic statement email delivery in MVP.
- **D177 — Financial periods and backdating:** No accounting-style period close/lock in MVP. Authorized finance users may enter backdated received dates within an organization-configurable bounded window. Dates outside that window require Owner/Admin authorization, reason and applicable approval/audit. Previously issued statements are never silently overwritten; later statements reflect linked corrections and statement-generation history is retained.

These decisions supplement D143–D172. Historical imports do not change the manual-only reconciliation decision D163. Documentation only; no application code, schema, migration or API implementation is authorized.

## Rent reminders and collection communication — approved (D178–D181)

- **D178 — Backdating window:** default allowed backdating window is 30 calendar days, configurable by Organization Owner/Admin. Dates older than the configured window require exceptional Owner/Admin authorization, reason and applicable approval/audit under D177.
- **D179 — Tenant rent reminders:** default schedule is 7 days before due, on due date, 3 days overdue and 7 days overdue. Organizations may configure intervals and disable optional reminders. Stop routine reminders once the relevant due is fully settled; preserve existing notification preferences, deduplication and dispatch-time permission checks.
- **D180 — Reminder visibility:** for shared rent, notify all lease parties about the shared lease balance. For split rent, notify each tenant only about their own responsibility. Organization-level aggregate alerts are limited to authorized finance users. Enforce D01–D04 in notification previews and destinations.
- **D181 — Internal overdue follow-up:** notify authorized finance users when a due becomes overdue and create an internal follow-up task after 3 days overdue. This is an operational reminder only; no automated legal notice, threat, collection enforcement or legal action.

## Payment confirmations and overdue follow-up — approved (D182–D185)

- **D182 — Payment confirmation notifications:** after a payment is successfully committed, notify the relevant tenant parties and provide access to the receipt. For shared rent, notify all lease parties; for split rent, notify only the tenant whose responsibility was paid. Pending cheques must be clearly labelled Pending Clearance and never presented as Paid/cleared.
- **D183 — Partial-payment reminders:** once a due is partially paid, subsequent reminders refer only to the remaining outstanding amount, not the original full due. Stop routine reminders when the due is fully settled.
- **D184 — Overdue follow-up ownership:** assign the internal follow-up task to the property's designated finance/manager user when configured and authorized; otherwise place it in the authorized organization finance queue. Reassignment is allowed and audited.
- **D185 — Disputed balance reminders:** ordinary reminders continue for an outstanding amount while a due/payment is Under Review. Use neutral wording and show the Under Review status without implying the dispute is rejected/resolved or changing the balance/fee rules.

### Rent collection decisions confirmed (D186–D189)
- **D186:** At 7 days overdue, notify the Organization Owner/Admin in addition to authorized finance users. No further automatic escalation ladder in MVP.
- **D187:** Tenants may optionally submit UPI/bank transfer proof against a due/payment claim. Evidence submission is not payment confirmation, ledger entry or settlement; an authorized finance user must verify and record the payment.
- **D188:** Only explicitly authorized finance users may confirm received payments, clear cheques, apply credits and record refunds/reversals. Tenants may submit evidence/disputes but cannot alter financial records.
- **D189:** Tenants may download permitted receipts as PDFs and share the downloaded file externally. No public or unauthenticated receipt links; access is authenticated and reauthorized.

### Payment evidence decisions confirmed (D190–D193)
- **D190 — Evidence retention:** retain uploaded payment proof with its related financial record for the applicable organization retention period and legal requirements. Deletion/cleanup must not break required financial history or audit evidence.
- **D191 — Review outcomes:** authorized finance reviewers may mark submitted evidence Accepted, Rejected or More Information Required, with a mandatory reason. Evidence review is not payment confirmation and never creates, clears, reverses or allocates a financial transaction by itself.
- **D192 — Multiple submissions:** tenants may submit multiple evidence files against one due/payment claim. Preserve each submission, timestamp, submitter and its independent review history; do not overwrite prior evidence.
- **D193 — Review notifications:** notify the submitting tenant when evidence review status changes, using privacy-safe wording. Show the detailed outcome/reason only after authentication and current authorization in the app.

### Financial audit and export safeguards confirmed (D194–D197)
- **D194 — Financial audit history:** maintain a durable, append-only audit trail for payment, allocation, credit, refund, waiver and write-off changes. Ordinary users cannot edit/delete audit events; access is limited to authorized roles. Retention must satisfy applicable legal requirements.
- **D195 — Financial exports:** authorized finance users may export filtered payment and allocation records as CSV, with the same organization, responsibility-scope and role permissions as on-screen data.
- **D196 — Export audit:** record the actor, timestamp, export type and applied filters/date range for financial exports. Exclude passwords, authentication secrets and unnecessary personal documents.
- **D197 — Failed operations:** record failed/rejected financial operations for troubleshooting and security auditing, clearly distinguishing attempted/failed actions from committed transactions. Failures must not create successful ledger entries or alter balances.

## Financial reporting and rent performance — D198–D201

- **D198:** Provide monthly and custom-period rent collection summaries for rent due, collected/allocated, outstanding, overdue and unapplied credits. Enforce shared/split tenant visibility and finance permissions; do not net unapplied credits into outstanding.
- **D199:** Provide property, building and unit rent-performance breakdowns, limited to the user's authorized organization and assigned-property scope.
- **D200:** Provide an outstanding-balance aging report with 1–30, 31–60, 61–90 and over-90-calendar-day buckets, based on due dates and current outstanding amounts. Avoid double counting partially settled dues.
- **D201:** Authorized users may export permitted reports to PDF or CSV. Apply the same filters, field-level permissions and export audit controls as D195–D196.

## Financial reporting definitions and traceability — D202–D205

- **D202:** Collection reports recognize rent as collected on the actual received/cleared date, not the date it was entered. Pending cheques are excluded until cleared; retain the distinct received, cleared and recorded timestamps.
- **D203:** Outstanding and aging reports are calculated as of the selected report end date using financial events effective on or before that date. Apply due-date and organization-timezone rules consistently.
- **D204:** Current regenerated reports incorporate later-recorded corrections according to their effective dates. Previously generated report snapshots remain preserved with their original generation timestamp, parameters and source/as-of context; never silently overwrite an issued snapshot.
- **D205:** Summary metrics provide drill-down to the underlying authorized dues, payments, allocations, credits and adjustments, with clear reconciliation from detail to total. Reapply all role, property, organization and shared/split visibility rules at every drill-down.

## Financial report currency, precision, data completeness and access audit — D206–D209

- **D206:** Display report amounts in the organization's configured currency. Never add or present amounts in different currencies as one combined total. If a report scope contains multiple currencies, show separate currency totals and identify each currency clearly.
- **D207:** Use the same fixed-point monetary representation and currency precision as the financial ledger. Apply rounding only at the defined display or aggregation boundary; do not introduce floating-point drift or inconsistent per-row rounding.
- **D208:** Distinguish a valid period with zero activity from missing, incomplete, delayed or unavailable source data. Show zero only when the report can establish that the relevant data is complete; label unavailable/incomplete results clearly and do not silently substitute zero.
- **D209:** Record access to sensitive financial reports and generated report snapshots, including actor, organization, report/snapshot identifier, access time, action and relevant scope. Keep access auditing separate from export auditing and restrict audit-log access to authorized roles.

## Saved report views, organization templates, secure sharing and scheduling scope — D210–D213

- **D210:** Users may save personal report views containing selected filters, date settings and display preferences. A saved view is a reusable query configuration, not a frozen data result; opening it runs the report against current authorized data and current permissions.
- **D211:** Organization Owners/Admins may create and publish reusable report templates for members who already have the relevant report permissions. Templates configure report type, permitted filters and presentation only; they do not grant access or broaden data scope.
- **D212:** Reports and snapshots remain available only inside authenticated app experiences. A recipient must authenticate and pass current organization, role, property and D01–D04 visibility checks. No public or unauthenticated report links.
- **D213:** Automated/scheduled report generation and email delivery are deferred post-MVP. MVP supports on-demand reports, saved views, templates and explicitly authorized exports.

## Saved-view limits, template governance, invalid filters and snapshot retention — D214–D217

- **D214:** Limit each user to 20 personal saved report views per organization. Users may delete or replace an existing view to make room; do not silently overwrite a saved view.
- **D215:** Organization Owners/Admins may edit, unpublish or retire organization templates. Template changes affect future use only; previously generated reports and immutable snapshots remain unchanged.
- **D216:** If a saved view contains filters that are no longer available because permissions, assignments or report capabilities changed, preserve the saved configuration but block execution until the user removes or adjusts the unavailable filters. Never bypass authorization or silently broaden the query.
- **D217:** Retain generated report snapshots according to the organization's configured retention policy and applicable legal requirements. Do not impose an arbitrary short fixed default or silently delete snapshots; retention/deletion actions must be authorized and auditable.

## Report field security, saved-view privacy, template retirement and audit integrity — D218–D221

- **D218:** Apply field-level and row-level authorization to reports. Hide restricted fields and ensure aggregates, totals, filters, drill-downs and exports cannot reveal restricted tenant-level or property-level information through inference or differencing.
- **D219:** Personal saved report views are private to their creator. Organization report templates are shared with authorized members of that organization, but using a template never grants access to its underlying data.
- **D220:** Retire organization templates rather than permanently deleting them when historical reports or snapshots reference them. Retired templates are unavailable for new use but remain identifiable for historical context.
- **D221:** Report-access and export audit records are append-only. Ordinary organization users cannot edit or delete them; corrections require a separate authorized, traceable administrative process that preserves the original event.

## Report usability and delivery completion — D222–D235

- **D222:** Provide standard date presets: This Month, Last Month, This Quarter, This Year and Custom Range. Resolve calendar boundaries in the organization's timezone; users can adjust the dates.
- **D223:** Remember each user's last-used filters and date range separately for each report and organization. This convenience preference is not a shared saved view and never overrides current authorization or the explicit saved-view configuration.
- **D224:** Use server-side aggregation for summaries and cursor/page-based retrieval for detailed records. Do not load entire financial or operational histories into the browser.
- **D225:** On temporary report failures, show a clear retry action and preserve the selected filters, date range and report context. A retry must not duplicate or mutate financial records.
- **D226:** MVP report catalogue is limited to supported, permission-scoped standard reports: rent collection; outstanding and aging; payment/allocation history; tenant/lease statements; occupancy/vacancy; lease expiry; maintenance status; and property/unit operational summaries. Do not include a general-purpose custom report builder in MVP.
- **D227:** Use report-appropriate deterministic default sorting and allow users to sort supported columns. Sorting must be stable across pagination and must not alter totals or data scope.
- **D228:** MVP report downloads use PDF for readable statements/summaries and CSV for authorized tabular data. Spreadsheet workbooks and custom report layouts are deferred; export permissions and audit requirements continue to apply.
- **D229:** Report periods, date presets and date-only filters use organization timezone boundaries. Display the timezone and the report's generated/as-of timestamp where relevant; never use the viewer's device timezone to change report meaning.
- **D230:** Exports must match the report's selected filters, date range, currency and currently authorized data scope. Recheck authorization at export time; never export a broader dataset than the user can view.
- **D231:** Clearly distinguish a live/on-demand report result from an immutable generated snapshot. Show when it was generated and its parameters; refreshing creates a new result/snapshot rather than silently rewriting an existing snapshot.
- **D232:** Provide consistent report loading, empty, incomplete, unavailable and error states. A complete zero-result period is “No activity”; missing or failed source data is not zero.
- **D233:** CSV exports must safely encode untrusted text values to prevent spreadsheet formula injection while preserving the underlying source data.
- **D234:** Report tables, charts, filters, pagination and export actions must support keyboard navigation, screen readers, adequate contrast and responsive layouts. Charts must have an equivalent accessible tabular or textual summary.
- **D235:** Include only fields necessary for the report's stated purpose. Apply existing privacy, field-level and row-level permissions consistently; avoid exposing unnecessary personal/contact/document data in report output.


## Data import controls and safe execution — D236–D249

- **D236 — Supported import formats:** Support UTF-8 CSV and modern XLSX workbooks for the approved MVP import entities. Provide downloadable CSV/XLSX templates where practical. Reject macro-enabled workbooks and unsupported file types; never execute formulas or macros.
- **D237 — Controlled matching and updates:** Follow the approved controlled-import policy. Create new records; match existing records only using reliable identifiers and organization scope; flag ambiguous matches for review. Existing records are never overwritten silently. Any permitted update must be explicitly selected per matched record and show a before/after field preview. Deletion through import is not supported.
- **D238 — Validation and commit behavior:** Validate the complete file and show row-level outcomes before any write. On confirmation, import valid rows and skip invalid/ambiguous rows; do not discard valid rows because unrelated rows failed. Clearly report partial completion and allow corrected failed rows to be re-imported without duplicating successful rows.
- **D239 — Entity dependency order:** Require referenced parent records to exist or be created earlier in the same import sequence. Use a guided order: properties/buildings/units, tenants, vendors, leases, rent schedules/deposits and historical transactions. Block dependent rows when their required parent is missing or invalid.
- **D240 — Templates and field mapping:** Supply versioned templates with required/optional fields, examples and accepted formats. Allow mapping source columns to supported fields, previewing normalized values and retaining mapping only as a user convenience. Revalidate mappings against the current template/schema on every import; no arbitrary custom fields or schema changes.
- **D241 — File safety:** Enforce extension, MIME/content-signature and parser validation; reject corrupt, encrypted/password-protected, macro-enabled or unsupported files. Apply malware scanning where available, safe temporary storage, access-controlled download, and cleanup of temporary source files after processing/retention policy.
- **D242 — Bounded imports:** Set a conservative configurable platform limit for file size and row count, communicate limits before upload, and reject oversized files with actionable guidance. Initial implementation defaults: 10 MB and 10,000 data rows per file; larger migration jobs require a separately authorized operational process, not an unbounded request.
- **D243 — Processing and progress:** Small imports may process synchronously; larger imports use background jobs. Show queued/processing/completed/partially completed/failed states and progress where available. Jobs are retryable and idempotent; users can leave the page without cancelling a committed batch.
- **D244 — No silent batch rollback:** Once valid rows are committed, do not offer a one-click destructive rollback of the whole batch in MVP. Correct mistakes through the relevant normal, authorized edit/correction workflow, preserving audit and financial history. Before commit, users may cancel the preview without creating business records.
- **D245 — Normalization and financial integrity:** Normalize dates using explicit template format and organization timezone; reject ambiguous dates rather than guessing. Parse money as exact decimal values in the organization's configured currency and precision. Do not infer exchange rates, silently convert currencies, or fabricate payment settlement/receipts. Apply existing lease, rent allocation, deposit and historical-import rules including D135–D142 and D143–D177.
- **D246 — Referential and business validation:** Enforce organization ownership, unique identifiers, valid relationships, allowed statuses and current user permissions on the server. Imports cannot bypass lease overlap protection, tenant visibility, approval policies, immutable financial events or any normal business validation.
- **D247 — Import audit and source retention:** Record organization, initiating user, import type, original filename, template/schema version, start/finish time, outcome counts, selected update decisions and batch reference. Keep row-level error reports available to authorized users. Retain original uploaded files only as long as needed for processing and the configured operational/legal retention; do not expose them to unrelated members.
- **D248 — Preview and confirmation:** Preview normalized values, create/update/skip/error counts, duplicate matches, dependency failures and sensitive-field changes. Require an explicit final confirmation before commit; the preview itself has no business-data side effects.
- **D249 — Retry and duplicate safety:** Assign each import batch a stable identifier and each source row a stable row key/fingerprint. Retried jobs or corrected-file submissions must not duplicate rows already committed from that batch. A new intentional import is a new batch and still runs duplicate matching/preview.

These decisions complete the MVP Data Import submodule (E14-S01). They do not authorize application code or migrations. Bulk operations, support tickets and the Help Centre remain separate modules to be decided independently.


## Bulk operations and controlled exports — D250–D264

- **D250 — MVP bulk-action scope:** Support bulk tenant invitations, rent-schedule generation, approved notification dispatch, document uploads linked to selected records, and authorized CSV data exports. Do not introduce a generic bulk editor or bulk deletion workflow in MVP.
- **D251 — Preview and confirmation:** Every bulk action presents the selected organization/property scope, target count, affected records, key settings and expected outcomes before execution. Require explicit confirmation; preview has no business-data side effects.
- **D252 — Partial success:** Process eligible items independently where safe. Invalid, duplicate, inaccessible or business-rule-blocked items are skipped with actionable row/item-level reasons; valid items may proceed. Clearly distinguish completed, partially completed and failed outcomes.
- **D253 — Per-record authorization:** Recheck current organization membership, role, property assignment, record visibility and operation-specific permission for every target at execution time. A bulk action never expands the user's access or bypasses approval policies.
- **D254 — Bounded jobs:** Initial default limit is 500 target records/recipients per user-initiated bulk job, configurable by platform policy. Larger work must be split into bounded jobs or handled through an explicitly authorized operational process; enforce request, payload and rate limits server-side.
- **D255 — Background processing:** Jobs above a small synchronous threshold run asynchronously. Provide queued, processing, completed, partially completed, failed and cancelled-before-start states, progress where available, and a stable job reference. Users may leave the page without interrupting committed work.
- **D256 — Idempotency and duplicate safety:** Use a stable job identifier and per-item idempotency key. Retries must not create duplicate invitations, rent dues, notifications, uploads or exported artifacts. A deliberate new action requires a new confirmation and job.
- **D257 — Cancellation boundary:** Users may cancel a job before processing begins. Once execution starts, do not promise atomic cancellation or rollback; finish safe in-flight work and report outcomes. Correct resulting business records through their normal audited workflows.
- **D258 — Bulk notification safeguards:** Show the exact authorized recipient set, channel, message/template, language and relevant context before dispatch. Respect user preferences, mandatory-message rules, deduplication and dispatch-time authorization. Do not support arbitrary mass messaging to unfiltered users or expose recipients to one another.
- **D259 — Invitation safeguards:** Exclude already-active memberships and detect pending invitations before dispatch. Do not silently resend or create duplicate pending invitations; show each excluded recipient and allow an authorized user to explicitly retry eligible failed/expired invitations under the normal invitation policy.
- **D260 — Bulk document upload:** Require explicit mapping of each file to an authorized property/unit/tenant/lease record and document category. Validate file safety and size using the import/document rules; never infer a target from filename alone, overwrite existing documents silently or publish documents publicly. Failed files remain individually retryable.
- **D261 — Export formats and scope:** MVP structured data exports use CSV; readable statements/reports use the already-approved PDF/CSV rules. XLSX workbooks, custom layouts and unrestricted database dumps are deferred. Export only the exact selected filters, columns and records the requester is currently authorized to access.
- **D262 — Export limits and execution:** Apply bounded row/file limits and asynchronous generation for larger exports. Show the requested scope and expected size before generation; reject oversized requests with actionable guidance rather than silently truncating data. Paginate and stream server-side where appropriate.
- **D263 — Private file delivery:** Store generated export files in private provider-independent storage. Retrieval requires authentication and fresh authorization; use short-lived download access with a 24-hour default expiry, configurable within platform policy. No public or permanent unauthenticated links.
- **D264 — Audit and retention:** Record actor, organization, job/action type, target scope, filters/settings, confirmation time, start/finish, per-item outcome counts and failure reasons. Keep audit events append-only; retain job metadata and output files according to configured operational/legal retention, and do not log unnecessary personal or document contents.

These decisions complete E14-S02 for MVP planning. They do not authorize application code, APIs, migrations or infrastructure deployment. Data Import (E14-S01) remains separately completed; Support Ticket Management and Help Centre remain separate modules.


## Support Ticket Management — D265–D281

- **D265 — Ticket visibility and organization linkage:** A ticket is either personal/account-scoped or explicitly linked to one organization (and optionally a property/record). Organization Owners/Admins may view tickets linked to their organization only; they do not gain access to members' private/personal tickets. Personal tickets are visible to the requester and authorized platform support staff. Never infer organization linkage solely from the requester's membership.
- **D266 — Ticket categories and intake:** Use the existing MVP categories Account, Technical, Property Management, Billing and Other. Require a concise subject and description; category is required. Organization/property linkage is optional unless the user chooses an organization-related category/context that requires it. Capture relevant app/platform version and device/browser details only when available and useful; avoid collecting secrets.
- **D267 — Priority and status control:** Requesters may suggest priority but cannot set operational priority. Support staff set Low, Normal, High or Urgent using impact/urgency guidance. Ticket statuses are Open, In Progress, Waiting for User, Waiting for Support/Third Party, Resolved and Closed. Status changes are audited; only support staff control operational status.
- **D268 — Assignment and queue:** Platform Super Admin/support leads may assign or reassign tickets to authorized support staff or a support queue. Assignment changes record actor/time and notify the requester when customer-visible. Organization members cannot assign platform support tickets to staff or view internal assignment queues.
- **D269 — Requester access:** A signed-in requester can create tickets, view their own tickets, add customer-visible replies/attachments and see customer-visible status updates. Users cannot view another member's personal ticket. Tenant access to organization-linked tickets is limited to tickets they personally submitted unless explicitly included as a participant by an authorized support workflow.
- **D270 — Organization administrator access:** Organization Owners/Admins can view organization-linked tickets only, subject to the linked organization/property scope and relevant sensitive fields. They may add organization-visible replies and follow up on those tickets, but cannot read private account tickets, unrelated organization tickets or support-only notes.
- **D271 — Support access and exceptional access:** Platform support staff see tickets assigned to them or available in their authorized support queue. Platform Super Admin/support leads may administer queues and assignments. Access to private organization data beyond ticket content is not implied; exceptional access to linked records requires a separate explicit authorization and audit.
- **D272 — Comments and internal notes:** Separate customer-visible replies from support-only internal notes at the data/API/authorization layer. Internal notes are never returned to requester or organization views, notifications, exports or attachments. Make visibility explicit before submission; retain author and timestamp for both.
- **D273 — Attachments:** Allow common image/PDF/document attachments within configurable size/count limits; initial default maximum 5 files per comment and 10 MB per file. Validate file type/content, scan where available, store privately and authorize every view/download. No executable files, public links or automatic exposure to organization members. Remove sensitive metadata where practical.
- **D274 — Conversation history:** Preserve append-only ticket comments, status/assignment events, attachment references and timestamps. Ordinary users cannot edit/delete submitted messages or internal notes; corrections are added as a new message/event. Do not silently erase ticket history.
- **D275 — Resolution and reopening:** Support staff may mark a ticket Resolved with a customer-visible resolution summary. The requester may reopen a resolved ticket by replying within 7 calendar days; after that, a new ticket is required and may reference the original. Support staff may close after the reopen window; closed tickets are read-only for requesters, with a new related ticket used for further help.
- **D276 — Notifications:** Send in-app/email notifications for ticket creation acknowledgement, customer-visible replies, requests for information, assignment when appropriate, resolution and closure. Never notify customers about internal notes or expose private ticket data in previews. Respect existing notification preferences except mandatory security/account notices; deduplicate events and recheck authorization at dispatch.
- **D277 — Response expectations:** Show a simple support-hours/contact expectation and current status; do not promise guaranteed SLA/response times in MVP. Urgent priority is a triage signal, not an emergency service. Direct users to appropriate emergency channels for immediate safety or urgent real-world danger.
- **D278 — Search, filters and pagination:** Provide authorized users with status/category/priority/date filters and newest-updated sorting. Search only within tickets the current user can access; use server-side pagination and recheck authorization on every result/detail request. No cross-organization support-ticket search for organization users.
- **D279 — Retention and privacy:** Retain tickets, comments and audit history under organization/platform-configured retention and applicable legal requirements. No arbitrary short auto-delete default in MVP. Apply access restrictions and retention separately to attachments; honor legal holds and record authorized deletion/anonymization actions.
- **D280 — Audit and abuse controls:** Audit ticket creation, access to sensitive/private tickets, assignment, priority/status changes, internal-note creation, attachment access and resolution/closure. Apply rate limits, spam/abuse controls and safe attachment handling. Audit records are append-only for ordinary roles.
- **D281 — Ticket lifecycle reliability:** Ticket creation/replies and notifications must be idempotent on retry. Persist the ticket/comment before dispatching notifications; failed delivery does not lose the ticket or duplicate comments. Show clear validation, upload, network and retry states without falsely reporting success.

These decisions complete E14-S03 for MVP planning. They do not authorize application code, APIs, migrations or deployment. Help Centre (E14-S04) remains a separate module.


## Basic bilingual Help Centre — D282–D297

- **D282 — MVP content scope:** Provide practical getting-started guides for landlords/property managers, tenant portal guides, and step-by-step instructions for common MVP workflows. Include FAQs for common account, lease, rent, maintenance and organization tasks. Video tutorials, community forums and AI support assistant are deferred.
- **D283 — Supported languages:** Publish Help Centre content in English and Telugu for MVP. Each article has an explicit language and translated content is maintained as a separate language version linked to the same logical article. Do not machine-translate or present an unreviewed translation as approved content.
- **D284 — Language selection and fallback:** Default to the user's selected app language. If an article has no published version in that language, clearly label and offer the available language version; do not silently display it as if it were translated. Users may switch language on the article.
- **D285 — Public vs authenticated content:** Public articles may explain general product usage without exposing private organization data. Account-, role- or tenant-specific instructions require sign-in where appropriate. Never include real customer data, credentials, secrets, private URLs or screenshots containing personal information in published content.
- **D286 — Article taxonomy and navigation:** Organize articles by role and topic, including Getting Started, Properties & Units, Tenants & Leases, Rent & Payments, Maintenance & Operations, Account & Security, and Organization Administration. Role labels aid discovery but do not grant access to the described feature.
- **D287 — Search behavior:** Search published articles and FAQs by title, summary, body and tags in the selected language. Search is case-insensitive and tolerant of common spacing/diacritic variations where supported. Return concise title, summary, category and language; rank relevant title matches ahead of body matches. Search results obey publication and access rules.
- **D288 — Cross-language search:** When useful, allow a query in either supported language to find published articles in both languages, but label each result's language clearly. Do not claim full semantic translation or AI-powered search; use indexed text and curated tags/synonyms.
- **D289 — Contextual help:** Provide lightweight links to relevant articles from key workflows and empty/error states. Contextual links are discoverability aids only and never bypass authentication, role permissions or workflow validation.
- **D290 — Article feedback:** Add a simple optional “Was this helpful?” Yes/No response. Collect article/version, language, response and timestamp; do not require a comment or personal data. Limit duplicate submissions per user/article version where signed in and apply basic abuse controls for anonymous feedback.
- **D291 — Support escalation:** Every article offers a clear “Contact Support” path. Where the user is signed in, carry the article reference and current page context into the ticket draft only after user confirmation; never auto-submit a ticket or attach private page content. Apply D265–D281 ticket visibility rules.
- **D292 — Content administration:** Authorized platform Help Centre administrators/support leads may create, edit, preview, publish, unpublish and archive articles. Organization Owners/Admins cannot publish global Help Centre content in MVP. Article changes are versioned with author, reviewer/publisher, timestamps and change summary.
- **D293 — Publication and translation workflow:** Draft and preview content independently for each language. Publishing requires an authorized reviewer/publisher; editing a published version creates a new draft version and does not silently change the live article. Show translation status (Draft, Needs Translation, Ready, Published) and avoid advertising unavailable translations as published.
- **D294 — Article lifecycle and links:** Published articles have stable IDs and human-readable slugs. Unpublishing/archive removes the article from search/navigation while preserving historical version metadata. Retain a safe not-found/retired-article experience; do not expose draft or archived content to ordinary users.
- **D295 — Content accessibility and presentation:** Use responsive, accessible headings, lists, descriptive links, meaningful image alt text and readable step-by-step layouts. Images must be optimized and free of unnecessary personal data. Provide equivalent text for instructional images; avoid video dependency in MVP.
- **D296 — Usage analytics and privacy:** Capture aggregate article views, search terms, zero-result searches, language, feedback and contextual-help clicks to improve content. Minimize personal identifiers; restrict analytics to authorized platform administrators. Do not expose one organization's searches or usage to another organization.
- **D297 — Reliability and retention:** Search/index updates follow publication changes and are retry-safe. Distinguish no results, unavailable search and loading states. Preserve article versions and administrative audit history under platform retention/legal requirements; no arbitrary short auto-deletion of published knowledge or audit history.

These decisions complete E14-S04 for MVP planning and complete E14. They do not authorize application code, APIs, migrations or deployment.


## Privacy and Data Protection — D298–D316

- **D298 — Privacy by design and data minimization:** Collect and process only data needed for a defined rental-management, account, security, support or legal purpose. Each sensitive field/document category must have a documented purpose, authorized roles and retention basis. Do not collect credentials, payment secrets or unrelated personal details.
- **D299 — Transparent privacy information:** Provide an accessible Privacy Notice during account creation and from account settings, explaining data categories, purposes, sharing, retention, user choices and contact/request channels in supported app languages. Record the notice version and acknowledgement where appropriate; acknowledgement is not treated as blanket consent for unrelated processing.
- **D300 — Purpose and lawful basis:** Document the applicable purpose and lawful basis for each processing activity before production. Where consent is the required basis, obtain specific, informed, affirmative and revocable consent; do not bundle optional marketing/analytics consent with essential service terms. Do not infer consent from silence or continued use.
- **D301 — Privacy settings and optional processing:** Provide simple controls for optional communications and non-essential analytics where applicable. Essential account, security, tenancy and legally required service communications remain governed by their existing mandatory-notification rules. Changing an optional preference affects future processing/delivery and does not erase required historical records.
- **D302 — Sensitive data classification:** Classify identity/contact details, tenancy/lease records, financial/payment evidence, private documents, support tickets, authentication/security data and public-listing data by sensitivity. Apply stricter access, display, export, logging and retention controls to sensitive categories; do not place secrets in ordinary profile fields.
- **D303 — Access and least privilege:** Enforce organization, role, property, record, field and tenant-responsibility scope on every API, search, notification, export, report, attachment and offline response. Deny by default. UI hiding is not authorization. Recheck access at read/download/action time.
- **D304 — Data subject request intake:** Provide an authenticated privacy-request path for signed-in users to request access/correction/deletion or raise a privacy concern. Verify requester identity and scope before action. Visitor enquiry deletion remains governed by D27–D40; do not conflate it with account/tenancy requests.
- **D305 — Request review and fulfillment:** Route privacy requests to an authorized privacy/organization administrator or platform privacy support role according to data ownership and controller/processor responsibilities. Support approve, reject, clarify and partial fulfillment with reason, actor, timestamps and status history. No request automatically deletes data.
- **D306 — Correction and access copies:** Allow users to correct permitted profile/contact fields through normal verified workflows. For broader data access/export requests, generate a secure, scoped copy after identity and authorization review; exclude other tenants' data, internal notes, credentials, security secrets and legally restricted information.
- **D307 — Deletion, anonymization and retention exceptions:** When deletion is approved, delete or anonymize eligible data while preserving records required for legal, contractual, financial, security, dispute or audit purposes. Separate account deactivation from data erasure. Record categories retained and reasons; never silently erase append-only financial/audit history.
- **D308 — Retention schedule governance:** Define category-specific retention periods and legal holds before production with jurisdiction-specific review. MVP must support configurable retention metadata and authorized, auditable cleanup, but must not invent one universal expiry or silently delete records. Existing explicit retention decisions (for example notification/diagnostic retention) remain unchanged.
- **D309 — Secure deletion across copies:** Approved deletion/anonymization workflows must account for primary databases, object storage, search indexes, caches, exports and derived analytics. Backups are handled through the approved backup expiry/restore process; do not claim immediate erasure from immutable backups. Reapply deletion/anonymization after a restore where required and record completion.
- **D310 — Data portability and exports:** Provide a verified, authenticated, time-limited export of the requester's own eligible data where required/approved. Apply current permissions and exclude third-party, organization-confidential, internal-only and security-sensitive data. Use private storage, short-lived access, audit and configured expiry; no public permanent links.
- **D311 — Third-party sharing and processors:** Document external processors and data flows before production. Share only minimum necessary data under approved contracts/configuration; review location, access, security and deletion/return terms. Do not sell personal data or use rental data for unrelated advertising. Provider integrations remain replaceable behind abstractions where applicable.
- **D312 — Security safeguards:** Require TLS in transit, encryption at rest for production databases/object storage/backups where supported, secure secret management, password hashing using an appropriate modern password-hashing algorithm, short-lived verification/reset tokens and least-privilege service credentials. Never store plaintext passwords, OTPs, API keys, payment PINs or card security codes.
- **D313 — Logging and observability privacy:** Do not log passwords, OTPs, tokens, full payment credentials, private document contents or unnecessary personal data. Use redacted identifiers and safe error categories. Restrict log access, audit privileged access and apply a documented retention schedule separate from business records.
- **D314 — Incident and breach response readiness:** Define a production incident process for suspected unauthorized access, disclosure, loss or compromise: contain, preserve evidence, assess scope/impact, notify responsible parties and affected individuals/regulators when legally required, remediate and document. Do not promise automatic detection or notification before operational capability exists.
- **D315 — Privacy-safe product defaults:** Use generic lock-screen notification previews (D86), private object storage, no public receipt/report/document links, minimal analytics, explicit sharing controls and safe defaults for listing address disclosure. Mask sensitive fields in ordinary lists and require deliberate reveal where operationally necessary.
- **D316 — Privacy accountability and review:** Maintain a data inventory, purpose/retention register, processor register, access-control review and privacy-impact review for materially new sensitive processing. Assign an accountable platform privacy owner before production. Review legal compliance for target jurisdictions before launch; product decisions do not substitute for legal advice.

These decisions complete E15-S01 for MVP planning. Legal retention periods, controller/processor allocation and jurisdiction-specific compliance obligations remain production-readiness items requiring qualified review. No application code, API, migration or deployment is authorized by this planning decision.


## Backup and Recovery — E15-S02 completed (D317–D333)

- **D317 — Backup scope and consistency:** Back up the production MySQL data (including append-only financial and audit history), required database metadata, and private uploaded-file/object data. Coordinate database and object-storage backup points using a documented cutoff/manifest or provider-supported consistent snapshots; record versions/checksums so restored records can be matched to their files. Backups do not replace business-record retention or archival.
- **D318 — Database backup schedule:** Use at least one completed, validated full database backup every 24 hours. Where the selected production database supports it, enable incremental/log-based point-in-time recovery (PITR) and document its actual granularity and restore window. Do not assume PITR is available on free/development hosting. A failed or incomplete backup is not counted as a successful recovery point.
- **D319 — Uploaded-file protection:** Store durable uploads in private persistent object storage behind the provider-independent storage abstraction; enable versioning or equivalent recoverable object history and backup/replication where supported. Render ephemeral local disk must never be the sole copy. Coordinate object versions with database references and verify missing/orphaned-file handling during restore.
- **D320 — Provisional backup retention:** Use a provisional production baseline of daily recovery points for 7 days, weekly points for 4 weeks and monthly points for 6 months, subject to provider capability, cost review, legal obligations and approved data-category retention. Final production retention must be explicitly approved before launch. Backup retention is independent of business-record retention and must not shorten it.
- **D321 — Encryption and key separation:** Encrypt backups and object versions at rest using provider-managed or organization-controlled keys where available, and protect transfer channels with TLS. Keep key-management/recovery procedures separate from backup artifacts; never commit keys, credentials or secrets to the repository or include plaintext secrets in backup manifests.
- **D322 — Restricted backup access:** Restrict backup creation, listing, download, deletion, key use and restore to designated operational/security roles using least-privilege, separate service identities and separate backup credentials/accounts/projects where supported. Audit privileged actions and deny ordinary organization users and tenants direct backup access.
- **D323 — Integrity verification:** Maintain a backup catalogue with artifact identity, source, scope, creation/completion time, retention expiry, encryption/key reference, size and integrity checksum. Verify artifact readability and checksums after creation and periodically; mark failed, partial or unverifiable artifacts unusable and preserve diagnostic evidence without exposing sensitive data.
- **D324 — Backup monitoring:** Monitor backup freshness, job completion, storage capacity, verification failures and retention cleanup. Alert designated operators when a required recovery point is late, failed or unverifiable; retry safely and avoid duplicate/corrupt artifacts. Do not present a backup as healthy solely because a job was queued.
- **D325 — Provisional recovery objectives:** For MVP planning, target a maximum 24-hour Recovery Point Objective (RPO) and an 8-hour Recovery Time Objective (RTO) for a recoverable production incident. These are planning targets, not an availability guarantee or contractual SLA. Validate them with the selected provider, measured restore tests, business impact and production cost review before launch. PITR may improve RPO only where actually configured and tested.
- **D326 — Controlled restore procedure:** Require an authorized incident/recovery decision, documented incident scope and selected recovery point. Restore first into an isolated environment; validate database integrity, schema/migration compatibility, file references/checksums, tenant isolation, financial totals and security configuration. Apply required security fixes and D309 deletion/anonymization replay before reopening access. Production cutover requires explicit operator approval and a recorded outcome.
- **D327 — Restore testing:** Perform a documented restore test at least monthly against a representative database backup and sample associated files; conduct a broader recovery exercise at least quarterly before production readiness sign-off. Record duration, achieved RPO/RTO, integrity checks, failures and corrective actions. A backup without a successful restore test is not considered proven recoverable.
- **D328 — Deletion and privacy after restore:** Treat restored backups as potentially containing data deleted or anonymized after the backup point. Reapply the authoritative deletion/anonymization ledger or equivalent verified deletion events across the database, object storage, search indexes, caches and derived stores before normal access, consistent with D309. Immutable backup copies expire under their lifecycle; do not claim immediate erasure from them.
- **D329 — Recovery mode:** MVP recovery is controlled and operator-led; no automatic cross-region failover, active-active architecture or automatic destructive rollback. Keep services in maintenance/read-only mode where needed during recovery, communicate status through approved channels and preserve an incident/recovery audit trail.
- **D330 — Configuration and secrets recovery:** Document version-controlled infrastructure/application configuration and environment reconstruction steps. Back up only non-secret configuration required for recovery; restore secrets through the approved secret manager or controlled rotation/re-issuance process. Never put credentials, signing keys, tokens or encryption key material in source control or ordinary backup archives.
- **D331 — Recovery records:** The logical design should support backup artifacts/jobs, verification results, retention/expiry metadata, restore jobs, restore checkpoints and immutable recovery audit events. Capture actor/service identity, source recovery point, target environment, start/end time, result, validation summary and approvals. Do not store sensitive payloads in operational logs.
- **D332 — Development data:** Use synthetic or appropriately anonymized data in development and test environments wherever practical. Do not copy production personal/financial documents into development backups by default; any exceptional approved copy must be minimized, access-restricted, encrypted and time-limited.
- **D333 — Retention, legal holds and lifecycle:** Apply backup expiry through a controlled, auditable lifecycle that respects legal holds and applicable obligations. Privacy requests and business-record retention decisions remain governed by D298–D316 and relevant record policies; backup expiry does not authorize deletion of required business records, and business-record retention does not justify indefinite backup retention. Define jurisdiction-specific schedules and exceptions before production.

These decisions establish provider-independent backup/recovery behavior for MVP planning. Exact provider capabilities, costs, legally required retention, and measured production RPO/RTO remain production-readiness decisions. Documentation only; no application code, infrastructure, backup job, migration or deployment is created by this approval.


## Offline Mobile Support — E15-S03 completed (D334–D350)

- **D334 — MVP offline approach:** Provide a limited, secure, mobile-first offline mode for previously synchronized work. Offline support is a convenience for temporary connectivity loss, not a second source of truth or a promise of complete app functionality.
- **D335 — Offline read scope:** Cache only the minimum authorized operational data needed for assigned work: assigned properties/units, relevant task and maintenance summaries, and applicable inspection/checklist content. Tenant identity/contact data, financial details, private documents and unrelated organization records are excluded by default. Any later expansion requires a separate privacy and permission review.
- **D336 — Offline write scope:** Allow local drafts and queued submissions for low-risk operational workflows only, initially maintenance request drafts/updates, inspection checklist responses and operational task notes/completion. Clearly distinguish locally saved work from server-confirmed records. Do not promise that an offline submission is accepted until the server confirms it.
- **D337 — Online-only operations:** Require connectivity for authentication, MFA/verification, organization/role changes, invitations, user/role/permission administration, lease creation/activation/amendment/termination, rent schedules, payments, allocations, credits, refunds, waivers/write-offs, financial approvals, report exports, privacy requests and other security- or finance-sensitive actions. Never queue a financial or authorization-changing operation for later execution.
- **D338 — Authentication and local unlock:** Offline access is available only after a successful online sign-in and initial authorized sync on that device. Require the device's supported secure local authentication (OS biometric/device credential) to reopen protected cached data; local unlock is not a server login, MFA substitute or permission grant. Re-authenticate online when required by token/session policy.
- **D339 — Local data protection:** Store offline cache and queued payloads in an encrypted app-private database/storage area using Android Keystore/iOS Keychain-backed key protection where available. Exclude offline data from consumer cloud/device backups where supported. Never place cached records or tokens in logs, notifications, shared storage or unprotected files.
- **D340 — Cache freshness:** Mark every cached dataset with last successful sync time. Permit offline access to cached operational data for up to 7 days after its last successful authorization/sync; after that, require reconnection and successful refresh before showing cached records. Do not silently extend freshness. Pending unsynced user work is preserved encrypted and clearly flagged rather than silently discarded when the read cache expires.
- **D341 — Organization and assignment isolation:** Partition local data and pending operations by authenticated user and organization. Cache only records and fields the server authorized for that user at sync time. Never expose one organization's cache while another is active; organization switching and first-time access to an unsynced organization require online authorization.
- **D342 — Queued operation safety:** Give every queued operation a stable client-generated idempotency identifier, record type, target, base version, creation time and dependency/order metadata. The server rechecks current identity, organization, permissions, record state and business rules at sync time; retries must not duplicate submissions.
- **D343 — Conflict handling:** The server remains authoritative. Automatically accept only safe non-conflicting changes to explicitly offline-enabled fields. If the server record changed, access was revoked, or a business rule now fails, preserve the user's draft and present a clear conflict/review state; never silently overwrite newer server data. Financial, lease and permission conflicts are not merged offline because those operations are online-only.
- **D344 — Synchronization behavior:** Sync queued work when connectivity returns and on user-requested refresh, using bounded retries with backoff and resumable progress. Network availability indicators are advisory; each request must handle actual connection failure. Sync in dependency order, deduplicate repeated attempts and show per-item pending, syncing, synced, needs-attention or failed state.
- **D345 — Offline attachments:** Permit only explicitly supported, bounded photo/file attachments for offline-enabled maintenance/inspection workflows. Keep them encrypted in app-private storage until upload succeeds; validate type/size and server authorization on upload. Do not support offline video uploads or unrestricted bulk media in MVP. Preserve the draft if upload fails and show retry status.
- **D346 — Offline user experience:** Show a persistent but unobtrusive offline/stale-data indicator, last-sync timestamp and pending-work count. Label local drafts as “Saved on this device — not yet synced.” Provide manual retry and item-level error explanation; never show a queued item as completed/confirmed until server acknowledgement.
- **D347 — Permission changes and revocation:** Every sync request and online resume revalidates current permissions and record access. If access has been revoked, block further viewing/sync of affected data, mark queued changes as blocked for review and clear unauthorized cached records when online. A device offline cannot receive immediate remote revocation; disclose this limitation and minimize cache scope/freshness accordingly.
- **D348 — Logout and account switching:** Before logout, account removal or organization/device reset, warn about pending unsynced work and require sync or explicit discard where possible. Never silently delete pending work. On confirmed logout/account removal, clear that user's cached sensitive data and local keys; isolate any explicitly retained unsynced draft only if the user chooses a safe export/recovery path. Do not expose one user's data to another account on the same device.
- **D349 — Audit and timestamps:** Preserve the client action time, device-generated operation ID and server receipt/commit time separately. Client timestamps are informational and untrusted; server time determines authoritative audit ordering and business effects. Record sync acceptance/rejection and conflict outcomes with actor and organization context.
- **D350 — MVP boundaries and testing:** Support temporary offline operation for selected screens/workflows, not full offline navigation or complete local replicas. Test airplane mode, intermittent/slow networks, app termination/restart, expired cache, token/session expiry, account switching, revoked permissions, duplicate retries, concurrent edits, failed attachment uploads and recovery after sync. Offline support must not weaken server authorization or data integrity.

These decisions define a constrained offline mode for the Expo Android/iOS apps. Broader offline access, financial/lease mutations, background bulk synchronization and full conflict-free multi-device editing remain out of MVP scope. Documentation only; no app code, local database, API, migration or deployment is authorized by these decisions.


## Application Security and Access Protection — confirmed decisions D351–D368

- **D351 — Password storage:** Store passwords only as salted, adaptive password hashes using Argon2id with parameters reviewed for the deployment environment. Never store or log plaintext passwords; any legacy hash migration must occur after successful authentication.
- **D352 — Authentication abuse protection:** Apply progressive rate limits and risk-aware delays to login, verification, OTP, password-reset and invitation-acceptance endpoints. Use generic responses that do not reveal whether an account exists. Avoid permanent automatic lockouts that enable denial of service; provide a safe recovery path.
- **D353 — Session and token lifecycle:** Use short-lived access tokens and rotating refresh tokens. Store refresh-token verifiers securely server-side, detect refresh-token reuse, revoke the affected token family, and support server-side session revocation. Logout revokes the current session; password reset, confirmed account compromise and authorized security action revoke all sessions. Never place tokens in URLs or logs.
- **D354 — MFA policy:** Retain the existing master MFA switch and separate email/mobile MFA configuration. Organization Owners can require MFA for privileged organization roles through organization policy; platform administrative accounts require MFA. MFA policy never grants permissions and is enforced server-side. Provide a controlled recovery process without silent MFA bypass.
- **D355 — OTP safeguards:** Email/mobile verification and MFA OTPs are cryptographically unpredictable, purpose-bound, single-use, expire after five minutes, and have bounded issue/resend/verification attempts with rate limits. Invalidate superseded or consumed codes; never log or expose OTP values.
- **D356 — Password recovery:** Password-reset tokens are high-entropy, single-use, purpose-bound and expire after 30 minutes. Responses do not disclose account existence. Successful reset invalidates outstanding reset tokens and revokes all active sessions; notify the account through verified channels.
- **D357 — Authorization model:** Deny by default. Every API and background operation enforces active organization, role/capability, record/property assignment, relationship and field-level permissions on the server. Recheck authorization on every read, mutation, search, export, notification destination, offline sync and file download; UI hiding is not a security boundary.
- **D358 — Tenant isolation:** All organization-owned data access is organization-scoped and protected against insecure direct object references (IDOR). Never trust client-supplied organization, tenant, property, role or owner identifiers without validating the authenticated relationship. Cross-organization access is denied and security-tested.
- **D359 — API input and data safety:** Validate and normalize all request parameters, bodies, headers and uploaded metadata against explicit schemas; enforce type, length, range and allowlist constraints. Use parameterized ORM/database operations, safe output encoding and generic production errors. Do not expose stack traces, secrets or internal implementation details.
- **D360 — Browser/API transport protections:** Enforce HTTPS/TLS in production, strict allowed-origin CORS, secure security headers (including CSP where compatible, HSTS, frame restrictions and content-type protections), and appropriate cookie attributes. If browser authentication uses cookies, apply CSRF protection to state-changing requests. Do not enable wildcard credentialed CORS.
- **D361 — Request and abuse limits:** Bound request body sizes, upload sizes, pagination, query complexity and execution time. Apply endpoint-specific rate limits and throttling to sensitive and resource-intensive operations; return safe retry guidance without leaking internal limits or service details.
- **D362 — File security:** Keep uploads private by default. Validate allowed extensions and actual file content/MIME, size and ownership; generate storage names; quarantine and scan where scanning is available; reject unsafe or mismatched files. Every preview/download checks current authorization. Any temporary download URL is short-lived and scoped to one object/action; no public permanent file URLs.
- **D363 — Secrets and cryptographic material:** Keep secrets out of source control, client bundles, logs and ordinary configuration files. Use deployment secret storage/environment injection with least privilege and rotation; separate production credentials from development. Never expose server secrets in web/mobile apps.
- **D364 — Security event logging:** Record security-relevant outcomes such as authentication failures, MFA/recovery changes, session revocations, authorization denials, privileged role changes and suspicious access patterns. Logs are access-restricted, append-oriented and retained under an explicit policy; redact passwords, OTPs, tokens, private document contents and unnecessary personal data.
- **D365 — Dependency and build hygiene:** Pin/review dependency updates, monitor known vulnerabilities, run automated dependency and secret scanning in CI, and remediate critical/high issues before production release or document an approved exception with owner and expiry. Keep build/deploy credentials least-privileged.
- **D366 — Security verification gates:** Add automated authentication, authorization, tenant-isolation, IDOR, session, upload and privacy regression tests. Before production, perform a security review and appropriate penetration/DAST assessment of the deployed application/API; track findings to remediation or formally accepted risk. A scan is not a certification.
- **D367 — Sensitive-action reauthentication:** Require recent authentication or MFA step-up for high-risk account/security changes and privileged operations where appropriate (for example changing MFA/recovery channels, changing privileged membership, or revoking security controls). Reauthentication does not bypass normal role/approval rules; record actor, time and outcome.
- **D368 — Mobile credential storage:** Store authentication credentials only in OS-backed secure storage (Android Keystore/iOS Keychain via supported secure-storage APIs); never use AsyncStorage or ordinary app preferences for tokens/secrets. Keep the offline cache governed by D339. Certificate pinning is deferred unless a later threat review justifies its operational complexity.

These are MVP security requirements and implementation gates, not a claim of certification or legal compliance. Provider-specific controls, exact operational thresholds and production security ownership must be verified before launch. Documentation only; no application code, infrastructure or security testing was implemented by this decision update.

## Application Monitoring and Operational Observability — confirmed decisions D369–D386

- **D369 — Structured operational logs:** Emit structured, timestamped logs with service/environment, severity, event name and correlation identifiers. Keep logs useful for diagnosis while redacting credentials, tokens, OTPs, payment secrets, private documents and unnecessary personal/tenant data.
- **D370 — Core service metrics:** Collect service-level request volume, latency, error rates, resource saturation, database health, storage capacity, background-job queue depth/age/failures, notification delivery outcomes, import/export progress and backup freshness. Keep operational metrics separate from financial/business reporting.
- **D371 — Distributed tracing:** Use trace/request/job correlation across API, database and background processing where supported. Sample traces with bounded overhead; do not record request bodies, credentials, payment details or private file contents.
- **D372 — Health endpoints:** Provide separate liveness and readiness checks for deploy/orchestration use. Readiness checks only essential dependencies; responses expose no credentials, internal topology, database details or sensitive configuration. Restrict detailed diagnostics to authorized operators.
- **D373 — Availability and synthetic checks:** Monitor public application/API reachability and critical sign-in/health paths from an external probe. A probe must not use real tenant accounts or mutate business data; alert only after repeated failures to reduce transient-noise alerts.
- **D374 — Alert coverage and severity:** Alert operators on sustained availability/error/latency degradation, database/resource exhaustion, queue backlog or stalled jobs, failed notification dispatch patterns, storage pressure, stale/failed backups and security-critical operational signals. Classify actionable alerts by severity and include service, environment, time window and runbook reference.
- **D375 — Initial alert thresholds:** Use conservative provisional thresholds (for example, repeated failed probes over five minutes, sustained elevated error/latency over a rolling window, and queue age beyond its expected processing window). Tune thresholds from measured baseline before production; thresholds are operational defaults, not uptime guarantees or customer SLAs.
- **D376 — Operator dashboards:** Provide restricted platform-operations dashboards for service availability, request latency/errors, resource/database health, queue/job state, storage, notification delivery and backup/restore health. Dashboards show trends and safe operational metadata, not tenant-level financial or personal details.
- **D377 — Error tracking:** Capture application exceptions with sanitized stack/context, release/environment and correlation ID. Scrub sensitive fields before transmission; restrict error-tracker access and source maps to authorized engineering operators. Never include full request payloads or secrets.
- **D378 — Background job observability:** Track queued/running/succeeded/failed/retrying states, age, attempts and safe failure codes for imports, exports, notifications, cleanup, backup and other jobs. Retries are bounded/idempotent; exhausted or stuck jobs alert operators and remain inspectable rather than silently disappearing.
- **D379 — Retention baseline:** Retain operational logs and detailed traces for 30 days by default; retain aggregated, non-identifying service metrics for 13 months to support trend analysis. Security/audit records, financial records and business data follow their separately approved retention rules, not this observability schedule. Production legal/privacy review may shorten or adjust these periods.
- **D380 — Alert delivery and noise control:** Deduplicate/group repeated alerts, apply cooldowns and maintenance windows, and route by severity to designated operators. Alerts must be actionable, avoid sensitive payloads and link to a runbook or investigation view. Acknowledgement does not resolve an incident.
- **D381 — Incident linkage:** Operational alerts feed the incident response process in D314. Record incident start/impact, owner, actions, recovery and follow-up; preserve relevant evidence while limiting access. Monitoring does not guarantee detection of every incident.
- **D382 — Dependency monitoring:** Monitor essential database, object storage, email/SMS/push providers and other configured dependencies for availability, latency and failure rates. Distinguish provider outage from application failure; avoid exposing provider credentials or customer payloads.
- **D383 — Cost and cardinality controls:** Bound metric labels, log volume, trace sampling and retention to prevent unbounded observability cost. Do not use tenant IDs, user IDs, emails, phone numbers or arbitrary request values as high-cardinality metric labels.
- **D384 — Operational access:** Observability consoles and detailed logs are limited to authorized platform operations/engineering personnel. Organization users do not receive platform-wide telemetry; organization-scoped operational status may be shown only when it is useful and does not expose other organizations.
- **D385 — Product analytics separation:** MVP operational observability is for reliability, diagnosis and security. Behavioral/product analytics, session replay, advertising analytics and cross-site tracking are not included by default; any future analytics requires separate privacy review and controls.
- **D386 — Public status page:** A public incident/status page is deferred post-MVP. MVP uses internal operator dashboards and approved customer communication channels; do not expose internal service topology or incident diagnostics publicly.

These decisions define an operational baseline, not an uptime SLA or certification. Provider-specific monitoring capability, on-call ownership, alert thresholds and final retention must be validated before production. Documentation only; no monitoring service, dashboards, alerts or instrumentation were implemented by this decision update.

## E15-S06 — Deployment, Release and Environment Management (D387–D404)

- **D387 — Environment separation:** Maintain distinct local, development, staging and production environments. Isolate databases, storage, queues, integrations, credentials and access. Production data is not copied into development by default; use synthetic/anonymized data under D332.
- **D388 — Configuration validation:** Keep safe non-secret configuration explicit and version-controlled. Validate typed configuration at startup; missing/invalid required production settings prevent startup. Never silently fall back to development credentials, URLs or insecure defaults.
- **D389 — Secret management:** Inject secrets through protected deployment secret storage, with environment separation, least privilege and rotation. Never commit secrets or embed them in client bundles, artifacts or logs; preserve D330/D363.
- **D390 — Immutable artifacts:** Build versioned web/backend artifacts once in CI, identify by commit/release and checksum, and promote the same artifact through staging to production. Pin dependency resolution and retain release metadata.
- **D391 — Protected release source:** Protect the base branch; changes enter through reviewed PRs and required checks. Deploy only approved identifiable commits/tags. Direct base-branch pushes are not the release workflow.
- **D392 — CI gates:** Run relevant lint, type, unit, integration, build, API-contract, security, dependency and secret checks. Block on required-check failure; exceptions need documented approval, owner and expiry.
- **D393 — Staging first:** Deploy candidates to isolated staging; run smoke tests and critical workflow checks before production eligibility. Staging must not send real tenant communications or mutate production records.
- **D394 — Production approval:** Require explicit human approval and a least-privilege deployment identity for production. No unattended automatic production promotion in MVP.
- **D395 — Safe deployment:** Use readiness checks before routing traffic and drain in-flight requests/jobs where supported. Deploy web/API/workers in a compatible order. Success requires post-deploy health and smoke checks.
- **D396 — Migration compatibility:** Use ordered, versioned expand–migrate–contract migrations. Prefer additive backward-compatible changes; run bounded/retry-safe backfills; remove obsolete schema only in a later release after verification.
- **D397 — Migration recovery:** Review migration impact, locks, duration and recovery steps. Verify a recovery point before material production migrations. Never assume destructive/data migration rollback is safe; prefer forward fixes or controlled D326 recovery.
- **D398 — Application rollback:** Retain the prior known-good immutable artifact. Roll back only if compatible with current schema and persisted data. Otherwise use a forward fix or approved recovery; do not discard valid customer writes.
- **D399 — Rollout strategy:** MVP uses controlled low-risk deployments with health verification and stop/rollback capability. Provider-specific rolling/blue-green/canary strategies may be used if available, but no provider/topology is selected.
- **D400 — Feature flags:** Server-controlled flags may stage/disable eligible features but never grant authorization, bypass approvals or change financial records. Record owner, purpose, default and removal plan.
- **D401 — API/client compatibility:** Preserve /api/v1 compatibility for supported clients. Backend releases tolerate supported older mobile versions. Breaking changes require version/deprecation planning and compatibility checks.
- **D402 — Mobile release separation:** Android/iOS releases are separately versioned, signed and distributed through approved store channels, with internal testing and staged rollout. Protect signing credentials. Expo development builds remain; EAS is not mandated.
- **D403 — OTA compatibility:** OTA JS/assets updates, if adopted, must match installed native runtime/modules and backend contract and comply with store rules. Native changes require a new signed store build; OTA must not bypass review.
- **D404 — Release records:** Record version, commit/artifact identity, environment, migrations, approver/operator, timestamps, smoke result and rollback/incident references. Publish concise user-facing release notes without secrets or sensitive operations detail.

This is a provider-independent MVP release baseline, not a selected hosting architecture, uptime SLA or production authorization. Hosting/CI provider, infrastructure-as-code, signing custody, approval roster, migration windows and on-call ownership remain production-readiness decisions. Documentation only; no pipeline, infrastructure, release automation or application code was implemented.

## E15-S07 — Production Readiness and Launch Governance (D405–D424)

- **D405 — Evidence-based launch checklist:** Maintain a versioned production-readiness checklist with each gate marked Not Started, In Progress, Blocked, Verified or Accepted Exception. A gate is Verified only when evidence, verifier, date and release/environment are recorded. An exception requires named approver, rationale, mitigation, expiry and follow-up; critical security/data/recovery gates cannot be waived by routine release approval.
- **D406 — Named operational ownership:** Before production, assign accountable owners and backups for product/business decisions, platform operations, security/privacy, database/backup recovery, customer support, incident coordination and mobile releases. Document escalation contacts and coverage expectations; do not assume an on-call service exists until staffed.
- **D407 — Production service and dependency inventory:** Record production services, data stores, queues, storage, domains/certificates, email/SMS/push providers, app stores and external processors; identify owner, purpose, environment, criticality, access path, support route and recovery dependency. Keep inventory current as providers change.
- **D408 — Domain, transport and delivery verification:** Verify production DNS, TLS certificates/renewal, secure redirects, CORS/origin policy, email sender/domain authentication and delivery, SMS sender/provider configuration and push credentials. Test delivery and failure paths using controlled accounts; do not use real tenant data in test messages.
- **D409 — Production configuration and access review:** Verify required environment configuration, secret injection/rotation, least-privilege service identities, admin/MFA enforcement, repository/environment protection and removal of default/test credentials. Confirm no development endpoints, debug modes or test accounts are exposed.
- **D410 — Security release gate:** Complete threat/risk review and applicable automated security checks; resolve critical/high findings or document an explicitly approved, time-bounded exception with compensating controls. Verify authorization/tenant isolation/IDOR, session/MFA, upload/download, secrets/log redaction and dependency controls. Scans do not constitute certification or guarantee absence of vulnerabilities.
- **D411 — Privacy and legal readiness:** Review privacy notice, terms, consent/preferences where applicable, data inventory, lawful-purpose/retention register, processor agreements/data flows, privacy request handling and deletion/backup replay behavior. Obtain jurisdiction-specific legal review for operating markets and applicable housing, tenancy, consumer, privacy, tax and electronic-record obligations; product decisions do not replace legal advice.
- **D412 — Data migration and launch integrity:** Rehearse production-like migration on representative sanitized data; verify schema version, row counts/reconciliation, tenant/org isolation, critical indexes/constraints and rollback/forward-fix procedure. Production migration requires an approved recovery point and named operator; stop on unexplained discrepancy.
- **D413 — Backup and restore acceptance:** Verify recent successful encrypted backups, artifact integrity, access controls, retention/legal holds and documented restore evidence. Complete the required restore exercises under D327 and demonstrate deletion replay under D328 before production approval. Unverified backup status is a launch blocker.
- **D414 — Performance and capacity validation:** Run representative load/concurrency and soak tests for critical workflows and background jobs; validate database connection/limits, storage capacity, queue behavior, rate limits and resource headroom. Set thresholds from observed measurements and document expected capacity/known limits; do not claim a capacity/SLA not tested.
- **D415 — Critical workflow acceptance:** Execute role-based end-to-end acceptance for sign-in/MFA/recovery, organization switching and isolation, property/unit setup, invitations, lease drafts, rent schedule/recorded payments, maintenance, notifications, reports/import/export and privacy/support flows as applicable. Verify shared/split tenant visibility, financial totals and audit evidence against approved decisions.
- **D416 — Accessibility and localization acceptance:** Verify supported responsive layouts, keyboard and screen-reader essentials, contrast/touch targets, accessible report/chart alternatives and English/Telugu content/fallback behavior on supported web/mobile devices. Record known issues and block launch for issues preventing safe completion of critical tasks.
- **D417 — Support and customer communications readiness:** Publish the MVP Help Centre content, support contact and ticket routing; train support handlers on roles, privacy boundaries, ticket visibility, escalation and known limitations. Prepare approved maintenance/outage/customer communication templates and response ownership. Do not promise response times or SLAs that are not staffed and approved.
- **D418 — Incident and security response readiness:** Validate incident roles, severity/escalation, containment, evidence preservation, communications, recovery and post-incident review under D314/D381. Include security/privacy incident paths and applicable notification assessment. Run a tabletop exercise before production; do not imply automatic detection or legal notification without assessment.
- **D419 — Monitoring and alert acceptance:** Verify production telemetry arrives, dashboards are access-restricted, critical alerts route to a monitored owner, deduplication/cooldown works, runbooks are actionable and backup/job/dependency signals are visible. Test alert delivery; an alert that nobody owns is not operationally ready.
- **D420 — Release candidate freeze and go/no-go:** Identify exact release commit/artifact, mobile builds, migrations, enabled flags and release notes. Run final staging smoke/regression tests. A named release authority records Go/No-Go with evidence and unresolved risks; any material change after approval triggers impact review and renewed approval.
- **D421 — Controlled initial rollout:** Begin with a limited invited pilot or controlled cohort, monitor critical workflows and support/incident signals, then expand in planned stages only after explicit review. Define cohort, duration, success criteria, stop conditions and decision owner before starting; do not expose unapproved public self-registration.
- **D422 — Rollout stop and rollback triggers:** Predefine actionable triggers such as confirmed tenant data exposure/isolation failure, financial ledger corruption, authentication compromise, sustained critical service failure, unsafe migration discrepancy or inability to recover. Stop expansion immediately; disable affected feature only where safe; use D398 rollback compatibility and D326 recovery process. Preserve valid customer writes and evidence.
- **D423 — Launch decision and acceptance record:** Production launch requires explicit sign-off from accountable product/business, engineering/operations, security/privacy and support owners, with legal review where applicable. Record scope, environment, release identity, evidence, residual risks/exceptions, approvers and timestamp. No single checklist completion automatically authorizes launch.
- **D424 — Post-launch stabilization and review:** Maintain a defined stabilization period with heightened monitoring, support triage and daily review of incidents, errors, queues, backups and customer-impacting issues. Close or assign findings with owners/dates; conduct a launch retrospective and update decisions/backlog. Do not declare stable solely because deployment completed.

These are production-readiness gates and governance requirements, not evidence that the app is currently production-ready. Actual owners, provider capabilities, legal approvals, measured capacity, successful restore/test evidence, release sign-off and launch date must be established before launch. Documentation only; no production deployment or readiness test was performed by this decision update.


## E15-S08 — MVP Final Review and Documentation Gap Closure (D425–D432)

**Review outcome:** The approved MVP decisions through D424 have been reconciled against the product scope, implementation backlog, role/permission matrix, conceptual database design, UI/UX specification and wireframes. This review corrects stale approval notes and establishes traceability rules; it does not reopen approved policy or authorize application code.

- **D425 — Document authority and conflict resolution:** The decision register is the authoritative record of approved product decisions and explicit deferrals. Product Scope defines the MVP boundary; the Implementation Backlog translates it into epics and acceptance criteria; the Role/Permission Matrix governs access; Database Design remains conceptual until implementation design; UI/UX and wireframes define interaction presentation. If documents conflict, pause the affected requirement and reconcile against the approved decision and restrictive privacy/authorization rule before implementation.
- **D426 — Decision status vocabulary:** Classify requirements as Confirmed MVP, Deferred/Post-MVP, Open Blocking Decision, or Production-readiness Dependency. A deferred feature is not an MVP requirement; a production dependency is not an unresolved product preference; silence is never approval.
- **D427 — Superseded-note maintenance:** When a later approved decision resolves an earlier open question, update the earlier note to identify the superseding decision rather than leaving contradictory “pending approval” wording. Preserve the historical context and decision IDs; do not erase the approval trail.
- **D428 — Traceability before implementation:** Each implementation epic/story must link applicable decision IDs, role/permission constraints, data implications and testable acceptance criteria. Missing or contradictory traceability blocks only the affected story/epic until clarified; it does not silently broaden scope.
- **D429 — Localized blocking:** An unresolved major business, financial, privacy, security or authorization rule blocks implementation of the affected workflow. Unrelated, fully specified MVP work may proceed only after separate explicit implementation approval and dependency review.
- **D430 — Production evidence remains separate:** Product documentation, conceptual designs and a completed checklist do not prove configuration, security, legal compliance, restore capability, performance, app-store acceptance or production readiness. E15-S07 evidence and sign-offs must be collected against an exact release/environment before Go/No-Go.
- **D431 — Approval boundary:** Approval of recommendations in this documentation workflow confirms product/planning decisions only. It does not authorize application code, database migrations, infrastructure changes, provider selection, production deployment or merging the pull request.
- **D432 — Review baseline and change control:** Treat this reconciled documentation set as the current MVP planning baseline once the PR is reviewed and merged by the user. Future scope changes must identify affected decision IDs, epics, permissions, data model, UX, tests and migration/recovery implications; record explicit approval before changing the baseline.

**Confirmed review findings**
- Lease/date/deposit rules are approved in D138–D142; rent collection and historical-balance controls are approved in D143–D197.
- Data import, bulk operations, support tickets and bilingual Help Centre are approved in D236–D297.
- Privacy, backup/recovery, offline mobile, security, observability, deployment and launch governance are documented in D298–D424.
- D70 and D85 remain deliberate post-MVP deferrals. Other post-MVP features and provider/legal/staffing/operational choices remain explicitly deferred or production-readiness dependencies; they are not silently treated as approved implementation scope.
- No application code, schema migration, test suite, infrastructure, provider configuration or production readiness evidence was created by this review.
