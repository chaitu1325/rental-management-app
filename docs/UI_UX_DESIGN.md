# UI/UX Design Specification

**Status:** Proposed design baseline for product-owner review. This document defines experience structure and screen behavior; it is not a final visual brand approval and does not authorize application implementation.

## 1. Design goals and principles

1. **Role-first, not role-fragmented:** one product experience with navigation and actions derived from active organization, role, property assignments and record relationship.
2. **Clear organization context:** the active organization is always visible. Switching organizations must not silently retain stale data, filters or permissions from the previous organization.
3. **Operational clarity:** prioritize what needs attention today—rent follow-ups, expiring leases, maintenance, inspections and tasks—without hiding portfolio context.
4. **Progressive disclosure:** show essential information first; put advanced filters, sensitive details and infrequent actions behind deliberate expansion.
5. **Consistent cross-platform language:** web, Android and iOS share terminology, status colors, data hierarchy and interaction patterns while respecting platform conventions.
6. **Accessible by default:** target WCAG 2.2 AA, keyboard and screen-reader support, scalable text and adequate touch targets.
7. **Safe financial and tenant experiences:** make amounts, balances, allocations, dates and record ownership explicit; never imply that recording a payment is the same as collecting money.
8. **Responsive and resilient:** support desktop workflows, compact tablet layouts and mobile field work, including limited offline drafts.

## 2. Experience architecture and global navigation

### 2.1 Shared application shell

**Web shell**
- Owner/Admin desktop navigation uses a left sidebar with expandable/collapsible groups for Properties, People, Leasing, Operations, Insights and Administration. Keep frequently used destinations easy to reach. Users may collapse the sidebar; icon-only mode must retain accessible names and clear focus/tooltips.
- Navigation groups and items are role-, organization- and permission-aware. Property Manager and Staff receive tailored subsets; hidden navigation is not an authorization boundary and all access is enforced server-side.
- Top bar: active organization switcher, global search, contextual help, notifications, language preference and account menu.
- Main content: page title, concise description, primary action, breadcrumbs where hierarchy is meaningful, then content.
- Optional right-side detail panel for quick view/edit flows where it does not compromise the main workspace.
- Avoid nested scroll regions. Prefer one primary page scroll; use internal scrolling only for bounded dialogs/panels with clear height and focus behavior.

**Mobile shell**
- Bottom navigation with five role-aware destinations: Home, Properties/Work, Tasks, Messages, Account. Labels and destinations may adapt to role; tenants receive Home, My tenancy, Requests, Messages and Account.
- Organization switcher is accessible from the top app bar/account area and remains visible when multiple organizations are available.
- Use stacked screens, native back behavior, bottom sheets for short contextual actions and full-screen forms for complex workflows.
- Keep high-frequency actions reachable one-handed; do not place destructive actions beside primary actions.

**Global context**
- Active organization name/type and role are visible in the app shell.
- When users have one organization, the switcher may be visually compact but the organization context remains discoverable.
- Changing organization clears organization-scoped search results, filters, selected records and cached screen state; re-fetch permissions before displaying the destination.
- Property Manager and Staff views make assigned-property scope clear.
- Tenant views use tenant-friendly terms and never expose organization portfolio navigation.
- For a shared-rent lease, every tenant party sees the full lease-level total due, total paid and outstanding balance, clearly labelled as shared. Do not substitute the tenant's individual contribution for the shared balance. Shared-rent payment history visible to lease parties includes the payer's name, but not private payment references or unrelated personal details.
- For split-rent leases, tenants see payer identity only on their own transactions; D02 continues to restrict other tenants' individual transactions.

### 2.2 Proposed web navigation by role

| Area | Owner / Admin | Property Manager | Staff | Tenant | Platform Super Admin |
|---|---|---|---|---|---|
| Home | Portfolio dashboard | Assigned portfolio dashboard | My work | Tenant home | Platform overview |
| Properties | Properties, buildings, units | Assigned properties/units | Assigned work locations (limited) | My current/past unit | Not a default area |
| People | Tenants, members, invitations | Tenants for assigned properties | Limited operational contacts | My profile / lease parties | Organization contacts (limited) |
| Leasing | Leases, templates, rent, deposits | Assigned leases and rent follow-up | Only delegated tasks | My lease, rent, deposits | Not a default area |
| Operations | Maintenance, inspections, inventory, utilities, expenses, vendors | Assigned property operations | Assigned maintenance/tasks/inspections | My requests and shared inspections | Not a default area |
| Leasing funnel | Enquiries, listings, public discovery settings | Assigned enquiries/listings | Assigned follow-ups only | Public discovery outside authenticated tenant portal | Listing reports/moderation |
| Work | Tasks, calendar, communication | Assigned tasks/calendar/messages | My tasks/calendar/messages | Appointments/messages | Support queue |
| Insights | Reports, activity, imports/exports | Assigned-property reports | No broad reports | Own statements/history | Platform usage/health |
| Administration | Members, roles, settings, approvals, audit, support/help | Limited operational settings | Account/help | Account/help/support | Organizations, support, platform audit/config |

Navigation items are permission-driven. A hidden navigation item is not an authorization control; every action and data request must still be enforced by the backend.

### 2.3 Information hierarchy

- **Portfolio level:** organization-wide summary and cross-property work queues for Owner/Admin.
- **Property level:** property overview, buildings, units, occupancy, assigned people, operations and financial summaries.
- **Unit level:** availability, current/past lease, occupants, inspections, inventory, meters and maintenance history.
- **Person level:** tenant profile, verification, contact preferences, associated leases, communications and access-controlled documents.
- **Lease level:** parties, terms, schedule, rent ledger, deposit, documents, lifecycle and history. Tenant document views include the lease/draft, relevant receipts/statements and documents explicitly shared with all lease parties; identity and verification documents remain private to the submitting tenant and authorized reviewers.
- **Work item level:** request/task/inspection/expense with status, owner, due date, activity and attachments.

Use consistent breadcrumbs on web for hierarchical records (e.g. Properties > Property > Building > Unit). Mobile uses a compact title and back navigation rather than long breadcrumb chains.

## 3. Role journeys

### 3.1 Platform Super Admin
1. Sign in and land on platform overview.
2. Review organization registrations, status, usage and system health.
3. Open an organization summary for account/support context.
4. Handle support tickets, assign/respond and add internal notes.
5. Review reported listings and take a reasoned moderation action.
6. Perform exceptional support intervention only through explicit authorization and an audited workflow.

The platform role must not have a general tenant-document browser or unrestricted organization financial view.

### 3.2 Organization Owner
1. Register or accept an admin-created organization invitation.
2. Complete organization profile, currency, timezone, language and initial settings.
3. Add properties/buildings/units and record ownership/management arrangements.
4. Invite Admins, Property Managers and Staff; assign roles and property scope.
5. Add tenant records, invite tenants and track onboarding.
6. Create lease drafts, set rent/deposit terms and publish rental listings as permitted.
7. Monitor portfolio, rent balances, vacancies, lease expiries and maintenance.
8. Review approvals, expenses, audit/activity and reports.

### 3.3 Organization Admin
1. Select active organization and review dashboard.
2. Manage Staff and Property Manager memberships directly; submit invitations or membership/role changes involving another Admin for Owner approval. Owner memberships and ownership transfer remain Owner-only.
3. Maintain properties, tenants, leases and operational settings.
4. Assign property managers/staff and delegate tasks.
5. Review operational queues and approval requests.
6. Export permitted reports and respond to support/help needs.

Owner-exclusive actions (ownership transfer, guarded organization closure and similar) must not appear as ordinary Admin actions.

### 3.4 Property Manager
1. Open assigned-property dashboard with scope clearly labelled.
2. Select a property and review unit availability, tenant activity and upcoming work.
3. Invite/onboard tenants and manage assigned lease operations.
4. Follow up rent due/overdue records and record payment evidence where permitted.
5. Review maintenance requests, request information, assign staff/vendors and update progress.
6. Complete inspections, utility readings, tasks and tenant communications.
7. Track lease expiries, move-in/move-out and unresolved issues.

### 3.5 Staff
1. Open My Work and see only tasks explicitly assigned to them, with due dates and priority.
2. Open an assigned task and see only the minimum property, unit and contact context needed to complete it; this does not grant general property browsing.
3. Capture task notes, photos or completion details within the task's permitted actions.
4. Save assigned-task drafts offline when supported; see pending-sync state and retry outcome.
5. Escalate blocked work to the responsible manager.

By default, Staff cannot browse properties or access maintenance, inspections, inventory, vendors/vendor directories, utilities, expenses/financial information, tenant records or organization documents outside assigned task context. Vendor information for a specific assignment and expense-evidence submission require separate explicit capability grants scoped to the relevant property and task; these grants do not expose vendor directories, expense amounts or broader financial screens unless separately authorized. A property or task assignment alone grants no vendor or expense access.

### 3.6 Tenant
1. Accept an invitation by email/mobile and register or link an existing account.
2. Complete profile and submit requested verification documents.
3. View own lease, relevant shared lease parties, rent dues, payment history and deposit statement.
4. Submit and track only maintenance requests personally submitted by the signed-in tenant, with photos, status changes and updates explicitly marked tenant-visible. Internal notes, staff/vendor discussions, assignment details and costs remain private; joint tenancy alone does not expose another tenant's requests (D14).
5. Read announcements, receive reminders and view appointments.
6. Review the final move-in/move-out inspection report and findings relevant to the shared unit/lease; private conversations, unrelated personal details and findings restricted to another individual remain hidden. Tenants may acknowledge viewing the report; this records their account and timestamp only and is not agreement, approval or signing.
7. Raise and track support tickets.

Tenant navigation must not expose other units, tenants, organization reports or internal notes. Maintenance lists, details, attachments, search, notifications, exports and offline/mobile data must include only the signed-in tenant's submitted requests and tenant-visible updates; do not expose another joint tenant's requests by default. For joint leases, show whether rent is shared or individually split and explain which records are visible to each party.

## 4. Core screen inventory and behavior

### 4.1 Authentication and organization onboarding
- Welcome / sign in (email or mobile, password).
- Registration and contact verification.
- MFA challenge only when configured and applicable.
- Password recovery and reset.
- Organization type selection: Individual Landlord or Property Management Company.
- Organization profile and preferences.
- Join organization invitation acceptance.
- Organization switcher and membership list.
- First-run onboarding checklist with resumable steps.

Forms use clear labels, inline validation, field-level error messages and preserve safe entered values after recoverable errors. Never reveal whether an email/mobile is registered in a public recovery response.

### 4.2 Dashboards
**Owner/Admin:** portfolio summary cards (properties, units, occupancy, vacancies, outstanding rent, upcoming expiries, open maintenance), trend/summary charts only where they aid a decision, and prioritized action queues.

**Property Manager:** assigned properties, rent follow-ups, maintenance requests, inspections, upcoming lease events and overdue tasks.

**Staff:** task list grouped by due date/priority, assigned property, quick update and sync status.

**Tenant:** next rent due and balance, lease summary, recent payment records, open maintenance requests, upcoming appointments and notifications. For shared-rent leases, the balance is the full shared lease balance and must be labelled accordingly.

**Platform Super Admin:** organization registrations/status, support backlog, listing reports, usage and service/job health.

Dashboard cards must deep-link to the filtered records behind their metric. Do not use color alone to communicate status.

### 4.3 Property and unit management
- Property list: searchable table on desktop; cards/list on mobile; filters for type, status, locality and manager.
- Property detail: overview, address visibility, ownership/management summary, buildings/units, occupancy, tasks, maintenance and documents.
- Building detail: building information and contained units.
- Unit detail: availability, rent expectation, amenities, inventory, meter details, lease/tenant summary and history.
- Unit status is shown as text plus consistent status indicator.
- Property and unit forms use progressive sections; save drafts for longer data-entry tasks.

### 4.4 Tenant and lease management
- Tenant directory with status, property/unit, verification and lease filters.
- Tenant profile with overview, contact, verification status, documents (permission gated), leases, requests and activity.
- Tenant invitation flow with channel, role/tenant relationship, expiry and resend/revoke.
- Lease list with status, unit, tenant, start/end and rent filters.
- Lease detail uses tabs/sections: Overview, Parties, Terms, Rent schedule/ledger, Deposit, Documents, Lifecycle and History.
- Joint lease screens explicitly label primary contact, legal tenants, guarantors and occupants.
- Shared rent shows the same full lease balance (total due, total paid and outstanding) to every tenant party, clearly labelled as shared, with shared payment history/allocation details. Split rent shows each tenant's own responsibility, transactions and outstanding balance, plus aggregate lease-level total due, paid and outstanding; other tenants' individual transactions and payment details remain hidden.
- Draft agreement preview/download is available; approval/signing controls are not part of MVP.

### 4.5 Rent, payment records and deposits
- Rent ledger clearly separates due, paid, outstanding, overdue and waived/adjusted values.
- Payment entry shows amount, date, method/reference, payer, notes and allocation before confirmation.
- Shared-rent allocation shows how the payment reduces the shared balance and identifies the payer to all lease parties; split-rent allocation shows which tenant responsibility is reduced and identifies the payer only on the signed-in tenant's own visible transactions.
- Partial payments and unapplied amounts are visible and explainable.
- A recorded payment is a record of an externally received payment; the UI must not imply card/bank collection or automatic charging.
- Deposit account is a separate area from rent, with collection transactions, deductions, refunds and outstanding amount.
- Property Manager visibility of rent/deposit amounts follows organization-configured financial permissions. Show masked or operationally limited values when full financial visibility is not granted; enforce the same rule across dashboards, lists, detail views, reports, exports and notifications.
- Use confirmation and a review summary before recording or changing financial transactions. Corrections should be traceable, not silent overwrites.

### 4.6 Maintenance, inspections and inventory
- Tenant request form: category, description, urgency, location/unit, attachments/photos and preferred access notes.
- Request detail: tenant view shows its status timeline and updates explicitly marked tenant-visible; authorized organization users may additionally see assignment, staff/vendor discussions, internal work notes and cost fields. Tenants cannot see internal notes, staff discussions, assignment details or costs (D14).
- Inspection flow: choose inspection type, walk through rooms/areas, select condition, add notes/photos, review findings and generate report.
- Move-in and move-out screens allow side-by-side condition comparison.
- Inventory records show item, quantity, condition, photos and change history.
- Emergency requests use an unmistakable text label and accessible alert treatment, not color alone.

### 4.7 Tasks, calendar and communication
- Task list supports My Tasks, Team/Property tasks, due/overdue, priority and status filters.
- Task detail has assignee, due date, recurrence, checklist, attachments, comments and activity.
- Calendar supports day/week/month and agenda/list views, with filters for lease, rent, inspection, maintenance, task and appointment events. Confirmed responsive default (D13): Month on desktop and Agenda/Week on mobile; users can switch views on either device.
- Communication centre separates announcements, direct messages and maintenance conversations.
- Read/unread state is visible; private messages and internal notes are never mixed into tenant-visible threads.

### 4.8 Enquiries, listings and discovery
- Enquiry pipeline supports status, source, assigned staff, contact attempts, visit schedule and conversion. Prospect phone/email and other direct contact details are visible only to members explicitly assigned to or otherwise authorized for the specific enquiry; organization membership alone is insufficient, and Staff require an explicit enquiry-follow-up capability. Tenant users cannot access enquiry records or contact details. Enforce this boundary in lists, detail views, search, APIs, notifications, exports, attachments and mobile/offline data.
- Listing editor uses a guided sequence: property/unit, description, rent/deposit, amenities, photos, visibility, approval and publish preview.
- Preview should resemble the public listing.
- Public discovery supports locality/property type/rent/bedroom/amenity filters and clear empty/no-results states.
- Public address visibility defaults to locality/approximate address. An authorized organization user may explicitly choose a more precise disclosure level for an individual listing. The listing editor and preview clearly show the selected level; public pages, search results, metadata/SEO output, feeds and APIs expose only the approved location fields. Keep the full structured address restricted to authorized organization workflows, and do not expose tenant or owner personal details.
- Platform moderation actions show report context, reason, decision and audit history.

### 4.9 Support, help, reports and administration
- Support ticket form includes category, priority, description and attachments; ticket detail separates customer-visible conversation from internal notes.
- Help Centre has searchable English/Telugu articles, category navigation, step-by-step guides and a contextual create-ticket path.
- Reports provide filters, date range, clear definitions and export actions.
- Import wizard: download template, upload, map fields, validate, preview, confirm and inspect row-level errors/history.
- Organization settings are grouped (Profile, Members & Roles, Preferences, Notifications, Templates, Workflows, Custom Fields, Privacy).
- Audit log and activity feed are distinct: audit is security/compliance detail; activity is operational history.

## 5. Proposed visual design system

This is a neutral starting point, not a final brand palette. The visual identity can be tuned after the first review.

### 5.1 Visual direction
- Calm, professional property-operations product; avoid overly decorative dashboards.
- Neutral page surfaces, strong readable text, restrained brand accent, and semantic status colors.
- Use cards for meaningful summaries, not every section. Prefer clean tables for dense desktop operations and cards for compact/mobile views.
- Use consistent spacing and alignment; avoid unnecessary borders, shadows and nested panels.
- Keep primary actions singular and obvious; secondary actions grouped in menus.

### 5.2 Design tokens (proposed)
| Token | Proposed baseline | Usage |
|---|---|---|
| Spacing | 4, 8, 12, 16, 24, 32, 40, 48 px | Consistent layout rhythm |
| Radius | 6 px controls, 10 px cards, 14 px large surfaces | Subtle rounding |
| Typography | System sans-serif stack; 14–16 px body, 20–24 px page title, 28–32 px major dashboard figure | Readable hierarchy |
| Body line height | 1.45–1.6 | Dense operational text |
| Content width | 1200–1440 px max for wide workspaces | Avoid excessive line length |
| Touch targets | Aim for 44×44 CSS px minimum; meet WCAG 2.2 AA target-size requirements | Mobile and accessible controls |
| Elevation | Minimal; reserve shadows for overlays and floating surfaces | Avoid visual clutter |
| Motion | Short, purposeful transitions; respect reduced-motion preference | Feedback and navigation |

Color tokens should be semantic and centrally defined: background, surface, surface-muted, text-primary, text-secondary, border, brand, brand-contrast, success, warning, danger, info, focus. Exact light-theme token values remain to be reviewed before UI implementation. MVP launches with light theme only; semantic tokens must keep a future dark theme possible without requiring a screen redesign.

### 5.3 Component standards
- Buttons: primary, secondary, tertiary/ghost, destructive; consistent loading/disabled states.
- Inputs: text, email, mobile, number/currency, date, select, multi-select, checkbox, radio, file upload and search.
- Data display: table, responsive list, status badge, avatar, key-value summary, timeline, empty state and pagination.
- Feedback: inline validation, toast for transient success, persistent alert for important unresolved issues, confirmation dialog for destructive/financial actions.
- Navigation: sidebar, top bar, tabs, breadcrumbs, bottom navigation, back navigation.
- Overlays: modal for short decisions, drawer/bottom sheet for contextual detail, full page for complex workflows.
- Every component defines default, hover, focus-visible, active, disabled, loading, error and (where relevant) selected states.
- Do not encode permission solely by disabling a control; explain restricted access when useful and enforce server-side.

## 6. Responsive behavior

Use content-driven breakpoints as initial implementation guidance; adjust after testing real screens.

| Layout | Approximate viewport | Behavior |
|---|---:|---|
| Small mobile | < 480 px | Single column, bottom navigation, stacked forms, cards instead of wide tables |
| Large mobile | 480–767 px | Single column with selective two-column summary groups |
| Tablet | 768–1023 px | Compact sidebar/navigation rail in landscape; mobile-style bottom navigation in narrow portrait; two-column layouts where useful; horizontally scrollable tables only as a fallback |
| Desktop | 1024–1439 px | Sidebar + top bar, content grid, full data tables |
| Wide desktop | ≥ 1440 px | Bounded content width; optional detail panel; avoid stretching forms |

Rules:
- Tables should prioritize columns, allow row detail expansion on mobile and provide accessible labels; do not force page-wide horizontal scrolling as the default.
- Forms become one column on mobile; group related fields and keep action buttons reachable.
- Dialogs become full-screen or near-full-screen on small devices when content is complex.
- Preserve the same information architecture and labels across sizes.
- Test zoom/reflow at 200% and narrow viewport widths.

## 7. Mobile-specific behavior and offline states

- Android first for device testing, while maintaining iOS-safe navigation, permission prompts, file handling, camera/media and push notification behavior.
- Request camera, media, location or notification permission only when the user initiates a feature that needs it; explain why before the system prompt.
- Inspection and maintenance capture should support photo preview, retry and removal before submission.
- Offline support is limited to recent authorized property/unit information, inspection drafts/photos and maintenance request drafts.
- Clearly show Offline, Saved on device, Pending sync, Syncing, Synced and Sync failed states.
- Preserve original actor and event time; prevent duplicate submissions with idempotent sync.
- If a conflict occurs, show both versions and a clear resolution path; never silently overwrite or discard user input.
- Revalidate organization membership, property assignment and permissions at sync time. Do not expose cached sensitive documents or broad tenant data.

## 8. Accessibility and localization

### Accessibility
- Target WCAG 2.2 AA across web and mobile.
- Full keyboard operation on web with visible focus and logical focus order.
- Semantic headings, landmarks, form labels, accessible names and screen-reader announcements for state changes.
- Minimum contrast ratios: 4.5:1 for normal text and 3:1 for large text and meaningful UI components.
- Status is never communicated by color alone; use text/icon/shape as redundant cues.
- Support text resizing, 200% zoom, reflow and reduced motion.
- Provide accessible error summaries and associate field errors with inputs.
- Touch targets should be comfortably sized and spaced.
- Charts have text summaries or data-table alternatives.

### English and Telugu
- English and Telugu are MVP languages.
- All user-facing text comes from localization resources, not hard-coded UI strings.
- Allow text expansion; avoid fixed-height labels/buttons that clip Telugu.
- Use locale-aware dates, numbers and INR currency formatting; organization timezone governs schedules and due dates.
- Translate notifications, email templates and help content.
- Use fonts with complete Telugu glyph coverage and test mixed English/Telugu content.
- User language preference is distinct from organization default where the product scope allows it.

## 9. Important interaction and state standards

Every major screen must define:
- Initial/loading state (including skeleton or progress where appropriate).
- Empty state with a relevant next action.
- Error state with safe retry and no loss of entered data.
- Permission-restricted state where the user needs an explanation.
- Success/confirmation state.
- Partial/offline state on mobile.
- Pagination/filter state for large datasets.

Financial workflows additionally define amount precision, currency, date, payer, allocation, remaining balance and correction history. Lease workflows define lifecycle status, parties, effective dates and history. Approval workflows clearly show requester, approver, status, comments and next action. Organization workflow settings must let authorized users configure approval requirements for expenses, rent corrections and deposit refunds by operation, amount threshold and approver. Owner/Admin bypass controls must be available only when explicitly permitted by policy, with the actor, reason and governing rule audited.

## 10. UI design acceptance criteria

The design phase is ready for implementation planning only when:
1. All six roles have reviewed journeys and navigation appropriate to their permissions.
2. Core journeys are specified end-to-end: sign-in/organization switch, property/unit setup, tenant invitation, lease creation, rent recording, maintenance request, inspection, move-out and support ticket.
3. Web layouts cover desktop and mobile/tablet responsive behavior.
4. Android and iOS screen behavior is specified, including permission prompts and offline states.
5. Shared components and semantic design tokens are documented.
6. English and Telugu layouts have been considered for text expansion and accessibility.
7. Sensitive information, joint tenancy visibility, financial allocations and platform-admin boundaries are represented correctly.
8. Open product decisions that affect UI behavior are resolved or explicitly marked as deferred.
9. Product-owner review is complete before application UI code begins.

## 11. Open design decisions for review

These decisions should be confirmed before high-fidelity visual screens are treated as final:
- Final logo/brand assets, exact light-theme palette and hex tokens, and typography family; the approved direction is modern professional SaaS (D41). MVP launches light-theme only, with semantic tokens designed to support a future dark theme (D42).
- Whether Owner/Admin navigation uses a single sidebar or grouped collapsible sections at launch.
- Exact dashboard metrics and ordering by role.
- Whether organization switching is always in the top bar on desktop and how it appears for single-organization users.
- D04 is confirmed: tenants see their lease/draft, relevant receipts/statements and explicitly shared lease-party documents; identity and verification documents remain private.
- D05 is confirmed: Property Manager rent/deposit visibility is organization-configurable, with explicit sensitive-financial permissions and assigned-property scope.
- D09 is confirmed: joint tenants see the final inspection report and findings relevant to their shared unit/lease only; private conversations, unrelated personal information and individually restricted findings remain hidden.\n- D12 is confirmed: tenants may acknowledge viewing an inspection report; record account and timestamp, and never treat acknowledgement as agreement, approval or signing.
- D03 is confirmed: show payer name on shared-rent transactions visible to all lease parties; do not expose private payment references. Split-rent tenants see payer identity only on their own transactions.
- D05 is confirmed: Property Manager rent/deposit amount visibility is organization-configurable, explicitly permissioned and scoped to assigned properties.
- Whether staff may use any expense/vendor screens or only submit assigned evidence.
- D18 is confirmed: public visitors use enquiry/visit-request forms routed to the responsible organization; personal owner/tenant contact details are not displayed by default, and prospect contact details remain restricted under D15.
- D19 is confirmed: guests may browse and submit enquiries/visit requests; saving listings requires sign-in/account creation and uses a private, cross-session Favorites list. A prospective-renter account does not grant tenant portal access.
- D20 is confirmed: notify users when saved listings become unavailable/expire or become publicly available again, using enabled in-app/email/push preferences. Do not send duplicate transition alerts or alerts for price changes/general edits.
- D21 is confirmed: users can share an individual currently public listing from its detail page or Saved Listings/Favorites through WhatsApp, email or the device's native share menu. Sharing the entire Favorites collection is not supported; shared links expose only D16-approved public fields and are unavailable for unpublished/expired listings.
- D22 is confirmed: public visitors submit preferred visit dates/time windows; authorized organization members confirm a specific time, propose an alternative or decline. Notify the visitor through existing preferences. A visit is scheduled only after confirmation; instant slot booking and a public real-time availability calendar are out of MVP scope.
- D23 is confirmed: visitors request cancellation or propose rescheduling for confirmed visits; the responsible organization must confirm or decline. The original confirmed visit remains current until the organization confirms the change. Preserve the change history and notify the visitor using existing preferences.
- D24 is confirmed: each organization configures which roles or named members may confirm, reschedule/cancel and decline visits, and whether an additional approval step is required. Enquiry access does not automatically confer visit-decision authority. Enforce policy server-side and audit all actions/approvals.
- D25 is confirmed: each guest enquiry/visit request receives a unique reference code and secure access link. Require verification of the submitted email/mobile before showing request details or accepting change requests; the reference code alone is not authentication. Keep visitor status pages limited to visitor-safe information, support expiry/revocation/reissue and rate-limit attempts. No visitor account is required.
- D26 is confirmed: verified visitors can withdraw their enquiry from the secure request page. Show a clear confirmation step, then mark it Withdrawn, notify the organization and stop routine follow-ups while retaining audit/legally required records. Enquiry withdrawal does not automatically cancel an already confirmed visit; use the separate visit-cancellation request flow.
- Whether tablet uses the desktop sidebar or mobile bottom navigation.
- Final component library choice and exact token values (to be selected during implementation setup, not assumed here).

## 12. Scope boundaries

- This document is UI/UX planning only. No application code, API, database migration or production configuration is included.
- Digital agreement approval/signing, advanced e-signature, map-based discovery, external listing portal integrations, vendor portal and AI support assistant remain post-MVP/deferred.
- Public rental discovery remains an MVP web experience; authenticated tenant and organization experiences are separate.
- Payment gateway and automatic rent collection are not represented as MVP capabilities.
- High-fidelity visual mockups and interactive prototypes are a subsequent design deliverable after review of this information architecture and the open decisions above.


## Visitor privacy request experience (confirmed D27)
- On the verified visitor request page, offer a distinct personal-data deletion request action alongside (not as a substitute for) enquiry withdrawal.
- Require verification of control of the submitted email/mobile and an explicit confirmation before submitting the request.
- Explain that the request is reviewed and does not immediately delete the enquiry or cancel a confirmed visit.
- Show request status and the organization's response without exposing internal notes or other prospects' information.
- The responsible organization reviews scope and applicable retention obligations, then deletes or anonymizes eligible personal data; retain only legally or operationally required records and minimal audit evidence.
- Notify the visitor of progress/outcome through the verified contact channel. Do not promise a statutory completion deadline until the applicable legal policy is established.


## Deletion request scope (confirmed D28)
- State on the visitor request page and confirmation that a personal-data deletion request covers only the current enquiry.
- Do not display or automatically include other enquiries associated with the same email/mobile.
- Explain that each additional enquiry requires its own secure, verified deletion request and is reviewed independently under the D27 process.


## Secure visitor deletion-request tracking (D29)

The verified visitor request experience supports status tracking for personal-data deletion requests. Present the current status, visitor-safe outcome/explanation and submitted/updated timestamps. Keep internal review notes, reviewer-only details and unrelated enquiries out of the visitor interface. Status-change notifications use existing channel preferences, are deduplicated and contain no sensitive details in previews; the secure page may require renewed verification.


## Deletion requests after enquiry conversion (D30)

When a visitor submits a deletion request from an enquiry that has become a tenancy, clearly distinguish the original enquiry data from tenant/tenancy records. The request covers only eligible enquiry data and must not automatically delete or deactivate the tenant account, tenancy or lease. Explain that tenant-related privacy requests require a separate authenticated process and review.


### Visitor deletion-request clarification state (D31)

Support a visitor-safe **Pending Information** state in the existing secure deletion-request experience. Show the clarification request, provide a verified response flow, and display submitted/updated timestamps. Notify through existing enabled channels. Keep reviewer notes private, retain the request and response history, and return the request to organization review after the visitor responds. The clarification process must not alter the original enquiry-only scope.


### Pending Information reminder behavior (D32)

For deletion requests awaiting visitor clarification, support configurable response deadlines and reminder timing. An unanswered request remains Pending Information after the deadline; never automatically approve, reject or close it. Send reminders through enabled existing channels, show the visitor-safe pending state, and retain reminder/delivery history for authorized reviewers.


### Organization controls for clarification reminders (D33)

Provide organization-level settings for the Pending Information response deadline and reminder schedule. Only Organization Owner and Organization Admin can edit these settings. Reviewers can see the active policy and process requests, but cannot override it per request. Show save/validation feedback and retain an audit history of setting changes.


### Reminder interval and count controls (D34)

In organization settings, provide controls for reminder intervals and maximum reminder count for Pending Information deletion requests. Validate values against platform-defined bounds and explain invalid values clearly. Display the active schedule to authorized reviewers, but do not offer per-request overrides. Respect visitor notification preferences and show reminder history/delivery outcomes to authorized users.


### Reminder-setting changes for in-progress requests (D35)

Explain that changing organization reminder settings affects both existing Pending Information requests and future requests. Show the effective updated schedule to authorized reviewers. Previously sent reminders remain in history and are not repeated; future reminders follow the updated schedule. Do not silently change an existing request's response deadline unless the organization explicitly changes the deadline policy.


### Final approval controls for visitor deletion requests (D36)

Separate request investigation/recommendation from final approval. Authorized reviewers can work the request and submit a recommendation, while only Organization Owner/Admin see and can use the final approve/reject controls. Clearly display the pending approver state and preserve the final decision, rationale and timestamp. Do not imply that a reviewer's recommendation has completed the request.


### Visitor-facing explanation for deletion outcomes (D37)

The final rejection or partial-fulfillment form must require a visitor-safe explanation before submission. For partial fulfillment, provide a clear way to describe what was completed and what could not be completed. Preview the visitor-facing explanation separately from private internal notes. Display the explanation on the verified status page and include only a safe summary in notifications.


### One-time appeal experience for deletion decisions (D38)

On the verified visitor request-status page, offer an Appeal action only when the deletion request was rejected or partially fulfilled and no appeal has already been submitted. Require contact verification and a clear appeal reason. Show the original decision and visitor-safe explanation for context, then display the appeal as a separate pending/reviewed event without replacing the original outcome. Only an Organization Owner/Admin may finalize the appeal; the visitor sees the final visitor-safe outcome and receives a notification through enabled existing channels. After one appeal is submitted, remove/disable the appeal action and show its status. Keep the appeal within the original enquiry-only scope.


### Successful appeal automatically approves the original deletion request (D39)

When an Owner/Admin upholds the visitor's one permitted appeal, show the appeal as upheld and automatically update the original deletion request to Approved. The approved scope is the full original enquiry-only request, including previously rejected or unfulfilled portions; no new request or additional approval is required. Show that fulfillment is subject to applicable retention obligations and provide a visitor-safe explanation for any data that must be retained. Preserve the original decision and appeal/approval history rather than replacing prior events. Update the verified status page and send a notification through enabled existing channels.


## Approved visual direction (D41)

Use a modern professional SaaS visual direction across web and mobile. The experience should feel clean, trustworthy and contemporary for individual landlords and property-management companies.

- Use a restrained, coherent palette and semantic design tokens rather than decorative or competing colors.
- Establish clear typographic hierarchy, consistent spacing and purposeful use of cards, tables and status treatments.
- Keep operational screens calm, readable and information-focused.
- Maintain accessible contrast and never communicate status through color alone.
- Apply the same visual language across Owner/Admin, Property Manager, Staff and Tenant experiences while preserving their distinct workflows.

This decision approves the overall direction only. The final logo/brand assets, exact palette and hex values, typography family, and light/dark theme policy remain open for high-fidelity design review. Do not infer or invent final brand tokens from this direction.


## MVP theme policy (D42)

The MVP launches with the light theme only. Use semantic design tokens for backgrounds, surfaces, text, borders, brand colors, status colors and focus states; avoid hard-coded component-specific colors that would make a future theme difficult to introduce. The token architecture should permit a future dark theme without redesigning screens, but dark mode is not part of MVP launch scope. Final light-theme values must meet the product's accessibility contrast requirements.


## Desktop navigation grouping (D43)

For Owner/Admin, organize the desktop sidebar into expandable/collapsible groups:

- **Properties** — properties, buildings and units.
- **People** — tenants, organization members and invitations.
- **Leasing** — enquiries, leases, rent and deposits.
- **Operations** — maintenance, inspections, inventory, utilities, vendors, expenses, tasks and calendar.
- **Insights** — dashboards, reports and activity.
- **Administration** — organization settings, roles/permissions, approvals, imports/exports and other administrative controls.

Keep high-frequency destinations easy to reach and use clear group labels. The sidebar may collapse, but icon-only navigation must preserve accessible names and discoverable focus/tooltips. The displayed groups and actions are filtered by active organization, role, assignments and explicit permissions. Property Manager and Staff receive tailored subsets rather than Owner/Admin access. Navigation visibility never replaces server-side authorization.


## Tablet navigation behavior (D44)

Use responsive navigation rather than forcing a single desktop or mobile pattern across all tablet sizes:

- **Landscape:** show a compact sidebar or navigation rail, preserving role-relevant destinations while leaving sufficient width for the main workspace.
- **Narrow portrait:** use the mobile-style bottom navigation pattern with the most relevant destinations for the active role.
- Keep labels, active states, organization context and accessibility semantics consistent when changing presentation.
- Navigation remains role-, organization- and permission-aware. A layout change never grants additional access; server-side authorization remains authoritative.


## Dashboard prioritization (D45)

Use role-specific dashboard priorities and retain the metric categories already agreed for the product:

- **Organization Owner / Admin:** portfolio overview, occupancy and vacancies, outstanding rent, upcoming lease expiries and maintenance overview.
- **Property Manager:** assigned-property overview, tasks, rent follow-ups, maintenance and inspections.
- **Staff:** assigned tasks and pending activities relevant to explicitly granted capabilities.
- **Tenant:** own lease details, rent dues, payment history, maintenance requests and notifications.
- **Platform Super Admin:** organizations, registrations, usage, support tickets and system health.

Do not force the same dashboard layout or metric ordering on every role. Where useful, support configuration or reordering of approved widgets; unrestricted dashboard customization is not required for MVP. Final widget order, layout and available controls will be refined during high-fidelity design. Dashboard data must obey active organization, role, property assignment, tenant relationship and field-level permissions. A widget must not reveal data that the user could not otherwise access through the corresponding authorized workflow.


## Dashboard widget customization (D46)

Provide limited customization for approved dashboard widgets:

- Users may reorder widgets and show or hide widgets that are optional for their role.
- Essential role-specific metrics and required operational/security information cannot be removed; hiding or reordering a widget must not make essential information inaccessible.
- The available widget catalogue is filtered by the active role, organization, assignments and explicit permissions.
- Persist widget preferences per user and organization context so switching organizations does not carry an inappropriate layout or expose another organization's information.
- Preferences affect presentation only; they never grant or expand data access.
- Do not include arbitrary widget creation, custom data sources or unrestricted dashboard composition in MVP.


## Dashboard date-range preferences (D47)

- Provide sensible default date ranges appropriate to each dashboard and its metrics.
- Allow users to change the selected date range through clear, consistent controls.
- Remember the selected range per user and organization context; switching organizations must not apply another organization's preference.
- Different dashboards may use different defaults where appropriate rather than forcing one global range across every dashboard.
- Date-range controls affect the reporting period only; they do not alter source records or bypass role, organization, property or field-level authorization.


## Dashboard refresh behavior (D48)

- Periodically refresh key dashboard metrics while the dashboard is open and provide a manual refresh control.
- Preserve the user's selected date range, filters, widget visibility/order and current context during refresh; avoid full-page reloads.
- Use a discreet refreshing/last-updated indicator and communicate failures without discarding currently displayed usable data.
- Choose sensible refresh intervals and metric eligibility to avoid unnecessary requests or backend load.
- Full real-time updates for every metric are not required for MVP.
- Reapply organization, role, property assignment, tenant relationship and field-level authorization on every refresh; cached data must not outlive permission changes.


## Progressive dashboard loading (D49)

- Render the dashboard shell, page title and widget layout immediately.
- Load essential role-specific metrics first; load secondary widgets progressively and independently.
- Use skeleton placeholders that reserve the expected layout and communicate loading state without causing disruptive layout shifts.
- Handle each widget's failure independently with a clear error state and retry action; one failed widget must not block the rest of the dashboard.
- Preserve the user's date range, filters, widget preferences and current context through loading and retries.
- Apply authorization and organization scoping to every widget request; placeholders, errors and cached responses must not leak restricted data.


## Dashboard empty states (D50)

- When a widget has no applicable data, explain the reason in a concise, contextual empty state.
- Offer a relevant next action when the user is authorized and the action is meaningful (for example, adding a property, creating a lease or inviting a tenant).
- Show zero values only when the underlying metric is genuinely zero for the selected scope and period; do not represent missing, unavailable or unconfigured data as zero.
- Distinguish empty states from loading, widget errors, unavailable services and permission-denied states.
- Suggested actions and explanatory text must respect role, organization, property assignment and explicit permissions; never reveal restricted records or counts.


## Dashboard layout density (D51)

- Use balanced spacing and readable cards as the default dashboard presentation.
- On large desktop screens, use a denser arrangement where it improves scanning and operational efficiency without compromising readability, hierarchy or accessibility.
- Adapt card sizing, columns, spacing and information presentation to tablet and mobile widths; do not force desktop density onto smaller screens.
- Preserve essential role-specific metrics, required controls and clear status communication at every breakpoint.
- Responsive density is a presentation behavior, not a permission or feature-availability change.


## Role-based dashboard widget catalogue (D52)

- Provide a catalogue of optional widgets appropriate to the active user's role and operational responsibilities.
- Filter the catalogue by active organization, role, property assignments and explicit capabilities/permissions.
- Allow users to add or remove optional widgets from their approved catalogue, consistent with D46's reorder/show/hide controls.
- Keep essential role-specific widgets mandatory and available; users cannot remove or disable them.
- Widget configuration changes presentation only and never grants data access.
- Enforce authorization server-side for widget discovery, configuration, data requests, refreshes and exports. Do not rely on hiding a widget in the client to protect its data.
- Keep saved widget selections scoped to the user and organization context.


## Automatic dashboard preference saving (D53)

- Automatically save changes to optional widget selection, visibility, ordering and dashboard date-range preferences.
- Restore saved preferences when the user returns to the dashboard, without requiring a separate Save action.
- Scope preferences to both the user and active organization; each organization has its own saved dashboard configuration for that user.
- On organization switch, load the destination organization's preferences rather than carrying over the previous organization's layout or date range.
- Handle save failures without silently discarding the user's current interaction; communicate the issue and retry safely where appropriate.
- Revalidate widget availability and authorization when loading or applying preferences. A stale preference must not expose a widget or data the user is no longer permitted to access.
- Preference persistence changes presentation only and never grants access to records or capabilities.


## Dashboard reset to role defaults (D54)

- Provide a clearly discoverable user-initiated option to reset the dashboard to its default widget set, ordering and date-range defaults.
- Defaults are determined by the user's active role and organization, and only include widgets the user is currently authorized to access.
- Ask for explicit confirmation before replacing saved preferences.
- Reset only the current user's dashboard preferences in the active organization; do not alter other organizations, other users' dashboards, organization-wide settings, permissions or underlying records.
- After reset, save the resulting defaults using the automatic preference-saving behavior in D53.


## Dashboard preference synchronization (D55)

- Synchronize optional widget selection across the user's authenticated devices, scoped to the user and organization.
- Keep widget ordering and dashboard date-range preferences device-specific; changing either on one device must not overwrite another device's local preferences.
- Essential role-specific widgets remain mandatory and are not made optional through synchronization.
- Revalidate role, organization membership, property assignments and permissions on every device before displaying a synchronized widget or requesting its data. A synchronized selection never grants access.
- Apply dashboard reset (D54) consistently with this split: reset the synchronized widget selection to the active role's defaults, and reset ordering/date-range preferences to defaults on the device where the user initiated the reset. Other devices' local ordering and date ranges remain unchanged.


## Dashboard layout sharing (D56)

- Dashboard customizations are personal to each user in the MVP.
- Do not provide sharing of customized layouts with selected members or organization-wide/role-wide publishing of layouts in MVP.
- Preserve role-based default dashboards and user-specific customization, including the synchronization boundaries defined in D55.
- Organization-wide default layouts may be evaluated as a later-phase enhancement; they are not part of MVP scope.


## Independent dashboard widget refresh (D57)

- Load and refresh each dashboard widget independently.
- A slow, unavailable or failed widget must not block the dashboard shell or other widgets from rendering, loading or refreshing.
- Show loading, error and retry states at widget level; allow an affected widget to be retried without forcing unrelated widgets to reload.
- Preserve D48's automatic refresh and manual refresh control, with refresh status managed independently for each widget.
- Preserve the user's active organization, filters, date range and layout during refresh.
- Apply current authorization checks to every widget data request and refresh; failures must not reveal cached data the user is no longer authorized to access.


## Dashboard automatic refresh interval (D58)

- Use 60 seconds as the default automatic refresh interval for dashboard widgets.
- Allow the organization to configure the interval; provide a manual refresh action as well.
- Apply the configured interval consistently while retaining D57's independent per-widget loading, refresh, error and retry behavior.
- Avoid unnecessary polling while the dashboard is not actively visible; resume refresh safely when it becomes active.
- Make clear that periodic refresh is not real-time streaming and that displayed data may be delayed between refreshes.
- Preserve the user's active organization, filters, date range and layout during refresh.


## Pause dashboard refresh while inactive (D59)

- Pause automatic widget polling when the browser tab or mobile app is in the background, or when the dashboard is not visible.
- Resume automatic refresh when the dashboard becomes active/visible again, respecting the configured organization interval from D58.
- Preserve the user's active organization, filters, date range, widget selection and layout across pause/resume.
- Keep manual refresh available while the dashboard is active.
- On resume, refresh widgets independently under D57 and revalidate current organization, role, assignment and field-level permissions before returning data.
- Do not rely on stale cached data after permissions change, and avoid unnecessary background network activity.


## Per-widget data freshness indicator (D60)

- Display a discreet **Last updated** timestamp on each dashboard widget, maintained independently from other widgets.
- Show a subtle loading/refreshing indicator while that widget fetches updated data.
- Change the timestamp only after a successful refresh. On failure, retain the last successful timestamp and present the widget's own error and retry controls; never label stale data as newly updated.
- Make the timestamp understandable in the user's locale and organization timezone, with an accessible full date/time where needed.
- Keep the indicator visually quiet and avoid implying real-time streaming.
- Respect the configured refresh interval (D58), inactive pause/resume behavior (D59), and independent widget refresh behavior (D57).


## Dashboard metric drill-down (D61)

- Make actionable dashboard metrics open the relevant authorized list or report with filters pre-applied to match the selected metric's scope, status and reporting period.
- Clearly show the applied filters in the destination and allow users to refine them within their permissions.
- Preserve the active organization and enforce role, assignment, tenant relationship and field-level authorization in the destination and every data request.
- When users return to the dashboard, restore their prior dashboard context, including date range, filters and widget layout; preserve scroll position where practical.
- A metric's click-through must explain the records behind that metric, not merely open an unrelated generic screen.
- Navigation, drill-down filters and saved context are presentation conveniences and never grant access to restricted records or data.


## Global dashboard search (D62)

- Provide one discoverable global search field from the dashboard for supported records across the active organization, including properties, buildings/units, tenants, leases, maintenance requests and other relevant operational records.
- Identify result types clearly and group or filter results where this improves scanning; keep suggestions and result previews concise.
- Enforce authorization server-side for search queries, suggestions, result counts, snippets, filters and detail navigation. Respect active organization, role, property assignments, tenant relationship and field-level permissions.
- Never reveal restricted record existence, sensitive fields, private contact details or hidden counts through autocomplete, result metadata, empty states or error messages.
- Selecting a result opens the corresponding authorized detail view; search is a navigation aid and never grants access.
- Handle loading, no-results, partial/unavailable results and errors clearly without confusing them with permission-denied states.
- Keep search behavior responsive across desktop, tablet and mobile, with accessible keyboard and screen-reader interaction.


## Lightweight contextual search filters (D63)

- Show a small set of filters relevant to the record types in the current global search results, such as record category, property, status or date range where applicable.
- Display only filters the user is authorized to use; filter choices must not reveal restricted records, fields or counts.
- Keep the interface simple: concise filter controls, clear selected-filter indicators and an easy clear/reset action.
- Do not add an advanced filter builder, saved searches or search-history features to MVP.
- Treat the search query and selected filters as transient interaction state. Do not persist search history or create saved-search records.
- Reuse the existing dashboard preference approach from D53–D55 only where already applicable; do not add a separate search-preferences store or database solely for search.
- Enforce D62's active-organization, role, assignment, tenant-relationship and field-level authorization on every filtered query and result.


## Compact dashboard notification panel (D64)

- Place a small unread-notification panel near the profile/user area of the dashboard.
- Show a concise unread summary and a clear link to the full notifications page; keep the dashboard's primary operational content dominant.
- Do not create a dedicated notification dashboard widget or embed the full notification center in the dashboard.
- Reuse existing notification records and notification-center navigation. The panel is a lightweight summary, not a separate notification store or duplicate notification system.
- Do not add dashboard-specific persistence for notification content or panel state in MVP.
- Enforce the existing user, organization and role permissions when retrieving and displaying notification summaries. Avoid exposing sensitive details in previews.
- Keep the panel responsive and accessible, with a clear empty state when there are no unread notifications.


## Three-item unread notification preview (D65)

- In the compact dashboard notification panel defined by D64, show at most the latest three unread notifications.
- Provide a clear “View all” link that navigates to the existing full notifications page.
- Do not automatically load older notifications, paginate an extended feed inside the dashboard, or expand the panel into a full notification center.
- Retrieve only the small unread preview needed by the dashboard; reuse existing notification records and authorization rules.
- Do not create duplicate notification data, a separate dashboard notification store, or dashboard-specific persistence.
- Show a concise empty state when there are no unread notifications. Keep preview content privacy-aware and responsive.


## Explicit notification read actions (D66)

- Opening or viewing the compact dashboard notification panel does not change read/unread status.
- Selecting an individual notification marks only that notification as read and then follows its normal destination/navigation behavior.
- Provide a separate, clearly labeled “Mark all as read” action for users who intentionally want to clear their unread notifications.
- Apply consistent explicit read behavior in the full notifications page; merely opening the page or loading a list must not mark items read.
- Update unread counts and the compact dashboard preview after successful read actions. Handle failures without falsely presenting notifications as read.
- Enforce notification ownership and authorization server-side; users may update only notifications they are permitted to access.


## Chronological notification list (D67)

- Display notifications in a simple chronological list, newest first.
- Show a clear visual unread indicator without relying on color alone.
- Use the same chronological ordering and read/unread semantics in the dashboard preview and full notifications page.
- Keep the dashboard preview limited to the latest three unread notifications as specified in D65.
- Do not add category-based sections, date/category grouping or complex notification filters in MVP.


## Notification retention (D68)

- Retain read and unread notification records for 90 days from their creation time.
- Automatically delete notification records after the 90-day retention period through routine cleanup; expired notifications must no longer appear in the dashboard preview or full notifications page.
- Apply this rule only to notification records. It does not shorten or replace retention requirements for leases, payment records, audit history or other business records.
- Keep any legally or operationally required business/audit evidence in its appropriate record system and retention policy; do not use notification storage as the system of record for those records.
- Avoid duplicate notification archives or dashboard-specific copies that would defeat the retention policy.


## Daily notification cleanup (D69)

- Run a lightweight scheduled cleanup job once per day to delete notification records whose creation time is more than 90 days old, applying D68 consistently to read and unread notifications.
- Cleanup runs independently of user activity; opening the dashboard or notifications page must not be required to trigger deletion.
- Make the cleanup operation bounded and idempotent so it can safely run again after interruption or retry.
- Do not create a separate notification archive or retain expired notification copies for dashboard previews.
- Restrict the cleanup scope to notification records only. Never apply this job to leases, payment records, audit history or other business records, which retain their own policies.
- Keep this as a scheduled backend maintenance responsibility; no dashboard-specific storage or user-facing cleanup control is required in MVP.


## Notification cleanup failure handling — deferred until post-MVP (D70)

- Do not add an MVP-specific retry strategy, failure alerting workflow, administrator recovery controls or additional operational infrastructure for notification cleanup.
- Revisit failure detection, retry behavior, logging/alerting and recovery procedures after MVP.
- This deferral applies only to cleanup failure handling. The confirmed D68 retention period and D69 daily cleanup requirement remain recorded separately; implementation/reliability details must be reviewed during post-MVP operational planning.


## User notification channel preferences (D71)

- Provide a simple notification-preferences area with independent on/off controls for supported channels: in-app, email and push.
- Apply the user's channel choices to optional notifications across web and mobile. Enforce preferences server-side during delivery; client-side hiding alone is not sufficient.
- Keep MVP settings channel-based. Do not add per-category preference matrices, custom rules, schedules or advanced notification controls.
- Critical account-security and account-related messages remain mandatory and cannot be disabled through ordinary channel preferences.
- Preferences are personal to the signed-in user. A change must not affect other users, including other members of the same organization.
- Reuse existing notification records and delivery infrastructure. Do not duplicate notification content or introduce unnecessary notification-specific persistence.


## Default notification channel preferences (D72)

- For a new user, default in-app notifications to enabled.
- Default email notifications to enabled; allow the user to turn this channel off for optional notifications.
- Enable push delivery only after the user grants the device/OS notification permission. Request permission through the platform-appropriate flow and respect denial or revocation.
- Let users change channel preferences at any time. Do not overwrite existing users' saved preferences when defaults or settings are updated.
- Critical account-security and account-related messages remain mandatory and are not disabled by ordinary channel preferences.


## Applying notification preference changes (D73)

- Apply channel preference changes immediately to future notification delivery after the change is successfully saved.
- Do not retroactively delete, rewrite, hide or modify notifications already created or delivered when a preference changes.
- Keep existing notification history and read/unread state intact; normal retention continues under D68.
- Continue delivering mandatory critical account-security and account-related messages regardless of ordinary optional-notification channel preferences.
- Enforce the effective preference at the server-side delivery boundary so web and mobile behavior remains consistent.


## Push notification revocation support process (D74)

- MVP does not include an in-app push-revocation control or self-service revocation workflow.
- Direct users who want push notifications disabled through the app's support process to email the designated rental-app support address. Configure and publish that support address before launch; do not hardcode an unrelated product's support contact.
- Support staff handle and record push-revocation requests using the agreed support process.
- This support process cannot prevent users from revoking OS-level notification permission themselves. Respect Android/iOS permission state; if permission is denied or revoked in device settings, stop push delivery to that device.
- A push-specific request must not change the user's in-app or email notification preferences.


## User-level push notification preference (D76)

- Manage the user's push-notification preference once at user level; the enabled/disabled choice applies across all devices associated with that user.
- When push is enabled, deliver eligible push notifications to the user's registered device token(s), subject to each device's Android/iOS notification permission state.
- When push is disabled, stop optional push delivery to all of the user's devices. Apply preference changes immediately to future deliveries under D73; do not alter existing notification history.
- Keep device-level push tokens internally because push providers issue and require a token per device. Token registration, refresh, invalidation and delivery routing remain implementation details, not user-facing preference controls.
- Do not impose a one-device registration limit or provide device-management/device-selection screens in MVP. Multi-device delivery is supported subject to valid tokens and OS permissions.
- Keep in-app and email preferences independent from the user-level push preference.
- Respect OS-level permission independently on every device; a denied or revoked permission blocks delivery to that device even when the user's push preference is enabled.


## Automatic invalid push-token deactivation (D77)

- When the push provider explicitly reports a device token as invalid, expired or permanently unregistered, deactivate that token automatically and exclude it from future delivery attempts.
- Do not change the user's user-level push preference when an individual device token is invalidated.
- Continue delivering eligible push notifications to the user's other registered devices with valid tokens and granted Android/iOS notification permission.
- Treat token invalidation as internal delivery maintenance; do not require user action or expose device-management controls in MVP.
- Distinguish permanent token-invalid responses from transient provider/network failures. A transient failure must not deactivate a token; handle it under the existing delivery-failure behavior without expanding D70's deferred notification-cleanup scope.
- Keep in-app and email preferences and delivery independent of push-token validity.


## Push delivery when all device tokens are invalid (D78)

- If every registered device push token for a user has been deactivated as invalid, expired or permanently unregistered, there are no eligible push destinations; pause push delivery until a valid token is registered again.
- Preserve the user's user-level push preference as enabled; absence of a valid token must not silently turn the preference off.
- When a device registers a valid push token again, automatically resume eligible push delivery to that device, provided its Android/iOS notification permission is granted.
- Continue in-app and email notification delivery according to their independent preferences while push delivery is paused.
- Do not interpret transient provider/network errors as proof that all device tokens are invalid or use them to deactivate tokens.


## Temporary push delivery failure retries (D79)

- Retry temporary push-provider or network delivery failures a limited number of times, using increasing delays with a bounded backoff schedule.
- Stop retrying after the configured retry limit is reached; record the final delivery outcome for operational diagnostics.
- Do not retry tokens explicitly reported by the provider as invalid, expired or permanently unregistered. Deactivate those tokens under D77.
- A transient failure must not deactivate a token or change the user's user-level push preference.
- Push retries/failures must not block, delay or suppress in-app and email delivery; those channels continue independently according to their preferences.
- Set exact retry counts, delay values and provider-specific response mapping during technical design. Do not expose retry configuration in the MVP user interface.


## Push delivery retry exhaustion (D80)

- When a push delivery attempt reaches its configured retry limit without success, mark that push-channel attempt as failed and stop further retries for that attempt; do not retry indefinitely.
- Retain the underlying notification in in-app notification history, subject to the existing 90-day retention and cleanup decisions (D68–D70). A failed push attempt must not delete, hide or mark the in-app notification as read.
- Keep in-app and email delivery independent of the push attempt's final outcome; each channel follows its own user preference and delivery result.
- Record the final push delivery outcome for operational diagnostics. Do not expose retry controls or a push-failure management screen in the MVP UI.


## User visibility of push delivery failures (D81)

- Do not display push delivery failure details, retry status, provider responses or technical diagnostics in the MVP user interface.
- Keep push delivery failure information internal for operational diagnostics.
- Continue to display the corresponding in-app notification normally, subject to existing in-app preferences and notification retention behavior.
- A push failure must not hide, delete, suppress or change the read/unread state of the in-app notification.
- Do not add push-failure warning banners, status indicators or user-facing troubleshooting controls in MVP.


## Push notification delivery history (D82)

- Do not add a separate user-facing push delivery history, push status page or delivery-log screen in MVP.
- Users continue to use the existing in-app notification history; do not duplicate notifications into a separate push-history store or view.
- Retain push-channel delivery outcomes internally for operational diagnostics only. Do not expose provider responses, retry details or delivery logs to users.
- This decision does not change the existing notification retention policy or the independent preference and delivery behavior of in-app, email and push channels.


## Internal push delivery diagnostics retention (D83)

- Retain internal push delivery diagnostic records for 30 days, then automatically delete expired records through scheduled cleanup.
- Keep this retention separate from the 90-day in-app notification retention policy (D68–D70). Expiring diagnostics must not delete, modify or change the read/unread state of in-app notification records.
- Store only minimum operational metadata needed for delivery troubleshooting, such as attempt timestamp, outcome category and non-sensitive provider error classification.
- Do not store notification message content, sensitive notification payloads or unnecessary personal data in push diagnostics.
- Keep diagnostics internal; do not expose delivery logs or diagnostic retention controls in the MVP user interface.


## Push diagnostics cleanup schedule (D84)

- Run internal push delivery diagnostics cleanup once daily.
- Delete only diagnostic records older than the 30-day retention period defined in D83.
- Process records in bounded batches so a cleanup run has a predictable workload; make the operation idempotent so reruns do not cause unintended effects.
- Run independently of the daily 90-day in-app notification cleanup (D69–D70). Push diagnostics cleanup must not delete, modify, delay or block notification cleanup or notification records.
- Do not add user-facing cleanup controls or a diagnostics archive in MVP.


## Push diagnostics cleanup failure handling (D85 — post-MVP)

- Defer cleanup failure-handling design until after MVP.
- Retry strategies, failure alerts, administrator recovery and related operational procedures are out of MVP scope and remain undecided.
- This deferral does not change the MVP requirements for 30-day diagnostics retention (D83) or daily bounded, idempotent cleanup (D84).
- Revisit these operational safeguards during post-MVP planning, consistently with the notification cleanup failure-handling deferral in D70.


## Privacy-safe push notification content (D86)

- Use concise, generic and privacy-safe push notification text by default across Android and iOS.
- Do not include rent amounts, tenant details, personal/contact information, property addresses, payment information, private message content, or other sensitive business/personal data in lock-screen previews or OS-level notification content.
- Require the user to authenticate in the app before displaying protected notification details or navigating to protected records. Re-check current authorization when the destination is opened.
- Apply the privacy rule consistently to notification title, body, preview, expanded notification, wearable/connected-device surfaces where supported, and any platform-generated preview.
- Do not depend on the user changing OS lock-screen preview settings as the application's privacy control. Generic content is the MVP default.
- Preserve useful notification context without exposing protected values; detailed information remains available only inside the authenticated, authorized app experience.


## Push notification tap behavior (D87)

- A push notification tap may route to its relevant in-app screen only after authentication and current authorization checks.
- If the user's session has expired, require sign-in first. After successful authentication, continue to the intended destination only if the user is still authorized.
- Re-check access when opening the destination; do not rely on permissions captured when the notification was created or sent.
- Notification payloads and deep links must not contain protected record details, sensitive values or credentials. Use only a safe routing reference and resolve protected data inside the authenticated app.
- If authentication fails, access has been revoked, or the destination is unavailable, show a safe fallback and do not reveal whether restricted records or details exist.
- Apply consistently to Android and iOS. Push delivery or tapping a notification must never bypass normal app authorization.


## Safe fallback for inaccessible notification destinations (D88)

- After a notification tap, if the target is unavailable, deleted, archived or no longer authorized for the signed-in user, show a generic message such as “This notification is no longer available.”
- Do not disclose protected record details, sensitive values, or whether a restricted/deleted record exists.
- Do not bypass authorization or offer a link that exposes the underlying record. Return the user to a safe, authorized screen.
- Apply consistently across web, Android and iOS, including after a sign-in redirect from an expired session.


## Fallback navigation after notification destination failure (D89)

- When a notification destination cannot be opened, show the safe unavailable message defined in D88 and provide a clear “Return to Notifications” action.
- The action returns the user to the existing notifications list, not a new or duplicate notification-history screen.
- Preserve the notification's existing read/unread state when destination navigation fails. Do not mark it read merely because the user tapped it or the destination could not be opened; apply the explicit read behavior already defined in D66.
- Require normal authentication and authorization before showing the notification list. Do not expose protected notification content in the fallback screen.

## Notification list preserves read state (D90)

- Opening or loading the full notifications list must not automatically mark any notification as read.
- Returning to the notifications list through the D89 “Return to Notifications” action must preserve every notification's existing read/unread state.
- Only explicit user actions change read state: successfully opening an individual notification, or selecting the separate “Mark all as read” action, as defined in D66.
- Failed destination navigation, an unavailable destination message, and merely viewing/returning to the list must never mark a notification read.
- Update read state and unread counts only after the corresponding explicit action succeeds; handle failures without showing a false read state.
- Enforce notification ownership and authorization server-side across web, Android and iOS.

## Paginated full notifications history (D91)

- On the full notifications page, load the 20 newest notification records initially.
- Provide a clear “Load more” action to fetch the next page of older notifications only when requested; do not load the entire notification history up front.
- Perform pagination server-side. Prefer a stable cursor using the notification creation timestamp and a unique tie-breaker, ordered newest first, to avoid duplicates or skipped records as new notifications arrive.
- Keep the existing newest-first chronological order across pages. Append older results without replacing already loaded records; handle repeated requests safely and prevent duplicate items.
- Loading the page, loading another page, or scrolling through notifications must not change read/unread state. Preserve state and follow D66 and D90: only successful explicit read actions change it.
- Keep the dashboard preview separate and capped at the latest three unread notifications under D65; this pagination decision applies to the full notifications page, not the compact dashboard preview.
- Respect the existing 90-day notification retention policy and enforce user/organization authorization on every page request. Do not expose restricted records or counts.

## Notification search deferred (D92)

- Do not provide search within the notifications page in MVP.
- Users browse notifications in newest-first order and retrieve older records using the D91 server-side “Load more” pagination.
- Do not add notification-specific search indexes, additional filters, search history or search-specific storage for MVP.
- Keep the notifications experience simple and reuse existing notification records and pagination infrastructure. Reassess search only if demonstrated user needs justify it.

## Fixed notification categories (D93)

- Use a small predefined set of notification categories in MVP: Rent & Payments, Lease, Maintenance, Property & Operations, and Account & Security.
- Show a subtle category label or icon on notification items. Keep the newest-first list and D91 pagination behavior unchanged.
- Do not add category filters, category management or user-configurable categories in MVP.
- Assign categories consistently when notifications are created. Categories are presentation metadata only; they do not grant access to records or alter user notification-channel preferences.

## One primary category per notification (D94)

- Assign exactly one primary category to each notification, selected from the fixed D93 category set.
- Display the same category label or icon consistently wherever that notification appears, including the compact dashboard preview and full notifications page.
- Do not show multiple category tags or provide category-specific notification settings in MVP.
- This presentation rule does not change notification ordering, pagination, read/unread behavior, channel preferences or access permissions.


## Notification category does not affect ordering (D95)

- Keep notifications in newest-first chronological order regardless of their primary category.
- Do not group notifications into category sections or sort by category.
- Category labels/icons remain visual identifiers only and must not change notification ordering.
- Apply the same ordering consistently in the compact dashboard preview and full notifications page.
- Preserve D91 server-side cursor pagination and append older records in stable newest-first order.


## Notification category icons and labels (D96)

- Give each of the five fixed D93 notification categories one consistent, simple icon.
- Pair the icon with the readable category label wherever a category is shown; do not rely on color or icon alone to communicate meaning.
- Keep the treatment subtle and visually consistent across web, Android and iOS.
- Use the same category icon/label mapping in the compact dashboard preview and full notifications page.
- Treat icons and labels as presentation metadata only. They do not affect authorization, notification ordering, read/unread behavior or channel preferences.


## Notification category color treatment (D97)

- Give each of the five fixed D93 notification categories a consistent, subtle semantic color treatment.
- Apply the same category-to-color mapping across web, Android and iOS, including the compact dashboard preview and full notifications page.
- Keep color secondary to the readable category label and the consistent icon required by D96; users must be able to identify the category without color.
- Maintain accessible contrast between category text/icons and their backgrounds in the light-theme MVP. Use restrained treatments such as a subtle tinted surface or accent rather than dominant/high-saturation blocks.
- Do not use category colors to imply urgency, severity, priority or delivery status.
- Treat color as presentation only; it does not change notification ordering, read/unread behavior, authorization or channel preferences.


## Notification timestamp display (D98)

- Show concise relative timestamps in notification lists, such as “5 minutes ago” or “Yesterday”, so users can scan recency quickly.
- Make the exact date and time available when a user opens the notification or accesses its timestamp details; do not replace the underlying precise timestamp with relative text.
- Localize relative wording and exact date/time formatting. Interpret and display notification times using the organization's timezone, consistently across web, Android and iOS.
- Ensure timestamps remain understandable and accessible to assistive technologies; do not rely on abbreviated or visual-only timestamp text.
- Keep the existing newest-first chronological ordering (D95) based on the underlying timestamp and stable pagination behavior (D91). Relative labels are display-only and do not alter ordering, read/unread state or retention.


## Relative notification timestamp refresh (D99)

- While the dashboard notification preview or full notifications list is visible, refresh the displayed relative-time labels automatically using lightweight client-side recalculation.
- Do not issue API requests, refetch notification records or persist data solely to refresh relative timestamp labels.
- Use a bounded, low-frequency update interval; the exact interval may be selected during technical design. Avoid high-frequency timers and unnecessary background work.
- Pause relative-label updates when the browser tab/mobile app is inactive or the relevant notification list is not visible. Resume updates when the app/tab and list become active/visible.
- Recalculate labels from each notification's original precise timestamp. Preserve D98 localization and organization-timezone rules, and keep exact date/time available in notification details.
- Timestamp refresh is presentation-only: it must not change notification records, read/unread state, notification order, cursor position, pagination results or retention.
- Apply consistently across web, Android and iOS, while respecting each platform's lifecycle/visibility behavior.

## Notification empty states (D100)

- On the full notifications page, when the user has no notification records available within the applicable retention period, show a clear, friendly empty state such as “You're all caught up” instead of a blank page.
- Do not create sample/demo notifications, fabricate counts, or add an unnecessary call-to-action when there is nothing the user needs to do.
- Keep the compact dashboard notification preview unobtrusive when there are no unread notifications. Do not render placeholder notification rows or an expanded empty list; retain the existing compact notification entry point and “View all” navigation as appropriate to the established layout.
- Distinguish a genuinely empty notification result from loading, network/server error and access-restricted states. Use the appropriate loading, error/retry or access behavior for those states rather than displaying the empty-state message.
- Apply consistently across web, Android and iOS, while preserving D65's three-unread preview limit, D91 pagination, D66/D90 read-state rules and existing authorization/retention behavior.

## Notification loading experience (D101)

- During the initial load of the full notifications page, show lightweight skeleton placeholders that communicate the expected list structure without resembling real notification content or implying a notification count.
- While a D91 “Load more” request is in progress, show a small loading indicator near the control. Keep previously loaded notifications visible and in place; do not replace the list with a page-level skeleton.
- If the initial request fails, show a clear error state with a retry action rather than the D100 empty state.
- If a “Load more” request fails, preserve all already loaded notifications, their chronological order and read/unread states, and offer a retry for the failed page request.
- Do not fabricate notification rows/counts, mark notifications read, discard loaded items, or advance the pagination cursor on a failed request. Append older records only after a successful page response, preserving D91 stable cursor pagination and duplicate prevention.
- Apply equivalent lightweight loading/error feedback on web, Android and iOS. Keep the compact dashboard preview consistent with its existing independent loading and three-unread limit; do not let its loading state alter the full notification history.
- Distinguish loading, successful empty results (D100), errors and access-restricted states. Loading indicators are presentation only and must not change authorization or notification data.

## Mark all notifications as read (D102)

- When the user explicitly selects “Mark all as read”, send the update to the server and apply the read-state changes only after the server confirms success.
- After success, immediately update unread indicators in the full notifications list and the dashboard's unread count/preview so both reflect the confirmed state. Do not require a page reload or a separate refresh.
- Keep every notification visible in the full notification history in its existing chronological position. Marking all as read must not remove records, navigate away, reset pagination, or unexpectedly change scroll position.
- If the operation fails, retain the prior read/unread state, keep the list intact and provide a clear error/retry action. Do not optimistically present an unconfirmed success.
- Apply consistently across web, Android and iOS. Preserve D66 explicit-action semantics, D90 read-state behavior, D91 pagination and server-side authorization.

## Individual notification read confirmation (D103)

- Opening a notification initiates the normal authentication and authorization checks for its destination. Mark that notification as read only after the destination is successfully authorized and opened.
- If the session has expired, require login first, then re-check current access before navigating. Mark the notification read only after the authorized destination opens successfully.
- If the destination is unavailable, access is denied, the record is no longer accessible, or navigation otherwise fails, preserve the notification's existing unread/read state. In particular, do not mark an unread notification as read merely because it was tapped.
- Keep the existing safe fallback message and “Return to Notifications” action for inaccessible destinations (D88–D89). Returning to the list must not change read state.
- Update unread indicators and counts only after the successful read-state change is confirmed by the server. Preserve D66 explicit actions, D90 list-opening behavior, D102 mark-all confirmation, D91 ordering/pagination and server-side authorization.
- Apply consistently across web, Android and iOS.

## Simple notification interactions (D104)

- Do not add separate action buttons (such as “View details”) to notification items in MVP.
- Keep the notification item itself as the interaction for opening its relevant destination.
- Reuse the existing authentication and authorization checks, safe unavailable-destination fallback and explicit read-state behavior defined in D66 and D87–D103; this decision does not weaken those protections.
- Avoid additional notification controls or interaction complexity in MVP. Apply consistently across web, Android and iOS.


## Minimal notification list actions (D105)

- Keep notification-list actions limited to opening an individual notification, explicitly marking all notifications as read, and loading the next page of older notifications.
- Do not add delete, archive, bulk selection or other notification-management controls in MVP.
- Preserve existing read-state confirmation, authorization, newest-first ordering and pagination behavior. This is a deliberate MVP simplicity choice and may be revisited during post-MVP review based on user feedback.
- Apply consistently across web, Android and iOS.


## Accessible notification interactions (D106)

- Make notification items and the existing actions (Mark all as read and Load more) usable with keyboard navigation on web, with a clearly visible focus indicator and logical focus order.
- Provide meaningful accessible names/announcements for notification items, read/unread state, category labels and loading/error feedback. Do not rely on color or icons alone to communicate category or read state.
- On Android and iOS, use platform-standard accessible controls and screen-reader labels/semantics. Ensure notification rows and actions have practical touch targets and do not require precise gestures.
- Preserve the simple MVP interaction model; do not add a separate accessibility settings panel or extra notification controls.
- Apply consistently to the dashboard preview and full notification list. Accessibility behavior must not change authorization, notification ordering, pagination or read-state rules.


## Concise notification item content (D107)

- Present the essential information in each notification item: a clear title, concise message preview, one primary category label/icon, a relative timestamp and a clear read/unread indicator.
- Limit long message previews to a modest number of lines so one item cannot dominate the list. Preserve the full relevant notification information for the authorized destination/detail experience when opened.
- Do not add secondary metadata, delivery diagnostics, extra tags or additional controls to notification rows in MVP.
- Keep the layout readable and responsive across web, Android and iOS, including narrow screens and text scaling. Do not truncate the title so aggressively that notifications become indistinguishable.
- Preserve D93–D98 category, ordering and timestamp rules, D104 simple tap interaction, D105 minimal actions and D106 accessibility requirements. Ensure assistive technology can access the meaningful notification text even when the visual preview is clamped.
- Treat preview length and density as a post-MVP usability-review item; no user-configurable density setting is required in MVP.


## Unread notification visual treatment (D108)

- Distinguish unread items from read items with a consistent, restrained visual treatment across web, Android and iOS. A small unread marker plus modest text emphasis is sufficient; avoid large badges or visually dominant cards.
- Do not communicate read/unread state through color alone. Provide an accessible text/semantic state for assistive technology, consistent with D106.
- Keep the treatment visually clear in the light-theme MVP and maintain readable contrast without competing with category labels or notification content.
- Treat this as presentation only. It must not change read-state behavior, ordering, pagination, notification counts or authorization.
- Revisit the visual treatment only if MVP usability feedback shows that users cannot reliably distinguish unread items.


## Preserve notification list position during background updates (D109)

- Do not automatically reorder, replace or prepend notification items while the user is actively reading or scrolling the full notifications list.
- If new notifications arrive while the page is visible, indicate discreetly that newer items are available; load them when the user explicitly refreshes or re-enters the list.
- On refresh/re-entry, return to the normal newest-first ordering and preserve the existing cursor-pagination safeguards from D91.
- Keep the current scroll position and already loaded items stable during passive updates. Do not introduce duplicates or gaps.
- Arrival of a new notification must not mark any notification as read or change existing read-state rules.
- Apply consistently on web, Android and iOS. This does not require a separate notification store, search, or user setting.


## Prevent duplicate notification actions (D110)

- While an individual notification is being opened, ignore repeated taps/clicks for that same item so duplicate navigation and concurrent read-state requests are not triggered.
- Show a brief, accessible in-progress state for the selected item. Restore interaction if navigation fails; preserve the existing read state unless the destination successfully opens and the server confirms the change.
- Prevent repeated submissions of Mark all as read and Load more while the corresponding request is pending. Keep unrelated notification items usable where safe.
- Update read indicators/counts or pagination only after successful server responses. On failure, preserve the prior state and provide the existing retry behavior.
- Apply consistently on web, Android and iOS. Do not add new user-facing controls or alter the rules in D91 and D101–D103.


## D111: Idempotent notification creation

- Generate at most one notification per intended recipient for the same underlying event and notification type. Use a stable event/idempotency key so retried jobs or repeated provider callbacks do not create duplicate in-app records or duplicate channel deliveries. Distinct meaningful state changes may create separate notifications. Preserve the existing per-channel delivery retry rules and notification retention.


## D112: Organization context in multi-organization notifications

- When a notification relates to an organization, show a concise organization name/context in the item when needed to distinguish it, especially for users who belong to multiple organizations. Keep this secondary to the title and message, omit it when redundant, and never reveal an organization or record the user is not authorized to access. Selecting the notification must establish/resolve the correct organization context and revalidate authorization before opening the destination; do not silently switch into an inaccessible organization.


## D113: Cross-device read-state consistency

- Treat notification read/unread state as user-account data, not device-local state. After a successful read action, synchronize the confirmed state to the user's other active sessions/devices on their next normal refresh or lightweight sync. Do not require real-time sockets or background polling solely for this purpose. If a device is offline, reconcile with the server on reconnect and do not overwrite a newer server-confirmed state with stale local state.


## D114: Notification language selection

- Render notification titles, standard system wording, category labels and timestamps in the user's selected application language where a translation is available. Use the MVP-supported English/Telugu translations; fall back to English for untranslated system wording. User-authored message excerpts retain their original language. Language choice affects presentation only and does not change notification content permissions, delivery preferences or ordering.


## D115: Recheck channel preferences at dispatch time

- For notifications queued for asynchronous delivery, evaluate the user's current channel preference and applicable push OS permission when the delivery attempt is dispatched, not only when the notification was first created. A preference disabled before dispatch suppresses that optional channel delivery; it does not delete the in-app notification or alter other channels. Mandatory account/security messages remain subject to the D71–D73 exception. Record the resulting channel outcome internally without exposing delivery diagnostics to users.


## D116: Notification destination context after organization changes

- If the user changes active organization while a notification destination is pending or before it opens, resolve the destination against the notification's organization context and re-check membership, role and record access at navigation time. If access is unavailable, use the safe D88 fallback. Never rely on a previously cached organization selection or stale authorization decision.


## D117: Consistent tenant invitation entry points

- Allow authorized organization users to start the same tenant-invitation workflow from either the Tenant directory or the relevant unit/lease context. Both entry points must use the same validation, invitation status, authorization, audit and notification behavior; the selected unit/lease context may prefill relevant fields but must not bypass required checks. Avoid duplicate invitation records when the same invite is already pending.


## D118: Guided lease creation with draft-first flexibility

- Use a five-step guided lease-creation flow covering property/unit and parties, lease terms/dates, rent and deposit allocation, review, and optional documents. Allow saving an incomplete draft and returning later; document upload/completion must not block an early draft save. Validate required fields before activation/finalization, clearly distinguish draft from active lease, and do not imply digital signing or approval is included in MVP.


## D119: Mobile-first operational capture, web-first administration

- Keep mobile focused on frequent daily operational work and field capture, including assigned tasks, maintenance updates, inspections, photos/documents and tenant-facing essentials. Keep bulk imports, dense reporting, complex configuration and administration web-first. Preserve the agreed core capabilities across platforms where needed; responsive layouts and role permissions remain consistent. This is a workflow-priority decision, not permission to remove required Android/iOS support.


## D120: Lease draft autosave and recovery

- Automatically save valid lease-draft changes in the background after a short inactivity/debounce period and when leaving a step where practical. Show a discreet Saving, Saved or Unable to save status with the last successful save time where useful.
- If saving fails, retain the user's current unsaved input for the active session, clearly indicate that it is not saved, and offer retry. Do not claim a draft is saved until the server confirms success.
- Reopening a draft restores the last successfully saved version. Use safe retry/idempotency behavior so network retries do not create duplicate drafts or overwrite newer server-confirmed changes with stale data.
- Autosave does not activate, publish, approve or sign a lease. Any transition out of Draft requires a separate explicit, authorized action and the required validation.
- Apply consistent behavior on web, Android and iOS, with accessible save-status feedback. This is a draft-editing convenience and does not change lease approval/signing scope.


## D121: Clear lease validation and error recovery

- Validate fields when the user completes a step and run a final server-side validation before any activation/finalization action.
- Place actionable, plain-language errors next to the relevant fields and provide a concise step-level summary when multiple issues exist. Clearly distinguish required and optional fields.
- Preserve entered values when validation fails; keep the user on the relevant step or provide a direct route back to it. Users may navigate between steps to correct information without losing draft data.
- Do not silently discard input or treat client-side validation as authoritative. The server must enforce the same business rules and return safe, understandable errors.
- Validation failure must not activate or otherwise change the lease's lifecycle state. This supports D118's draft-first flow and D120's autosave behavior.


## D122: Unsaved lease draft navigation warning

- If a lease draft has changes that are not yet confirmed saved, warn before the user navigates away, closes the page or exits the editing flow where the platform permits detection.
- Offer a clear choice to stay and retry saving, or leave knowing that only the last server-confirmed version will be available when the draft is reopened. Do not promise recovery of unsaved changes after leaving.
- Avoid unnecessary prompts when all changes are confirmed saved. Do not block normal navigation once save completion is confirmed.
- On mobile, use an accessible platform-appropriate confirmation that does not obscure the user's ability to return to the draft. This safeguard complements D120 autosave and D121 validation; it does not change lease lifecycle permissions.


## D123: Lease wizard progress and step navigation

- Display a clear five-step progress indicator for property/unit and parties, terms/dates, rent/deposit allocation, review, and optional documents.
- Let users return to any previously completed step without losing saved draft data.
- Unlock the next step when the current step's required fields pass validation; optional fields and optional document uploads must not block progress.
- Keep future steps visibly pending until prerequisites are met. Explain missing required information inline.
- Step navigation and progress indicators are navigation aids only; they do not activate, publish, approve, or sign a lease. Lifecycle transitions remain explicit and authorized.
- Preserve draft autosave and D121 validation/error-recovery behavior across web, Android, and iOS.


## D124: Lease draft preview

- Provide a read-only preview from the latest server-confirmed saved draft, using the same approved lease template and field formatting intended for the eventual document.
- Clearly display a prominent `DRAFT — NOT ACTIVE` status on the preview and any downloaded draft copy; include the saved-version context and preview generation time.
- If the user has edits still saving, indicate that the preview reflects the last saved version and offer the user to wait for saving before refreshing it.
- Refresh the preview after saved draft changes; do not present stale preview content as current.
- Previewing, printing, or downloading a draft does not activate, publish, approve, or sign a lease. Activation remains an explicit, separately authorized workflow.
- Keep the preview usable on web and mobile, with long documents scrollable and readable.


## D125: Lease draft list and discovery

- Provide an organization-scoped lease workspace that distinguishes drafts from active leases and any other lifecycle states already supported by the product.
- Each row/card shows only useful summary fields: property/unit, primary tenant or party, current status, last updated time, and creator/assignee where the viewer is authorized to see it.
- Sort by most recently updated by default. Offer lightweight filters for status and property; avoid advanced saved filters or complex table configuration in MVP.
- Empty, loading, and error states should guide the user to create a draft, adjust filters, or retry.
- Apply organization membership, role, assignment, and record-level permissions consistently to list results, counts, filters, and detail navigation. Never expose inaccessible records through metadata or search/filter options.
- Keep the layout responsive: compact list/table on web and readable cards or rows on mobile.


## D126: Discarding a lease draft

- Provide a clearly named `Discard draft` action only where the user has permission to manage that draft. Keep it visually and behaviorally separate from active-lease archive or termination actions.
- Require a confirmation that explains the draft will be removed and cannot be treated as an active lease. Do not discard on a single accidental tap.
- If edits are still saving, resolve or warn about the pending save before discard; do not silently lose a server-confirmed newer version.
- On confirmation, perform the discard through an authorized server operation and record an audit event with actor, organization, lease/draft reference, and timestamp. Do not expose private draft contents in the audit display.
- Do not automatically discard old drafts or provide bulk discard in MVP. Retention/legal hold rules for drafts can be reviewed before production policy is finalized.
- After success, remove the draft from the active draft workspace and show a clear confirmation; on failure, preserve the draft and explain how to retry.


## D127: Separate active-lease lifecycle actions

- Never reuse `Discard draft` for an active lease. Draft discard, active-lease termination/cancellation, and archival are distinct actions with distinct permissions and confirmation language.
- For an active lease, provide a separate authorized end/termination workflow. Require an effective date and a reason, show a concise impact summary (including that future rent scheduling/lease status will be affected), and require explicit confirmation before submission.
- Preserve the lease record, prior versions, rent schedules, payment records, maintenance references, and audit history. Ending a lease must not physically delete or rewrite historical financial records.
- Apply configured organization approval requirements where relevant; do not invent a universal approval threshold. Record actor, organization, action, reason, effective date, timestamp, and resulting status in the audit trail.
- If the operation fails, keep the current lease state unchanged and explain the failure. Show the resulting status only after server confirmation.
- Detailed legal notice, deposit settlement, and jurisdiction-specific termination rules remain subject to separate product/legal decisions; this workflow is not a substitute for them.


## D128: Ended lease history

- Keep ended/terminated leases discoverable in a distinct `Past` or `Ended` view, separate from current active leases and drafts.
- Default ended lease details to read-only for routine users. Preserve access to the agreement, prior versions, rent schedule, payment records, deposit records where available, and related maintenance/inspection history according to existing permissions.
- Provide simple status/property/date filters consistent with the lease workspace; do not mix ended leases into active-lease counts or upcoming operational reminders.
- Do not automatically delete or archive ended leases after an arbitrary fixed period in MVP. Retention and legal-hold policy will be decided before production.
- Any correction or reopening of an ended lease must use a separately authorized, explicit, audited workflow; ordinary editing must not silently reactivate or alter historical records.
- Apply current organization membership and record-level authorization whenever past lease data is opened or exported.


## D129: Lease activity timeline

- Provide a lightweight, read-only activity timeline for key lease lifecycle events: draft created/updated, preview generated, activated, amended, ended/terminated, and discarded where applicable.
- Each visible event shows a concise action label, actor (when authorized and available), and timestamp displayed in the organization's timezone. Preserve the underlying event timestamp consistently for audit purposes.
- Do not expose private document contents, sensitive field values, or details the viewer is not authorized to access. The timeline is a summary, not a replacement for the security/audit log.
- Show events in chronological order with the newest event easiest to find; use pagination or bounded loading for long histories rather than loading an unlimited timeline.
- Timeline access follows the same organization, role, and lease-record permissions as the lease itself. Failed operations that did not change lease state should not appear as successful lifecycle events.


## D130–D137: Lease lifecycle and operational consistency

### D130 — Lease party types and portal access
- Identify legal tenants, guarantors and occupants as distinct party relationships in lease creation, details and tenant records.
- Only legal tenant parties are leaseholders and receive the lease-party tenant portal experience by default. Guarantors and occupants do not receive portal access unless a separate explicit access relationship is authorized.
- Identify the primary contact separately; primary-contact status does not grant additional financial or document permissions.
- Apply the same relationship and access rules to web, Android, iOS, notifications, exports and offline data.

### D131 — Unit occupancy conflict protection
- Permit only one exclusive active occupancy arrangement for a unit at a time. Multiple legal tenants sharing the unit must be parties to the same lease, not competing active leases.
- Check proposed lease dates and current occupancy on the server within a transaction with appropriate locking/serialization. Concurrent create/activate requests must not bypass the overlap rule.
- Show a clear conflict and the conflicting lease's safe summary to authorized users; do not disclose another organization's or unauthorized tenant's details.
- Preserve historical leases; do not treat a past or non-overlapping lease as a conflict.

### D132 — Renewal and amendment history
- Treat renewal/extension and material changes to active lease terms as explicit, authorized lifecycle operations, not ordinary edits to historical terms.
- Create a new version with effective dates and preserve prior terms, generated agreement document/version, rent schedule history and audit events.
- Show the current effective version prominently and make prior versions available read-only to authorized users.
- Apply the organization's configured approval policy where relevant. A renewal or amendment must not be treated as digitally signed/approved in MVP.

### D133 — Lease template version snapshots
- Each generated draft records the exact template identifier/version and the lease data snapshot used to generate it.
- Changes to a system or organization template affect future drafts only; they do not silently alter existing drafts or generated documents.
- An authorized user may explicitly regenerate a draft from a newer template/version. Show that this replaces the current draft document version while preserving prior generated versions and activity history.
- Keep generated drafts clearly marked Draft / Not active; template editing does not activate, approve or sign a lease.

### D134 — Move-in and move-out checklists
- Provide a guided standard checklist for move-in and move-out, covering the applicable tenant onboarding, verification, inspection, inventory, utility and financial reconciliation steps already in scope.
- Organizations may mark supported steps required or optional; do not allow a checklist setting to bypass legal, security or record-authorization requirements.
- Track joint tenants' individual onboarding/completion steps independently where the step concerns an individual, while keeping unit-level inspection/inventory steps shared where appropriate.
- Show incomplete steps and responsible role clearly. Checklist completion is operational tracking and does not itself approve/sign an agreement or silently activate/terminate a lease.

### D135 — Rent schedule changes
- Version rent schedules and record their effective dates and authorized actor.
- By default, a schedule change applies prospectively to rent dues that have not yet been generated. Existing generated dues, payments and allocations remain unchanged.
- Correcting an already-generated due requires a separate authorized correction with reason, approval where configured and an audit trail; never silently rewrite financial history.
- Clearly preview the affected future periods before confirming a schedule change. Detailed proration, rent-increase calculation and allocation math remain pending product-owner decisions.

### D136 — Safe rent due generation
- Generate rent dues from the effective schedule using the organization's timezone and a stable schedule/period identity.
- Generation must be idempotent and safe to retry; repeated jobs, concurrent workers or manual retries must not create duplicate dues for the same lease/schedule/period.
- Use bounded background processing and preserve a traceable generation outcome. A failed generation must be safely retryable without duplicating successful periods.
- Due generation creates accounting records only; it never charges a tenant or initiates a payment.

### D137 — Lease expiry and renewal reminders
- Use configurable advance reminders for upcoming lease expiry/renewal, routed to authorized organization users and relevant tenant parties according to notification permissions.
- Reminders are informational and do not renew, extend, terminate or close a lease automatically.
- Expiry and renewal actions remain explicit, authorized and audited. Do not infer consent or create a new term because a reminder was delivered or ignored.
- Preserve the original term and history when a lease reaches its end date; final date semantics and any jurisdiction-specific consequences require separate product/legal confirmation.


## D138–D142: Lease dates, rent calculations and deposits

### D138 — Inclusive dates and partial-period proration
- Treat lease start and end dates as inclusive calendar dates in the organization's timezone. A lease ending on a date remains valid for that calendar date.
- For a partial first or final billing period, calculate daily rent as scheduled period rent divided by the number of calendar days in that billing period, multiplied by chargeable occupied days within the inclusive lease dates.
- Round the resulting charge once to the currency's supported minor unit. Show the billing period, total days, chargeable days, daily rate and rounded amount before confirmation.
- Do not use device timezone or elapsed 24-hour durations to determine calendar-day occupancy. Legal/contract terms that require a different treatment must be explicitly represented and reviewed before production.

### D139 — Custom intervals and rent increases
- A custom schedule requires a positive interval length, explicit unit, first due date and clearly defined period boundaries; reject zero/negative or ambiguous schedules.
- Rent increases are explicit, authorized, versioned changes with a fixed amount or percentage, effective date and reason. Preview affected future dues before confirmation.
- Apply increases prospectively to not-yet-generated dues. Never silently alter generated dues, payment allocations or prior schedule versions.
- Do not automatically apply market, inflation or index-linked increases in MVP. Any such clause must be manually reviewed and entered as an explicit schedule change.

### D140 — Split-rent rounding and overpayment credits
- Calculate each tenant's configured share for a rent due and allocate rounding remainders using the largest-remainder method so individual allocations always sum exactly to the lease-level due.
- Round to the supported currency minor unit; show each party's responsibility and the aggregate due clearly.
- Keep unapplied overpayments as credits at the same responsibility scope: lease-level for shared rent, individual responsibility for split rent. Do not automatically refund, transfer credit between tenants or offset an unrelated tenant's obligation.
- Changes to split shares apply to future dues by default. Existing due allocations or credits can change only through an explicit authorized correction with reason, applicable approval and audit history.

### D141 — Simple, non-compounding late fees
- Late fees are optional and disabled unless an organization explicitly configures them.
- MVP supports either a fixed amount or a percentage of the overdue rent amount, applied once per rent due after its configured grace period. Do not compound fees or accrue them daily/repeatedly.
- Display the grace-period end, fee basis, rate/amount and resulting fee before the rule is enabled; identify fees separately from rent principal.
- A fee correction/waiver requires an authorized action, reason and audit history. Organizations must configure only terms permitted by applicable law and their agreement; legal requirements take precedence.

### D142 — Joint-tenant deposit contribution and settlement
- Record deposit contributions against the contributing lease party when known; show the contribution ledger separately from rent.
- Default refund and deduction allocation is proportional to recorded contributions. Do not assume equal shares when contribution evidence is missing.
- If contribution data is unavailable or an agreed allocation differs, an authorized user must enter explicit per-party amounts and a reason. Validate that allocations reconcile to the total transaction.
- Preserve supporting evidence, actor, timestamp and approval where configured. Refunds/deductions are append-only transactions; never silently rewrite contribution history or redistribute a party's amount.

These defaults require jurisdiction-specific legal review before production and must not override mandatory law or the signed contract.


### Manual rent payment capture and receipt — confirmed defaults (D143–D157)
- Record only payments an authorized user confirms were actually received; do not build gateway checkout, auto-debit or bank-feed integrations in MVP.
- Capture positive amount, currency, actual received date, method (Cash/UPI/Bank Transfer/Cheque/Card/Other), optional reference and note. Never collect card/bank authentication secrets.
- Store received date separately from record-created timestamp; use organization timezone for date interpretation.
- Generate a unique organization-scoped receipt number after successful save; never reuse numbers after reversal and allow gaps.
- Generate a downloadable/shareable receipt from the committed record. Label it as a payment receipt, not a tax invoice or proof of bank settlement.
- Preserve original receipt and payment history; any correction/reversal is a linked audited event, never a silent overwrite or deletion.
- Show fully allocated, partially allocated and unallocated states distinctly. Keep unallocated funds visible to authorized users; do not auto-allocate before allocation policy approval.
- Warn about likely duplicate records but do not auto-merge/reject based on similarity; use idempotency for retries.
- Provide a paginated, permission-filtered payment list with newest received first and basic property/lease/tenant/date/method/allocation filters.
- Enforce D01–D04 shared/split-rent tenant visibility for payment rows, payer identity, receipts and private references.
- Preserve form data on validation/network errors and require an explicit save confirmation.

**Blocked pending product-owner approval:** partial-payment allocation order and scope; allocation across rent/fees/deposits; cheque clearance; overpayment/advance credits; correction/reversal/refund/chargeback policy and authority; external reconciliation scope. Do not implement assumptions for these items.


### Rent collection UX and statement defaults (D158–D172)
- Show a clear allocation preview before committing a payment: FIFO order, rent dues covered, remaining amount and any unapplied credit. The user must confirm the allocation; the server validates scope and order.
- Payment and rent due details show separate statuses for receipt, allocation, cheque clearance and reconciliation; do not collapse these into a misleading single “paid” label.
- Balance cards distinguish total due, allocated/paid, unapplied credit, outstanding and overdue. Show pending cheque clearance separately.
- Provide read-only statements with period selector, opening/closing balance and linked transaction details. PDF is available to permitted tenants and organization users; CSV is organization-user-only with export permission.
- Use accessible status labels and clear explanations for Pending Clearance, Unapplied Credit, Reversed, Refunded and Under Review. A dispute flag never implies that a balance is waived.
- Preserve filters and statement period when navigating between a balance summary and its transactions; never expose restricted split-rent transaction rows in aggregated views.
## Rent collection UX addendum — D173–D177

- **Opening balance and import:** provide a distinct opening-balance workflow with as-of date, responsibility scope, amount, reason and evidence/source. Historical transaction import is a separate staged workflow: upload, validate, preview row-level outcomes/duplicates, then explicitly commit. Clearly label imported history and never present it as a newly issued receipt.
- **Waiver/write-off:** use a dedicated adjustment flow, separate from Record Payment and Refund. Show affected due/fee, full/partial amount, reason, approval requirement and resulting balance before confirmation.
- **Tenant dispute:** allow tenants to flag a visible due/payment with a reason and optional evidence. Show Under Review and the recorded response/outcome; explain that submission does not automatically pause due dates, fees or payment obligations. Keep internal notes private.
- **Statements:** offer on-demand statement generation/download only. Do not add scheduled statement delivery or monthly email controls in MVP.
- **Backdating:** show the permitted date window and clearly explain when Owner/Admin authorization is required. Display received date separately from record/posting date. Previously issued statement records remain identifiable; later statements include linked corrections rather than silently replacing prior issuance history.

## Rent reminder and backdating UX — D178–D181

- Organization settings show the 30-calendar-day backdating default and allow Owner/Admin configuration. Explain the exceptional authorization/reason flow for older dates.
- Show the tenant reminder schedule (7 days before, due date, 3 and 7 days overdue) in a simple organization settings section; allow authorized Owner/Admin to adjust or disable optional reminders.
- Reminder wording and previews must respect shared/split responsibility visibility. Shared lease notices clearly say “Shared lease”; split notices show only the signed-in tenant's responsibility.
- Internal overdue alerts and follow-up tasks appear only in authorized finance workspaces. Clearly label them as internal operational follow-up, not legal notices or enforcement.

## Payment confirmation and overdue follow-up UX — D182–D185

- After a payment is successfully saved, show its receipt and send a privacy-scoped confirmation. A pending cheque uses clear Pending Clearance wording and must not appear as cleared/paid.
- Reminder messages for partially paid dues display the current remaining balance, not the original amount. Suppress further routine reminders once fully settled.
- Internal overdue tasks show the designated assignee or finance queue; reassignment controls are available only to authorized users and show a clear audit/activity record.
- If a due/payment is Under Review, use neutral reminder wording such as “This balance is under review”; do not suggest the dispute has been decided or that charges have been paused.

### Rent collection controls UX (D186–D189)
- At 7 days overdue, show a concise Owner/Admin alert alongside the existing finance workflow; avoid repeated escalation noise.
- Tenant payment-proof upload is clearly labelled “Evidence submitted — payment not confirmed.” Show review status and avoid changing paid/outstanding indicators until finance records a verified payment.
- Finance-only ledger actions are hidden/disabled for unauthorized roles and always rechecked server-side. Tenant screens provide evidence/dispute submission, not payment confirmation or ledger editing.
- Receipt download requires sign-in and current access. Users may share the downloaded PDF using their device/browser share options; never display a public share link.

### Payment evidence review UX (D190–D193)
- Evidence is private and shown in the due/payment claim's evidence history; communicate that retention follows applicable financial-record/legal requirements.
- Finance review actions are Accepted, Rejected and More Information Required; require a reason and clearly state that this review does not record or confirm payment.
- Support additional evidence submissions without replacing earlier files. Display each submission's timestamp and review history.
- Notify the submitting tenant when status changes. Keep push/email previews generic; show outcome and reason only in the authenticated app after access checks.

### Financial audit and export UX (D194–D197)
- Financial history and audit details are read-only, chronological and permission-scoped; distinguish committed financial events from attempted/failed operations.
- Authorized finance users can export the currently filtered payment/allocation results to CSV. Clearly show the applied date range and filters before export.
- Confirm export completion/failure without exposing file contents or sensitive data in notifications. Downloads use authenticated/private access.
- Failed actions show a safe, actionable error and preserve entered form data where appropriate. Never show a success receipt, paid state or updated balance for an unsuccessful operation.

## Financial reporting and rent performance UX — D198–D201

- Provide a compact Rent Collection Summary with monthly/custom date range controls and clearly separated Due, Collected/Allocated, Outstanding, Overdue and Unapplied Credits metrics. Never visually net unapplied credits into outstanding.
- Provide property performance drill-down from property to optional building and unit, showing only data the signed-in user is authorized to access. Preserve report date range and filters when navigating back.
- Aging report presents 1–30, 31–60, 61–90 and over-90-day buckets with outstanding amounts, counts and clear as-of context. Partially paid dues show only their remaining balance; fully settled dues are excluded.
- PDF/CSV export is available only to authorized users. Before generation, summarize report type, date range, filters and included scope; show success/failure safely and require authenticated access to retrieve the file.
- Keep currency, organization timezone, report generation/as-of timestamp and applied filters visible. Distinguish unavailable data, zero values, loading and errors.

## Financial report accuracy and drill-down UX — D202–D205

- Clearly label the collection date basis as received/cleared date; show pending cheques separately and exclude them from collected totals until cleared. Where useful, show recorded date separately from received/cleared date.
- Outstanding and aging reports display an explicit “As of” date and organization timezone. Explain that balances reflect events effective on or before that date.
- Generated report history shows generation time, selected period, filters and as-of context. New reports reflect eligible later-recorded corrections; prior snapshots remain available and visibly unchanged.
- Make summary metrics clickable only where the user has permission. Drill-down lists the contributing dues, payments, allocations, credits and adjustments, with totals that reconcile to the selected metric.
- If some source records are inaccessible, do not leak their existence or values; show only permitted aggregate/detail consistent with the user's scope.

## Financial report currency, precision, completeness and access history — D206–D209

- Show the organization's configured currency clearly on report totals, rows, filters where relevant and saved snapshots. For multi-currency data, show separate labeled currency totals; never display a misleading combined total (D206).
- Format amounts using the same currency precision as the ledger. Use consistent rounding so displayed summaries reconcile with their details (D207).
- Provide distinct states for “No activity” (complete data, zero results), “Data incomplete/pending” and “Data unavailable.” Do not render missing values as zero or imply a complete report when source data failed to load (D208).
- Sensitive report and snapshot views should create an access-audit event. Keep this distinct from export history; show report access history only to authorized audit/administrative roles (D209).
- Explain multi-currency and data-completeness limitations in the report context without exposing inaccessible source records.

## Saved report views and organization templates — D210–D213

- Provide a simple “Save view” action for personal report configurations. Clearly distinguish saved filters/settings from generated report snapshots; opening a saved view refreshes data and rechecks current access (D210).
- Provide an organization template area for authorized Owners/Admins to create, edit and publish reusable report configurations. Mark organization templates distinctly from personal saved views (D211).
- Applying a template or saved view must not bypass filters, current role permissions, property assignment or shared/split tenant visibility. If access has changed, show only currently permitted data and explain unavailable filters where appropriate.
- Report and snapshot links require sign-in and current authorization. Do not offer public-link or “anyone with link” sharing (D212).
- Do not show scheduling or automatic email-delivery controls in MVP. Reports are generated on demand; permitted users may manually export them (D213).

## Saved-view limits, template lifecycle and retention — D214–D217

- Show the personal saved-view count and 20-view limit. When the limit is reached, offer explicit deletion or replacement; never silently overwrite (D214).
- Organization template management provides clear edit, unpublish and retire actions for authorized Owners/Admins. Explain that changes affect future use and do not alter previously generated snapshots (D215).
- When a saved view contains a filter the user can no longer access, show which filter needs adjustment and keep the saved view intact. Disable report execution until the user corrects it; do not silently drop the filter or broaden results (D216).
- Report history should communicate the applicable retention policy where useful. Any authorized deletion/expiry must be auditable and must respect legal holds/retention obligations; do not imply snapshots disappear under an arbitrary short default (D217).

## Report privacy, saved-view ownership and template retirement — D218–D221

- Render only fields and records the current user is authorized to see. Do not expose restricted values through totals, charts, grouping, filter options, drill-down counts, exports or snapshot downloads. Where a requested aggregate could disclose sensitive small-group details, suppress or safely generalize it (D218).
- Personal saved views appear only to their creator. Clearly distinguish them from shared organization templates (D219).
- Retired templates are labeled as retired in historical report context and are not offered for new report runs. Preserve historical report/snapshot display without implying the retired template is currently available (D220).
- Audit history is read-only to ordinary users. Authorized audit roles may inspect events; no edit/delete controls are presented for audit records (D221).

## Report usability and delivery — D222–D235

- Date controls offer This Month, Last Month, This Quarter, This Year and Custom Range. Explain that dates follow the organization's timezone (D222/D229).
- Remember last-used filters for each report and organization for convenience. Keep this separate from personal saved views; allow users to change filters and always revalidate permissions (D223).
- Summary cards/charts load independently from paginated detail tables. Use server-side totals and stable sorting; do not attempt to render entire histories at once (D224/D227).
- Temporary failures show a concise error and Retry action. Preserve selected dates, filters, sort and page context where safe; retrying is read-only (D225).
- Provide the standard report catalogue listed in D226; do not expose custom report-builder controls in MVP.
- Offer PDF and CSV only where the user has the corresponding export permission. Explain PDF for readable statements/summaries and CSV for tabular analysis (D228).
- Export must use the same visible filters, dates, currency and permissions as the current report. Recheck access before creating the file (D230).
- Label live/on-demand results and generated snapshots distinctly; show generation/as-of context and preserve earlier snapshots after refresh (D231).
- Distinguish loading, “No activity,” incomplete data, unavailable data and retryable errors (D232).
- CSV output is safely encoded against spreadsheet formula execution (D233).
- Ensure keyboard operation, screen-reader labels, adequate contrast, responsive tables and accessible chart summaries (D234).
- Keep report columns purposeful and never expose unnecessary contact details, documents or restricted tenant information (D235).


## Data Import experience — D236–D249

Use a guided import workflow: choose entity/type → download or select template → upload CSV/XLSX → map columns → validate → preview → confirm → monitor results. Clearly state supported formats and 10 MB/10,000-row initial limits before upload.

The preview must distinguish new records, explicitly selected updates, duplicate/ambiguous matches, skipped rows and validation errors. Show normalized values and before/after changes for updates; no data is written until the user confirms. Provide row-level downloadable error details with sensitive fields masked according to permissions.

After commit, show queued/processing/completed/partially completed/failed status and progress where available. Explain that valid rows may be imported while invalid rows are skipped. Allow corrected failed rows to be retried without repeating successful rows. Do not offer destructive batch rollback; link users to the normal correction workflow.

Use clear actionable validation messages, preserve mapping and source context after recoverable failures, and support keyboard/screen-reader operation and responsive layouts. All controls and results remain permission-scoped. Use organization timezone and currency labels in previews; reject ambiguous date formats rather than guessing.


## Bulk operations and export experience — D250–D264
- Keep bulk workflows web-first. Entry points appear only when the user has the corresponding operation-specific permission and the selected list contains eligible records.
- Use a consistent flow: select eligible records → configure action → review exact target count/scope/settings → confirm → monitor job → inspect per-item results. Preview clearly separates eligible, excluded, duplicate, inaccessible and invalid items without exposing restricted data.
- Show a clear warning that execution is not an atomic rollback. Permit cancellation only while queued and before processing starts; after start, show progress and final per-item outcomes.
- Bulk notification preview includes recipient count/list where authorized, channel, language, template and rendered content. Never reveal recipient addresses to other recipients.
- Bulk document upload requires users to map each file to a record and category explicitly. Show validation failures and preserve successful independent uploads; no filename-based guessing or silent replacement.
- Export confirmation summarizes format, selected columns, filters, date range and scope. Show queued/processing/ready/failed/expired states, row count and expiry; retrieval requires sign-in and current authorization.
- Distinguish no eligible records, all skipped, partial completion, complete success and failure. Provide safe retry only for failed items using idempotency protection; do not repeat successful items.
- Provide accessible keyboard selection, clear selection counts, responsive progress/results tables and non-color-only status indicators. Do not make mobile a prerequisite for complex bulk administration.


## Support ticket experience — D265–D281
- Provide a simple authenticated ticket form with category, subject, description, optional explicit organization/property context and optional attachments. Explain which support team can see the ticket before submission.
- Ticket detail separates customer-visible conversation from support-only internal notes. Customer views never render internal notes, internal attachments, support queue details or private reviewer metadata. Support UI labels internal notes prominently before submit.
- Requester list shows only the requester's tickets. Organization ticket views show only explicitly linked organization/property tickets and only to authorized members. Personal/account tickets are excluded from organization queues.
- Support workspace provides authorized queue, assignee, category, priority and status filters; server-side pagination and search. Support-only controls are not shown to customers and remain server-authorized.
- Show clear status timeline, last update, customer-visible resolution summary and a Reopen action for seven calendar days after resolution. After the window, offer a new related ticket rather than modifying a closed conversation.
- Attachment controls show accepted formats, 10 MB/file and five files/comment defaults, upload/scan status and retry errors. Downloads require sign-in and current ticket authorization.
- Notifications are sent only for customer-visible events, with safe previews and no internal-note or sensitive attachment content. Display ticket acknowledgement even if email delivery fails.
- Distinguish empty, loading, permission-denied, unavailable, validation and network-error states. Preserve draft text and safe attachments on recoverable failures; do not report a ticket/comment as submitted until persisted.


## Help Centre experience — D282–D297
- Provide a Help Centre landing page with role/topic categories, search, featured getting-started guides and a clear Contact Support entry point.
- Default article language to the selected app language. If unavailable, clearly label the available language and offer a language switch; never imply an unreviewed translation exists.
- Search results show title, concise summary, topic and language. Search published content only; support curated cross-language terms and synonyms without promising AI semantic translation.
- Article pages use accessible headings, lists, numbered steps, descriptive links, meaningful image alt text and mobile-responsive reading width. Instructional images have equivalent text.
- Contextual help appears near relevant workflows and empty/error states; it opens the relevant article without bypassing normal authentication or permissions.
- Include optional Yes/No helpfulness feedback. Contact Support opens a ticket draft and may include article/page context only after the user confirms; never submit automatically.
- Platform content administration supports language-specific draft, preview, review, publish, unpublish and archive states with version history and reviewer/publisher attribution. Organization users do not manage global content.
- Show loading, no results, search unavailable, article retired/not found and permission-required states clearly. Keep drafts/archived articles out of ordinary navigation/search.


## Privacy and data protection experience — D298–D316
- Provide a concise Privacy Notice during account creation and an always-available link in account settings. Show language, version/effective date and clear explanations of purposes, sharing, retention and privacy-request channels.
- Keep optional analytics/marketing preferences separate from essential account, security and tenancy notifications. Clearly explain that required service messages cannot be disabled through optional preference controls.
- Provide a Privacy & Data page showing available profile corrections, privacy-request creation/status and links to applicable policies. Require identity verification before delivering personal-data copies or completing sensitive requests.
- Privacy-request flow: choose request type → identify relevant account/data scope → explain request → verify identity → submit → track status and reviewer clarification/decision. Do not promise automatic deletion or instant completion.
- When requests are partially fulfilled or rejected, show a clear explanation of retained categories and reasons where safe and appropriate. Keep internal reviewer/security notes private.
- Data exports are generated privately and delivered through authenticated, expiring access. Preview the included scope and explain exclusions of third-party, internal-only and legally restricted data.
- Use generic notification previews, masked sensitive fields and deliberate reveal for sensitive information. Do not place secrets or unnecessary personal data in logs, analytics, URLs or support-ticket context.
- Make privacy controls and notices accessible on web and mobile, keyboard/screen-reader friendly, and available in supported languages. Provide distinct pending, clarification, approved, partially fulfilled, rejected, completed and failed states.
- Do not imply that deletion is immediate across immutable backups; communicate that backup copies expire under the documented backup lifecycle and applicable requirements.


## Backup and Recovery UX / operational states
- Backup and restore controls are platform-operations-only, not part of landlord, manager or tenant navigation.
- Authorized operators need clear states for queued, running, completed-and-verified, failed, partial/unverified, expired and restore-validation-required. A queued or merely completed job must not be described as verified recoverable.
- Restore workflow must show source recovery point, target environment, impact/maintenance warning, required approval, validation checklist and explicit cutover confirmation.
- Show recovery objectives as provisional operational targets, not guaranteed service levels. Keep incident details and backup metadata hidden from ordinary organization users.
- User-facing service notices should be privacy-safe and should not expose infrastructure secrets or sensitive backup details.


## Offline Mobile UX requirements
- Show a persistent unobtrusive Offline indicator, last successful sync time and pending-work count.
- Label locally saved drafts “Saved on this device — not yet synced”; never display queued work as confirmed or completed until server acknowledgement.
- Provide per-item Pending, Syncing, Synced, Needs attention and Failed states, with manual retry and concise conflict explanations.
- Preserve drafts after temporary failures and cache expiry; warn before logout/account removal if pending work remains. Require explicit discard when the user chooses not to sync.
- Explain when a screen/action requires connectivity. Do not offer disabled financial, lease, account/security or permission-changing actions as offline-capable.
- If access is revoked while the device is offline, block the affected records/actions when the server can next be reached and clear unauthorized cache; do not imply remote revocation can instantly erase an offline device.


## Application Security UX requirements — D351–D368

- Authentication and recovery forms use generic account-safe responses, accessible validation, progressive throttling messages and clear retry guidance without confirming account existence.
- MFA setup/change screens explain the selected email/mobile method, verification state and recovery implications. Show organization-required or platform-required MFA clearly; do not offer a bypass control.
- OTP entry supports resend only after the server-defined cooldown and communicates expiry/attempt limits without exposing codes. Consumed/expired codes cannot be reused.
- Session/security settings show current-session status and provide logout. Do not imply device/session controls that are not implemented; explain that password reset/security recovery revokes active sessions.
- Sensitive account and privileged actions request recent authentication/MFA when required and then continue through existing role/approval flows.
- Permission-denied states are neutral and do not reveal whether another organization's record exists. Preserve safe form state on recoverable errors.
- File controls show upload validation/scan progress and safe failure states. A successful upload is not a public link; preview/download is available only while currently authorized.
- Avoid displaying secrets in URLs, error messages, notification previews, analytics or support diagnostics. Security/audit details appear only to authorized operators.
- Mobile authentication credentials are stored through OS-backed secure storage; offline cache follows D339 and never shares credentials with ordinary app storage.

## Monitoring and operational observability UX requirements — D369–D386

- Restricted operations dashboard summarizes availability, request latency/error trends, database/resource health, queue/job state, storage, notification delivery and backup freshness.
- Alert inbox groups duplicate events, displays severity, affected service/environment, first/last occurrence, concise impact, acknowledgement/owner and runbook link. Acknowledged is distinct from resolved.
- Job operations view shows safe job reference/type, queued/running/retrying/succeeded/failed state, age, attempts and safe failure reason. Retry controls appear only where the job is idempotent and retry is authorized.
- Health/readiness endpoints are machine-facing and do not become public diagnostic pages. Detailed component diagnostics require operator authorization.
- Error detail views show sanitized stack/context, release/environment and correlation ID; sensitive payloads and secrets are never rendered.
- Clearly distinguish a current outage, degraded dependency, stale metric, monitoring-data gap and normal zero activity. Do not show “healthy” when telemetry is missing or stale.
- Observability controls are not exposed in ordinary landlord, property manager, staff or tenant navigation. No public status page or product analytics/session replay in MVP.

## E15-S06 — Deployment and Release UX Requirements

- Platform release tools are restricted to authorized engineering/operations users and are not exposed in landlord, property manager, staff or tenant navigation.
- Release overview identifies environment, release/version, commit/artifact, deployment state, migration state, start/completion time, approver/operator and verification result.
- Explicit deployment states: queued, awaiting approval, deploying, verifying, succeeded, failed, rolling back/rolled back, or requires operator action. Do not show success until readiness and required smoke checks pass.
- Show staging-to-production promotion boundary and require explicit production approval. Display exact candidate artifact and commit before approval; avoid ambiguous “latest” selection.
- Migration status distinguishes pending, running, completed and failed, with safe error summaries and runbook references. Never expose secrets, raw tenant data or unrestricted database diagnostics.
- Failed release experience preserves evidence and gives safe next steps: stop promotion, inspect health/migration status, retry only idempotent steps, roll back only when compatibility is confirmed, otherwise use forward-fix/recovery.
- Feature-flag controls, if present, show owner, purpose, environment, current state and removal/review date; they do not imply authorization changes.
- Track Android/iOS separately by version/build, signing/release approval, store track/status and staged rollout. Distinguish OTA update from required native store build.
- Release notes are concise and user-facing; operational diagnostics, secrets and internal infrastructure details remain restricted.
- Include loading, stale-data, forbidden, failed and unavailable states; controls are keyboard accessible and responsive. No public deployment console/status page in MVP.

## E15-S07 — Production Readiness and Launch Governance UX

- Provide an operator-only readiness dashboard grouped by environment and gate category: ownership, infrastructure/dependencies, security/privacy, data/migration, backup/recovery, performance, product acceptance, accessibility/localization, support/incident, monitoring and release.
- Each gate shows status (Not Started, In Progress, Blocked, Verified, Accepted Exception), accountable owner, verifier/date and evidence reference. A status cannot be set to Verified without evidence metadata.
- Show blockers prominently with affected release/environment, impact, responsible owner and next action. Accepted exceptions show approver, rationale, mitigation, expiry and follow-up; critical blockers cannot be bypassed by ordinary checklist actions.
- Go/No-Go view identifies exact release artifact/commit, environment, migration set, mobile builds, sign-offs, unresolved risks and final decision owner. Approval requires explicit confirmation and is invalidated by material release changes.
- Pilot controls show cohort/scope, current stage, start/end, success criteria, stop triggers, monitoring owner and decision to expand/pause/stop. Do not expose internal operational controls to tenants.
- Stabilization view summarizes critical incidents, service errors, queue/job health, backup freshness, alert ownership and open customer-impacting findings without exposing unnecessary tenant data.
- Support and customer communication readiness show approved channels/templates and accountable handlers, not unstaffed SLA promises.
- Provide accessible keyboard navigation, clear text statuses (not color alone), responsive layout, evidence links with authorization checks, and distinct loading/blocked/unavailable states.
- No public readiness score, public launch countdown or customer-facing production console in MVP.


## MVP Final Review and Traceability

- Treat confirmed decision IDs as the product-policy reference for all screens, journeys, validation, states and content. Do not infer a new business rule from a wireframe or visual convention.
- Every implemented journey must link to backlog acceptance criteria and the applicable role/permission rules; inaccessible states, field masking and tenant scope must be represented explicitly.
- Keep deferred features visibly outside MVP navigation and workflows unless a later approved scope change adds them.
- High-fidelity brand assets and visual polish are design deliverables; they do not reopen the approved MVP behavior or theme policy.
- Product documentation and conceptual readiness screens are not evidence that the corresponding application interface or operational control has been implemented.
