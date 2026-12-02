# Operational Screen Wireframes

**Status:** Proposed low-fidelity UI/UX specification  
**Scope:** MVP operational workflows for organization owners/admins, property managers, staff, tenants and public rental visitors.  
**Related documents:** UI_UX_DESIGN.md, CORE_SCREEN_WIREFRAMES.md, ROLE_PERMISSION_MATRIX.md and IMPLEMENTATION_BACKLOG.md.

This document extends the core screen wireframes into operational areas. It defines page structure, primary actions, state transitions, visibility rules and responsive behavior. It is a structural specification, not a high-fidelity visual design or interactive prototype.

## 1. Shared operational workspace

### Desktop shell

    ┌──────────────────────────────────────────────────────────────────────┐
    │ Brand [Organization switcher]       Search  Help  Notifications      │
    ├──────────────┬───────────────────────────────────────────────────────┤
    │ Dashboard    │ Breadcrumbs                         [Primary action]  │
    │ Properties   │ Page title / context / filters                       │
    │ Tenants       ├───────────────────────────────────────────────────────┤
    │ Leases        │ Useful KPI or status summary                         │
    │ Rent          ├───────────────────────────────────────────────────────┤
    │ Maintenance   │                                                       │
    │ Inspections   │ Main list, board, calendar, form or detail content   │
    │ Tasks         │                                                       │
    │ Calendar      │                                                       │
    │ Expenses      │                                                       │
    │ Utilities     │                                                       │
    │ Vendors       │                                                       │
    │ Enquiries     │                                                       │
    │ Listings      │                                                       │
    │ Documents     │                                                       │
    │ Reports       │                                                       │
    │ Settings      │                                                       │
    └──────────────┴───────────────────────────────────────────────────────┘

- Navigation is permission-aware; hide unavailable modules rather than showing dead ends.
- Keep organization context visible and allow switching without logging out.
- Preserve property/unit context on operational detail pages.
- Use consistent list patterns: search, filters, sorting, pagination and safe bulk actions.
- Confirm destructive or irreversible actions and explain their effect.
- Every workflow must support loading, empty, validation, success, failure, forbidden and stale/conflict states.

### Mobile shell

- Use a compact top bar and role-adapted bottom navigation or drawer.
- Prioritize frequent role-specific actions instead of reproducing the desktop sidebar.
- Use full-screen forms for complex data entry; preserve drafts and show upload/sync progress.
- Staff workflows support photo capture and draft saving for the agreed limited offline mode.

## 2. Maintenance

### Maintenance request list

    Maintenance                                      [+ New request]
    [Search] [Property] [Unit] [Status] [Priority] [Assignee] [Date]
    [Open 12] [In progress 7] [Waiting 3] [Resolved 18]

    ID       Request          Property / Unit   Priority  Assignee  Status
    MR-104   Water leakage    Oak / A-102       Urgent    Ravi      Open
    MR-103   AC not cooling   Oak / B-204       Normal    Vendor X  Assigned
    MR-102   Door lock        Pine / Unit 2     Low       —         Resolved

- Managers see requests within their organization and assigned property scope.
- Confirmed tenant boundary (D14): tenants see only requests they personally submitted and updates explicitly marked tenant-visible. Joint tenancy alone does not expose another tenant's requests; any additional sharing requires separate explicit authorization.
- Staff see assigned requests and the operational details required to complete them.
- Filters include property, unit, status, priority, category, assignee/vendor and created/due date.
- Emergency priority must be prominent but never conveyed by color alone.

### Create request

1. Select property/unit; prefill when launched from a unit or tenant context.
2. Choose category and priority; tenant can flag an emergency.
3. Enter title and description.
4. Add photos or documents.
5. Review contact/availability details and submit.

Tenant forms must not expose internal assignment, vendor pricing or private notes. Validation must preserve the rest of the draft.\n\nTenant request lists and details include only the signed-in tenant's submitted requests and tenant-visible status/comments. Internal notes, staff/vendor discussions, assignment details and costs are restricted to authorized organization members. Apply this boundary to attachments, search, notifications, exports and offline/mobile data.

### Request detail and manager triage

    MR-104 Water leakage                         [Urgent] [Open]
    Oak Apartments / Building A / Unit A-102
    Reported by: Tenant                    Reported: date/time

    [Description and attachments]       [Assignment]
                                        Team member / Vendor
                                        Target date / Estimate

    Timeline: Open → Assigned → In Progress → Resolved → Closed

    [Public conversation]               [Internal notes - staff only]
    [Add update]                         [Add internal note]

    [Change status] [Assign] [Request info] [Reject]

- Manager actions: review, request information, reject with reason, assign staff/vendor, set target date, update priority/status.
- Authorized users may reopen a resolved request with a reason.
- Record status actor/time and relevant changes in audit history.
- Separate tenant-visible comments from internal notes at both UI and API authorization levels.
- Vendor quotations, invoices, estimated/actual costs and work notes are restricted to authorized organization members.
- Tenants see public updates and resolution summary, not internal notes or restricted cost data.

## 3. Inspections, inventory and amenities

### Inspection list and detail

    Inspections                                  [+ Schedule inspection]
    [Property] [Type] [Status] [Inspector] [Date range]

    Date       Property / Unit     Type        Inspector   Status
    02 Dec     Oak / A-102         Move-out    Anil        Scheduled
    30 Nov     Pine / Unit 2       Periodic    Meera       In progress

    Inspection: Oak / A-102 — Move-out
    [Overview] [Checklist] [Photos] [Findings] [Report]

    Room       Item / condition     Move-in     Current     Evidence
    Kitchen    Cabinets             Good        Fair        2 photos
    Bedroom    Walls                Good        Damaged     Add evidence
    Bathroom   Plumbing             Good        Good        —

    [Save draft] [Complete inspection] [Generate report]

- Inspection types: move-in, move-out and periodic.
- Checklist is organized by room/area and configurable item templates.
- Capture condition (New, Good, Fair, Damaged), notes and photos.
- When prior inspection data exists, show side-by-side comparison; never overwrite prior findings silently.
- Drafts can be saved and resumed. Completion records inspector, date/time and a read-only snapshot.
- Findings can create linked maintenance requests and proposed deposit deductions. Financial actions require their own authorized workflow and evidence.
- Generate a report with property/unit, parties, checklist, photos, findings and completion metadata.\n- Authorized tenants may open the final report and record an acknowledgement of viewing; capture the tenant account and timestamp. Clearly label it as **Viewed**, never as approved, accepted or signed. The acknowledgement does not change report findings or imply agreement.
- Tenant-facing sharing: all tenants on the same lease may view the final report and findings relevant to their shared unit/lease only. Keep private conversations, unrelated personal information and individually restricted findings hidden; enforce the same access rules for report links, downloads, notifications and offline copies.

### Inventory and amenities

- Property amenities are grouped as common facilities/services.
- Unit inventory tracks furniture/appliances, quantity, condition, notes and photos.
- Show inventory history and inspection references.
- Keep amenities (lift, parking, gym) distinct from individually tracked unit assets.
- Tenant-facing views show relevant inventory/condition records for their tenancy; editing is permission-controlled.

## 4. Tasks and shared calendar

### Task list

    Tasks                                           [+ Create task]
    [My tasks] [All permitted] [Overdue] [Completed]
    [Property] [Assignee] [Priority] [Due date] [Status]

    Task                    Related record      Assignee   Due       Status
    Inspect Unit A-102      Unit A-102           Anil       02 Dec    Pending
    Follow up rent          Lease L-220          Meera      30 Nov    In progress
    Read water meter        Oak / Building A     Ravi       01 Dec    Pending

- Tasks can link to a property, unit, tenant, lease, maintenance request or inspection.
- Fields: title, description, assignee, due date, priority, status, recurrence and attachments.
- Statuses: Pending, In Progress, Completed and Cancelled.
- Recurring tasks create distinct occurrences with history. Editing a series must distinguish this occurrence from future occurrences.
- Users see only authorized tasks; staff default to assigned tasks.
- Completion captures actor/time and optional notes/evidence.

### Calendar

    Calendar                  [Today] [<] November 2026 [>] [Month v]
    [Leases] [Rent] [Inspections] [Maintenance] [Tasks] [Utilities]
    ┌──────────┬──────────┬──────────┬──────────┬──────────┐
    │ Mon      │ Tue      │ Wed      │ Thu      │ Fri      │
    │ Rent due │ Inspect  │ Task     │ Vendor   │ Renewal  │
    └──────────┴──────────┴──────────┴──────────┴──────────┘

- Views: month, week, day and agenda/list.
- Filter lease milestones, rent due dates, inspections, maintenance/vendor visits, task deadlines, meter readings and deposit refund deadlines.
- Clicking an event opens its authorized source record.
- Display dates/times in organization timezone; explain timezone when user profile differs.
- Reminders follow organization/user preferences; critical notifications remain enabled.
- Support iCalendar export without exposing records the user cannot access.
- Confirmed responsive default (D13): open Month view on desktop and Agenda/Week view on mobile. Users can switch among supported views (month, week, day and agenda/list) on either device; the default must not restrict their choice.

## 5. Expenses and utilities

### Expense list and entry

    Expenses                                      [+ Record expense]
    [Property] [Unit] [Category] [Recurring] [Approval] [Date range]
    Total for period | Pending approval | Paid | Outstanding

    Date       Description          Scope          Category     Amount   Status
    28 Nov     Plumbing repair      Oak / A-102     Maintenance  INR 4500 Pending
    25 Nov     Property insurance   Oak             Insurance    INR 8000 Approved

Expense form fields:
- Scope: property, unit or shared/common area.
- Category, description, vendor, invoice/reference, date, amount and currency.
- Estimated vs actual amount where relevant.
- Recurring or one-time schedule.
- Attachments, notes and optional approval request.

Rules:
- Expense records are operational records, not a full accounting ledger.
- Apply organization approval thresholds/rules where configured.
- Show submitter, reviewer and approver with timestamps/comments.
- Distinguish estimated, approved and actual amounts; never silently replace an estimate.
- Tenants do not see landlord operating expenses unless explicitly exposed by an authorized policy.

### Utilities

    Utilities                                      [+ Add meter / reading]
    [Property] [Unit] [Utility type] [Meter] [Period]

    Meter: Oak / A-102 / Electricity
    Meter identifier       Previous reading       Current reading
    E-102                  1,240                  [1,385]
    Reading date           [Date]
    Consumption            145 units (calculated)
    [Attach bill] [Save reading]

    Billing period | Total amount | Payer arrangement | Allocation | Status
    November       | INR 1850     | Tenant-paid       | Unit A-102 | Recorded

- Utility types: electricity, water, gas and internet; organizations may configure more.
- Store meter identifier, unit of measure, reading value/date and reading source.
- Calculate consumption only from compatible readings/units; flag resets, rollovers or implausible negative differences.
- Record bills, amount, billing period, payer arrangement (tenant-paid, landlord-paid or shared) and allocation method.
- Shared expenses show allocation basis and per-unit result; manual adjustment requires a reason and audit record.
- MVP uses manual entry and uploads; no provider integrations or automatic payments.

## 6. Vendors

### Vendor directory and profile

    Vendors                                           [+ Add vendor]
    [Search] [Service category] [Status] [Property]

    Vendor          Services              Contact       Status
    ABC Plumbing    Plumbing               phone         Active
    CoolAir         HVAC                   email         Active

    Vendor profile: ABC Plumbing
    [Contact] [Services] [Assignments] [Quotations & invoices] [History]
    Contact/company details | Service categories | Coverage | Status
    Recent assignments and linked maintenance requests
    Quotes, invoices, estimated/actual costs
    Internal notes / optional rating

- Vendor records are organization-scoped and visible only to authorized members.
- Store contact/company, service categories, service area, active/inactive status and notes.
- Link assignments and quotations/invoices to maintenance requests or expenses.
- Track estimated vs actual cost and assignment history.
- No vendor login, portal or direct vendor self-service in MVP.

## 7. Enquiries and rental visits

### Enquiry pipeline

    Enquiries                                       [+ Add enquiry]
    [Listing] [Property] [Assigned to] [Source] [Status] [Date]
    New → Contacted → Visit Scheduled → Interested
        → Application Received → Converted / Rejected

    Prospect        Listing / Unit     Source       Assigned   Status
    Prospect A      Oak / A-102        Website      Meera      Visit scheduled
    Prospect B      Pine / Unit 2      Referral     Anil       New

- Detail includes prospect contact, source, listing/property/unit, message, assigned staff, visit history, contact attempts, feedback and follow-up date. Prospect phone/email and other direct contact details are returned only to members explicitly assigned to or otherwise authorized for that specific enquiry; organization membership alone is insufficient. Staff need an explicit enquiry-follow-up capability. Tenant users cannot access the enquiry list, detail, pipeline or contact details.
- Log each contact attempt with channel, timestamp, actor and outcome.
- Schedule visits with date/time, timezone, host, status and optional notes.
- Status transitions are explicit and auditable; rejection requires a reason.
- Conversion reuses or links the existing contact to avoid duplicate tenant identities.
- Access is restricted to the organization responsible for the listing and authorized assigned members.
- For managed properties, enforce management agreement and service permissions.
- Apply configurable retention to enquiries that do not convert. Enforce enquiry-level authorization server-side across lists, details, search, APIs, notifications, exports, attachments and mobile/offline data; do not cache contact details for users without continuing authorization.

## 8. Listings and public rental discovery

### Listing management

    Listings                                      [+ Create listing]
    [Draft] [Pending approval] [Published] [Unpublished] [Expired]

    Listing: Oak Apartments — 2BHK
    [Details] [Photos] [Rent & deposit] [Amenities] [Availability] [Preview]
    Title / description / property and unit
    Rent / deposit / available-from date
    Amenities / photos / contact preference
    Public address visibility: [Locality only]
    Publishing mode: [Direct publish | Approval required]
    [Save draft] [Preview] [Submit / Publish]

- Listings can be public or private/shared by authorized link.
- Public listing exposes only approved fields; never expose tenant, owner or internal management data.
- Public address defaults to locality/approximate address; an authorized organization user may explicitly choose a more precise disclosure level for that listing. The listing editor and public preview must show the selected level. The full structured address remains available to authorized organization workflows only; public pages, search results, metadata, feeds and APIs expose only the approved fields.
- Statuses: Draft, Pending Approval, Published, Unpublished, Rejected and Expired.
- The organization setting explicitly selects Direct Publish or Approval Required and identifies eligible approvers. Under approval-required policy, submissions remain Pending Approval until an authorized approver approves; rejection records reviewer, comments and reason, and resubmission creates a new auditable decision history. Under direct-publish policy, only members with listing-publish permission can publish. Platform moderation is independent: reported listings can be reviewed, unpublished or returned for correction with a platform reason and audit record, without changing the organization's approval setting.
- Platform moderation supports reports, review, unpublish reason and audit history.
- External rental portal syndication is not in MVP.

### Public discovery

    Find a rental
    [City / locality] [Residential / Commercial] [Search]
    [Rent range] [Bedrooms] [Amenities] [Availability] [Clear filters]

    ┌──────────────────────────┐  ┌──────────────────────────┐
    │ Listing photo            │  │ Listing photo            │
    │ 2BHK · Oak locality      │  │ Office · Central area    │
    │ INR 18000 / month        │  │ INR 35000 / month        │
    │ Available from 1 Dec     │  │ Available now            │
    │ [View details]           │  │ [View details]           │
    └──────────────────────────┘  └──────────────────────────┘

Listing detail includes photos, description, property type, unit attributes, rent, deposit, availability, amenities and permitted location details. By default, show locality and an approximate address rather than the full street/unit address; reveal more precise location only when the organization explicitly configures that listing to do so. Clearly distinguish advertised information from confirmed availability.

- Provide enquiry and visit-request forms with clear validation, privacy notice, submission confirmation and next steps.
- **Request-and-confirm visits (confirmed D22):** The public form collects preferred visit date(s), time window(s), contact details and an optional note. Guests may submit without signing in. Route the request to the listing's responsible organization and restrict prospect contact details to members authorized for that enquiry under D15.
- In the organization enquiry workflow, an authorized member can confirm a specific proposed time, propose an alternative date/time, or decline with an optional reason. Show request states such as Pending, Alternative Proposed, Confirmed and Declined; preserve request/response history and actor timestamps.
- Notify the visitor when the organization responds using the existing notification infrastructure and applicable preferences. A visit becomes scheduled only after a specific time is confirmed; submitting a request or receiving an alternative proposal does not book a visit. Display/record times in the organization's timezone.
- MVP does not provide instant slot booking, a public real-time visit calendar or automatic slot allocation.
- **Changes to confirmed visits (confirmed D23):** On a confirmed visit, provide actions to request cancellation or propose new date(s)/time window(s). Route each request to the responsible organization; the visitor cannot directly cancel or change the booking. An authorized member confirms or declines the request, with an optional decline reason. For rescheduling, the organization must confirm a specific new time.
- Until the organization confirms cancellation or the new rescheduled time, retain the original confirmed visit as current. Show the pending change request separately from the confirmed visit so users are not misled about the schedule. Preserve the original visit and all change requests/responses with requester/responder identity and timestamps. Notify the visitor of the outcome through existing notification preferences.
- **Organization visit permissions (confirmed D24):** Provide organization settings to designate eligible roles and/or individual members for visit confirmation, reschedule/cancellation decisions and declines. The organization may require an additional approval step; show who is authorized to act and who must approve. Enquiry access alone does not grant permission to finalize a visit or change. Enforce the configured policy on the server and record each action and approval with actor and timestamp.
- **Visitor request access (confirmed D25):** After guest enquiry/visit submission, display a unique reference code and send a secure, high-entropy access link to the submitted contact channel. Visitors can use the link to view visitor-safe status and submit permitted follow-up, cancellation or reschedule requests without creating an account. Verify control of the submitted email/mobile before disclosing request details or accepting a change request; the reference code alone is not proof of identity. Provide expiry/revocation and secure reissue behavior, rate-limit verification, and keep internal notes, staff/vendor discussions and other prospects' information hidden.
- **Visitor enquiry withdrawal (confirmed D26):** From the verified visitor request page, allow the visitor to withdraw their enquiry. Confirm the action, mark the enquiry Withdrawn, record actor/time and notify the responsible organization. Stop routine follow-ups/reminders and preserve the audit/history under retention policy; do not automatically erase the enquiry record. Withdrawing an enquiry does not cancel an already confirmed visit—provide the separate D23 cancellation-request flow for that appointment.

- **Visitor personal-data deletion request (confirmed D27):** From the verified visitor request page, provide a separate option to request deletion of personal data; this is distinct from enquiry withdrawal. Require contact verification and explicit confirmation. Show a pending-review state and explain that submission does not immediately erase records. Route the request to the responsible organization for scope/identity review and legal-retention assessment; allow deletion or anonymization of eligible data while retaining only required records. Track status, decision/reason, handler and timestamps, notify the visitor, and preserve minimal audit evidence. If other organizations or the platform control relevant data, route the request appropriately and communicate scope. Do not promise an unapproved statutory deadline.
- **Deletion request scope (confirmed D28):** Make clear that a request applies only to the enquiry currently shown. Do not bundle or reveal other enquiries linked to the same email/mobile; the visitor must submit a separate verified request for each additional enquiry. Process each independently under D27 retention and review rules.
- Allow guests to browse and submit enquiry/visit requests without signing in. Saving a listing requires sign-in or account creation; authenticated prospective renters can manage a private Saved Listings/Favorites list across sessions/devices.
- Show a clear sign-in prompt when a guest selects Save. A prospective-renter account does not grant tenant portal access; tenant access still requires invitation/linking. Favorites are private to the user and are never disclosed to listing organizations or other users.
- Saved listings that are unpublished, expired or no longer publicly available show an unavailable state without exposing private listing data; saving never reserves a unit or guarantees availability.
- Notify the saved-list owner when a favorited listing becomes unavailable/expires and when it becomes publicly available again. Deliver through the user's enabled in-app/email/push channels; respect notification preferences and avoid duplicate transition alerts. No price-change or general-edit alerts are included.
- **Individual listing sharing (confirmed D21):** On a currently public listing detail page and on each available item in Saved Listings/Favorites, offer individual-link sharing through WhatsApp, email or the device's native share menu. Do not offer sharing of the Favorites collection. Share only the current public listing URL and D16-approved public fields; hide/disable sharing for unpublished, expired or otherwise non-public listings.
- Route submissions to the organization responsible for the listing; do not expose personal owner/tenant phone numbers, email addresses or other direct contact details by default. Enquiry contact details remain restricted to assigned/authorized handlers under D15.
- Support English and Telugu, responsive pages and SEO-friendly public content.
- MVP uses locality/text search and structured addresses. Interactive maps, distance/radius search and map-based visit planning are post-MVP.

## 9. Role-specific operational home screens

### Property Manager

- Assigned portfolio and unit occupancy.
- Open/urgent maintenance and requests awaiting triage.
- Today's inspections, visits and overdue tasks.
- Rent follow-ups and upcoming lease expiries.
- Quick actions: create maintenance request, schedule inspection, add task and record meter reading.
- All metrics/actions are scoped to assigned properties.

### Staff

- My tasks, due/overdue work and assigned maintenance.
- Today's inspections/visits and quick capture.
- Recent drafts and upload/sync queue.
- Quick actions limited to granted permissions.
- No organization-wide financial summaries or unrestricted tenant records.

### Tenant

- Active lease and unit information.
- Next rent due, recorded payments and outstanding amount under the lease's shared/split rent model.
- Maintenance requests and public conversation updates.
- Upcoming visits/inspections and relevant announcements.
- No internal notes, vendor costs, other tenants' private profile data or organization operations.

## 10. Cross-cutting states and requirements

| State | Expected behavior |
|---|---|
| Loading | Stable skeleton/progress; prevent duplicate submissions |
| Empty | Explain why no data exists and show an authorized next action |
| Validation | Identify correction needed; preserve other entered data |
| Error | Useful message and safe retry |
| Forbidden | Do not reveal restricted record details |
| Offline | Preserve supported drafts; show pending sync/retry status |
| Conflict | Require refresh/review rather than silently overwriting newer data |
| Upload | Per-file progress, failure and retry; prevent duplicate attachment records |
| Success | Confirm saved action and link to resulting record |
| Destructive action | Explain impact, confirm and record actor/reason where appropriate |

Accessibility and localization:
- Target WCAG 2.2 AA; keyboard accessible controls, visible focus and programmatic labels.
- Never communicate priority/status through color alone.
- Use accessible desktop tables and readable mobile cards.
- Support English and Telugu, including labels, validation and notification templates.
- Respect organization timezone, locale and currency.
- Ensure touch targets, contrast, zoom and screen-reader announcements work on mobile.

## 11. Key workflow journeys

1. **Tenant reports a problem:** Tenant opens unit → creates request → attaches evidence → receives confirmation → follows public updates → confirms resolution or requests reopening.
2. **Manager resolves maintenance:** Manager triages → requests details if needed → assigns staff/vendor → tracks work/cost → records resolution → closes with audit history.
3. **Staff completes inspection:** Staff opens assigned inspection → captures room checklist/photos → saves offline draft if needed → syncs → submits → manager reviews findings/report.
4. **Manager records expense:** Manager enters scope/category/vendor/amount → attaches invoice → submits for approval if required → approver decides → record retains estimate/actual and approval history.
5. **Manager records utility usage:** Manager selects meter → enters dated reading → system calculates valid consumption → bill/payer arrangement recorded → shared allocation reviewed.
6. **Leasing team converts enquiry:** Prospect enquiry arrives → staff contacts prospect → schedules visit → records feedback → converts contact to tenant/application without duplicate identity.
7. **Organization publishes listing:** Authorized member drafts listing → previews public data → submits for approval or publishes → public discovery shows permitted fields → enquiries route to responsible organization.

## 12. Proposed defaults for review

1. **Maintenance tenant visibility:** Tenants see requests they submitted and public updates; internal notes, assignment discussion and costs remain staff-only.
2. **Inspection participation:** Staff/manager complete records; authorized tenants may view the final report and acknowledge viewing. Record account and timestamp; the acknowledgement is not agreement with findings, approval or signing. Formal agreement approval/signing remains post-MVP.
3. **Expense approvals:** Use configurable organization rules; absent a rule, authorized Owner/Admin may record and approve according to the permission matrix.
4. **Calendar defaults:** Agenda/week on mobile and month on desktop, with role-scoped events.
5. **Enquiry privacy:** Only assigned/authorized organization members see prospect contact details; tenants never access the enquiry pipeline.
6. **Public listing address (confirmed D16):** Locality/approximate address is the default; more precise disclosure requires an explicit organization choice and must be consistently enforced in public pages, search, metadata and APIs.
7. **Listing approval (confirmed D17):** Each organization chooses direct publishing or approval-based publishing with designated approver role/user rules. Approval-based submissions remain Pending Approval until approved; direct publishing is available only to authorized publishers. Platform moderation remains a separate platform-level process and can act on reported listings regardless of organization policy.
8. **Public contact (confirmed D18):** Public visitors use enquiry/visit-request forms routed to the responsible organization. Do not display personal owner/tenant phone numbers or email addresses by default; prospect contact details are available only to assigned/authorized enquiry handlers under D15.
9. **Saved listings (confirmed D19):** Browsing and enquiry forms remain guest-accessible; saving requires an authenticated user account. Favorites are private to the user, synchronized across sessions/devices, and do not grant tenant portal access or reserve a unit.
10. **Saved-listing alerts (confirmed D20):** Notify the owner on unavailable/expired and restored-public-availability transitions, using enabled notification channels/preferences; deduplicate transitions and do not send price-change/general-edit alerts.
11. **Offline boundary:** Support drafts/capture for assigned inspections and maintenance only; do not cache unrestricted tenant documents or financial records.

## 13. Acceptance criteria

- Covers maintenance, inspections, inventory/amenities, tasks, calendar, expenses, utilities, vendors, enquiries, listings and public discovery.
- Owner/Admin, Property Manager, Staff and Tenant content is differentiated by permissions and assignment scope.
- Each workflow has a primary action, states, validation, success/failure handling and audit expectations.
- Internal notes and sensitive financial/vendor/prospect details are separated from tenant/public views.
- Inspection findings link to maintenance/deposit workflows without silently performing financial actions.
- Shared utilities/expenses show allocation basis and preserve original values/history.
- Listing publishing and moderation have distinct statuses and actor history.
- Responsive web/mobile, English/Telugu, accessibility and limited offline behavior are addressed.
- Public discovery supports guest browsing/enquiries and account-based private saved listings with unavailable states for listings no longer public.
- Saved-listing availability alerts respect user notification preferences and are generated once per relevant availability transition.
- Visit requests support guest submission of preferred dates/time windows, authorized organization confirmation/alternative/decline, response notifications and auditable status history; only a confirmed specific time is a scheduled visit.
- Visitors cannot directly cancel or reschedule confirmed visits. Cancellation/reschedule requests require an authorized organization response; the original visit remains confirmed until a change is confirmed. Preserve request/response history and notify the visitor.
- Individual listing share actions are available only for currently public listings; shared output contains no Favorites collection, account data, private address fields or owner/tenant contact details.
- This document introduces no implementation code, API contracts, database migrations, provider integrations or map features.


## Visitor deletion-request status (D29)

Within the existing verified secure visitor request page, provide a deletion-request status view showing Pending Review, Approved, Rejected/Partially Fulfilled or Completed, plus visitor-safe outcome/explanation and submitted/updated timestamps. Send deduplicated status-change notifications through the visitor's enabled existing channels. Keep internal notes, reviewer-only details and unrelated enquiries hidden; notification previews must not contain sensitive information and links must return to the secure page with verification as appropriate.


## Converted enquiry deletion requests (D30)

If the enquiry has since been converted into a tenancy, the secure visitor page must explain that the request is reviewed for the original enquiry data only. Eligible enquiry data may be deleted/anonymized subject to retention requirements. Do not automatically delete the tenant account, tenancy, lease or related legally required records; those follow separate authenticated privacy-request and retention workflows.


### Deletion request — clarification loop (D31)

- Authorized organization reviewer can request clarification on a deletion request that is Pending Review.
- Request status becomes **Pending Information**; capture the clarification question, reviewer and timestamp in the internal request history.
- Notify the visitor using the existing secure request link and enabled notification channels. The visitor verifies contact ownership before viewing/responding.
- Visitor response is appended to the same request history with timestamp; status returns to Pending Review for organization review.
- Visitor sees only the clarification request, their own response and visitor-safe status. Internal notes and reviewer-only discussion remain hidden.
- Clarification does not expand the request beyond the specific enquiry and does not trigger automatic deletion.


### Unanswered deletion-request clarification reminders (D32)

- Configure the response deadline and reminder timing for Pending Information requests.
- If the deadline passes without a visitor response, keep the request Pending Information; do not automatically reject, approve or close it.
- Send reminders through the visitor's enabled existing notification channels, linking to the secure request page.
- Record reminder attempts and delivery outcomes; deduplicate scheduled reminders and keep sensitive details out of notification previews.
- An authorized reviewer decides the next step; the visitor can still respond through the verified secure flow.


### Organization settings — deletion clarification reminders (D33)

- Organization Owner and Organization Admin can configure organization-wide response deadlines and reminder schedules for Pending Information deletion requests.
- Individual reviewers can process requests and ask clarification questions but cannot override the organization-wide schedule.
- Show the active policy to authorized reviewers when handling a request.
- Record setting changes with actor and timestamp in organization audit history; apply changes consistently to relevant requests.


### Reminder schedule settings (D34)

- Allow Organization Owner/Admin to set reminder intervals and a maximum reminder count for Pending Information deletion requests.
- Validate intervals and reminder count against sensible platform-defined limits; reject excessive or unbounded schedules.
- Show the configured schedule and remaining reminder count to authorized reviewers.
- Send only through visitor-enabled existing channels, deduplicate scheduled reminders, and record attempts/delivery outcomes.
- Individual reviewers cannot override the organization-wide schedule.


### Applying reminder-setting changes to pending requests (D35)

- When Owner/Admin updates the organization reminder schedule or maximum count, apply the new settings to all existing Pending Information requests and future requests.
- Preserve already-sent reminder history and never resend a reminder solely because settings changed.
- Recalculate future eligible reminders under the updated schedule and prevent duplicate dispatch.
- Retain each request's existing response deadline unless the organization explicitly changes the deadline policy.
- Show the effective schedule to authorized reviewers and audit the settings change/effective time.


### Deletion-request review and final decision (D36)

- Authorized reviewers may investigate, request clarification and prepare a recommendation.
- Only Organization Owner or Organization Admin can approve or reject the deletion request.
- Clearly distinguish reviewer recommendation from the final decision and identify the required approver.
- Record final decision-maker, outcome, rationale and timestamp in request history/audit.
- Enforce final-decision permission server-side; unauthorized users cannot finalize through UI or API.


### Rejection and partial-fulfillment explanation (D37)

- Require the Owner/Admin final approver to enter a visitor-safe explanation before rejecting or partially fulfilling a deletion request.
- For partial fulfillment, identify what was fulfilled and what could not be fulfilled, with a clear reason.
- Display the explanation on the visitor's verified request page and send a status notification through enabled channels.
- Keep internal reviewer notes separate and hidden from the visitor.
- Record the final outcome, visitor-safe explanation, decision-maker and timestamp.


### One-time visitor appeal for deletion decisions (D38)

- For a rejected or partially fulfilled deletion request, show an Appeal action on the verified visitor request page.
- Permit only one appeal per deletion request; require renewed contact verification and a non-empty reason.
- Show the original decision and visitor-safe explanation as context; do not allow the appeal to expand the original enquiry-only scope.
- Route the appeal to the responsible organization for review; only an Organization Owner/Admin can record the final appeal decision.
- Preserve the original decision and explanation, appeal reason, reviewer/decision-maker, rationale, timestamps and final appeal outcome as separate history entries.
- Show the visitor-safe appeal outcome on the verified page and notify through enabled existing channels.
- Do not allow a second appeal for the same request or bypass applicable retention obligations.


### Successful appeal outcome — automatic approval (D39)

- When the Organization Owner/Admin upholds the one permitted appeal, automatically set the original deletion request to Approved.
- Apply approval to the full original enquiry-only request scope, including any portion previously rejected or not fulfilled; do not create a new request or require a second approval.
- Proceed with deletion/anonymization of eligible data, subject to legal and operational retention requirements; record any retained categories and visitor-safe reasons.
- Preserve the original decision, appeal decision, resulting approval and fulfillment events as linked history with actors and timestamps.
- Update the verified visitor page and notify through enabled existing channels.


### Rejected visitor deletion-request appeal — final outcome (D40)

- If the Organization Owner/Admin rejects the visitor's one permitted appeal, retain the original rejection or partial-fulfillment decision as final.
- Show the appeal outcome and a visitor-safe explanation on the verified request-status page; notify the visitor through enabled existing channels.
- Do not offer a second appeal or automatically escalate to Platform Super Admin.
- Preserve the original decision and appeal outcome as separate linked history events, including decision-maker, rationale and timestamps.
- Keep the request limited to the original enquiry and continue to honor applicable legal/operational retention obligations.
