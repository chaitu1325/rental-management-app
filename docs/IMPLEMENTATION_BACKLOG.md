# MVP Implementation Backlog

This backlog converts the approved product scope and roadmap into implementation-ready epics, user stories, acceptance criteria and dependencies. It is a planning baseline, not authorization to begin application coding. Detailed technical design and explicit approval are required before implementation.

## Backlog conventions

- **Story format:** As a [role], I want [capability], so that [outcome].
- **Priority:** P0 = MVP Core foundation/essential; P1 = MVP Extended; P2 = post-MVP; P3 = future phase.
- **Status:** All items are Planned. No implementation is implied.
- **Acceptance criteria:** Observable outcomes that must be testable. Each story may be split into smaller development tasks during sprint/release planning.
- **Dependencies:** Epic IDs are listed explicitly. Shared platform capabilities (authentication, authorization, organization scope, audit and document access) must be in place before dependent features.
- **Roles:** Platform Super Admin, Organization Owner, Organization Admin, Property Manager, Staff and Tenant. Property assignment and organization membership further restrict access.

## 1. Release slices and dependency order

| Slice | Goal | Epics |
|---|---|---|
| R0 — Engineering foundation | Repository, app skeletons, CI, configuration, API conventions, database migration and test foundations | E00 |
| R1 — Identity and tenant isolation | Authentication, user identity, organizations, memberships, switching, roles and authorization | E01, E02 |
| R2 — Property and tenant foundation | Property/building/unit, ownership/management, invitations, tenant records and secure documents | E03, E04, E05 |
| R3 — Lease and rent lifecycle | Lease records/templates, joint tenancy, rent schedules, payment records and deposits | E06, E07 |
| R4 — Tenant lifecycle and core portal | Tenant portal, verification, move-in/out, inspections and occupancy state | E08, E09 |
| R5 — Property operations | Maintenance, vendors, inventory, utilities, expenses, tasks and calendar | E10 |
| R6 — Engagement and leasing funnel | Communication, notifications, enquiries, listings, discovery and moderation | E11, E12 |
| R7 — Visibility and operational administration | Dashboards, reports, activity, automation, imports/exports, support and help centre | E13, E14 |
| R8 — Release hardening | Offline mobile, privacy/backup operationalization, accessibility, performance, security and release validation | E15 |

The order is dependency-oriented. Some work can proceed in parallel once its dependencies are stable. The full MVP Extended scope remains in the backlog; release slicing is not a scope reduction.

## 2. Epics and user stories

### E00 — Engineering foundation
**Priority:** P0

**E00-S01 — Repository and delivery standards**
As a developer, I want consistent repository standards so that changes are reviewable and repeatable.

Acceptance criteria:
- Web, mobile and backend workspace structure and ownership boundaries are documented.
- Formatting, linting, type-checking and test commands are documented and run in CI.
- Environment variable examples contain placeholders only; secrets are not committed.
- Branch protection/review expectations are documented; work is done on feature branches, never directly on main.
- Pull requests run the agreed CI checks and expose failures.

**E00-S02 — Application skeletons**
As a developer, I want runnable web, mobile and API skeletons so that feature work can be added incrementally.

Acceptance criteria:
- React + TypeScript web app, React Native + Expo development-build app, and NestJS + TypeScript API start independently.
- Android is the first mobile test target and iOS compatibility constraints are included from the start.
- Local development instructions are repeatable.
- Health endpoint and basic app navigation/rendering work.
- No production hosting/provider is hard-coded.

**E00-S03 — API, database and migration foundation**
As a developer, I want a versioned API and safe schema migration workflow.

Acceptance criteria:
- API routes are versioned under /api/v1 and documented with OpenAPI.
- Prisma connects to MySQL through environment configuration.
- Schema changes use migrations; migration apply/rollback strategy is documented and tested.
- Money fields use decimal database types.
- Request validation and consistent error responses are established.
- CI validates schema/migrations against a disposable test database.

**E00-S04 — Provider-independent infrastructure interfaces**
As an operator, I want storage and background work abstracted from providers so hosting can change later.

Acceptance criteria:
- File storage contract supports upload, download, delete and time-limited access.
- Background job contract supports enqueue, retry, idempotency and execution status.
- No persistent user upload depends on Render local disk.
- Development MySQL provider connectivity is tested before adopting InfinityFree; do not assume remote access works.
- Provider-specific implementation/configuration is isolated from domain modules.

Dependencies: none.

### E01 — Identity and authentication
**Priority:** P0

**E01-S01 — User registration and verification**
As a person, I want to register with email or mobile so that I can securely access the platform.

Acceptance criteria:
- Registration supports the agreed email/mobile identity paths.
- Verification status is tracked and unverified identities cannot bypass configured verification requirements.
- Duplicate identity handling is deterministic and does not create duplicate user accounts.
- User profile stores the supported contact details and verification state.
- Sensitive verification tokens/OTPs are short-lived, protected and not logged.

**E01-S02 — Login and token lifecycle**
As a registered user, I want to sign in securely so that I can access my permitted organizations.

Acceptance criteria:
- Login supports email/mobile and password.
- Successful authentication issues secure access and refresh credentials.
- Refresh, expiry, rotation/revocation and logout behavior are defined and tested.
- Invalid credentials return safe errors without revealing whether an account exists.
- Rate limiting/temporary failed-login protection is applied.

**E01-S03 — Password recovery**
As a user, I want to recover my account through a verified channel.

Acceptance criteria:
- Recovery is initiated using verified email/mobile.
- Recovery token/OTP is expiring, single-use and rate-limited.
- Successful reset invalidates applicable prior sessions/tokens.
- Recovery attempts and security events are auditable.

**E01-S04 — Configurable MFA**
As an organization/user, I want MFA channels controlled through configuration so the deployment can enable email and/or mobile OTP.

Acceptance criteria:
- MFA_ENABLED is the master flag.
- MFA_EMAIL_ENABLED and MFA_MOBILE_ENABLED independently control their channels.
- Master OFF disables MFA; master ON with both channel flags OFF also results in no MFA.
- Enabled channels are offered according to flags and verified contact methods.
- OTP challenges are expiring, single-use, rate-limited and protected against brute force.
- MFA events are auditable; critical security notifications cannot be disabled.

**E01-S05 — Sessions, devices and login history**
As a user, I want to view and revoke sessions so I can protect my account.

Acceptance criteria:
- User can view active sessions/devices and recent login history.
- User can revoke one session or all other sessions.
- Password change and suspected compromise can revoke sessions.
- Suspicious-login alerts and failed-login protections are recorded.
- Session access is restricted to the authenticated user.

Dependencies: E00.

### E02 — Organizations, memberships and authorization
**Priority:** P0

**E02-S01 — Organization registration**
As an individual landlord or company representative, I want to create an organization.

Acceptance criteria:
- Registration distinguishes Individual Landlord and Property Management Company account types.
- Self-service flow verifies contact details and captures required organization/profile details.
- Creator becomes initial Organization Owner.
- Onboarding checklist and initial preferences are available.
- Admin-assisted creation can be completed by Platform Super Admin with an invitation to the initial Owner.

**E02-S02 — Multiple organization memberships**
As a user, I want to belong to multiple organizations and own multiple organizations.

Acceptance criteria:
- User identity is separate from organization membership.
- A user may have a different role in each organization.
- Membership activation/deactivation does not delete the user identity.
- Existing users can accept invitations to additional organizations.
- All organization-owned records are scoped to the correct organization.

**E02-S03 — Organization switching**
As a member, I want to switch organizations without logging out.

Acceptance criteria:
- Only active memberships appear as selectable organizations.
- Switching updates active organization context across API and UI.
- Previous organization data is not visible after switching.
- Direct API requests cannot bypass membership checks by changing organization IDs.

**E02-S04 — Roles and property-scoped permissions**
As an Owner/Admin, I want to assign roles and property restrictions.

Acceptance criteria:
- Platform Super Admin, Owner, Admin, Property Manager, Staff and Tenant roles are supported.
- Role grants are organization-specific.
- Property Manager/Staff access can be restricted to assigned properties.
- Tenant permissions are limited to their own tenancy and explicitly shared records.
- Authorization is enforced server-side for read/write/download actions.
- Deny-by-default tests cover cross-organization and cross-property access.

**E02-S05 — Invitations and membership administration**
As an Owner/Admin, I want to invite team members and manage access.

Acceptance criteria:
- Invite by email/mobile, assign role and optional property scope.
- Invitation supports expiry, resend, revoke and acceptance tracking.
- Existing user can link the invitation to their account.
- Deactivation blocks organization access while preserving history.
- Role and membership changes are audited.

Dependencies: E00, E01.

### E03 — Property, building, unit and ownership management
**Priority:** P0

**E03-S01 — Property and unit hierarchy**
As an Owner/Manager, I want to organize properties, optional buildings and units.

Acceptance criteria:
- Organization → Property → optional Building → Unit hierarchy is supported.
- Unit may be directly under Property.
- Residential and commercial property/unit types are supported.
- Standalone homes, apartment complexes, shops, offices and rooms can be represented.
- Unit details include relevant dimensions/features such as bedrooms, bathrooms, floor, area and furnished status.
- Records are organization-scoped and permission-checked.

**E03-S02 — Ownership and management arrangements**
As an Owner/Admin, I want to distinguish owned and externally managed properties.

Acceptance criteria:
- Owned, externally managed and partially managed property arrangements are represented.
- Actual owner(s) are recorded separately from managing organization.
- Management agreement validity and service responsibilities are recorded.
- Sensitive owner details have restricted visibility.
- Changes preserve history.

**E03-S03 — Property address and availability**
As a Manager, I want to maintain address and unit availability.

Acceptance criteria:
- Structured address supports address, locality, city, state and postal code.
- Unit statuses include Available, Occupied, Reserved, Under Maintenance and Unavailable.
- Vacancy date, expected rent and occupancy history can be recorded.
- Overlapping active leases for a unit are prevented except joint tenants on the same lease.
- Public address visibility can be configured.
- MVP uses text/locality search; map UI/provider remains post-MVP.

**E03-S04 — Amenities and inventory**
As a Manager, I want to record property amenities and unit inventory.

Acceptance criteria:
- Property amenities can be configured (e.g. parking, lift, security, gym, pool/common areas).
- Unit furniture/appliances can be recorded with New/Good/Fair/Damaged condition.
- Inventory can be associated with inspections and damage records.
- Access is permission-controlled.

Dependencies: E00, E02.

### E04 — Tenant records, invitations and verification
**Priority:** P0

**E04-S01 — Tenant record creation**
As a Manager, I want to create a tenant record before the tenant has an account.

Acceptance criteria:
- Tenant record captures agreed contact/profile details.
- Tenant can be linked to an existing user or invited to create an account.
- Duplicate detection warns about likely existing contacts.
- Tenant data is scoped to organization and visible only to authorized roles.

**E04-S02 — Tenant invitation and account linking**
As a Manager, I want to invite a tenant by email/mobile.

Acceptance criteria:
- Tenant invitation is sent to selected contact.
- Accepting invitation creates or links the tenant's user account.
- Public self-registration cannot create a tenancy or tenant access without an authorized invitation/link.
- Invitation expiry, resend, revoke and acceptance are tracked.
- Tenant can access only their own authorized records after acceptance.

**E04-S03 — Tenant verification workflow**
As a Manager, I want to review tenant identity/address documents.

Acceptance criteria:
- Verification states: Pending, In Review, Verified and Rejected.
- Authorized tenant can submit required documents.
- Reviewer can add notes and rejection reason.
- Reviewer identity and timestamps are stored.
- Documents are private and access-controlled; automated identity/background checks are excluded from MVP.

Dependencies: E01, E02, E05.

### E05 — Document management
**Priority:** P0

**E05-S01 — Secure document upload and association**
As an authorized user, I want to upload documents against the relevant business record.

Acceptance criteria:
- Documents can be associated with supported records (tenant, property, unit, lease, maintenance, inspection and expense as applicable).
- Metadata includes uploader, timestamp, file type/size and association.
- File type/size validation and secure storage are enforced.
- Storage uses the provider-independent adapter.
- No public/unprotected document URLs are exposed.

**E05-S02 — Document access and history**
As an authorized user, I want to view/download only documents I am permitted to access.

Acceptance criteria:
- Server validates organization, record and role access for every operation.
- Tenant access is limited to documents explicitly shared with their tenancy.
- Sensitive identity documents are further restricted to authorized reviewers.
- Upload/version/deletion events are audited; legally required records are retained according to policy.
- Unauthorized cross-organization and cross-tenant document access tests pass.

Dependencies: E00, E02.

### E06 — Lease lifecycle and draft agreements
**Priority:** P0

**E06-S01 — Create and manage leases**
As a Manager, I want to create a lease for a unit and one or more tenants.

Acceptance criteria:
- Lease links organization, property/unit and one or more tenant records.
- Single and joint tenancy are supported; primary contact can be identified.
- Guarantors and non-leaseholder occupants are distinct from legal tenants.
- Fixed-term, month-to-month and open-ended terms are supported.
- Start/end dates, rent terms, deposit and payment terms are recorded.
- Invalid overlapping active leases are rejected.

**E06-S02 — Lease changes, renewal and termination**
As a Manager, I want to renew, extend or terminate a lease while retaining history.

Acceptance criteria:
- Renewals/extensions preserve prior versions and dates.
- Early termination captures date and reason.
- Lease status and lifecycle transitions are validated.
- Expiry/renewal dates are available to reminders.
- Historical leases remain readable to authorized parties.

**E06-S03 — Lease templates and draft generation**
As an Owner/Admin, I want reusable lease templates and generated draft agreements.

Acceptance criteria:
- Residential and commercial templates are supported.
- Clauses and organization-specific templates can be configured.
- Template version history is retained.
- Lease/rent/deposit/duration terms populate draft documents.
- Additional terms and uploaded existing documents are supported.
- Draft can be previewed and downloaded.
- Digital approval/signing is explicitly excluded from MVP.

Dependencies: E03, E04, E05.

### E07 — Rent schedules, payment records and deposits
**Priority:** P0

**E07-S01 — Configure rent schedules**
As a Manager, I want to define a rent schedule for a lease.

Acceptance criteria:
- Monthly, weekly, quarterly, half-yearly, annual and custom intervals are supported.
- Due dates, grace period and late-fee rules are configurable per lease.
- Scheduled rent increases can be recorded.
- Schedule uses organization timezone and currency settings.
- Schedule changes preserve history.

**E07-S02 — Generate rent dues and track balances**
As a Manager/Tenant, I want rent dues and outstanding balances to be visible.

Acceptance criteria:
- Rent due records can be generated from schedules.
- Generation is idempotent and does not create duplicate dues on retry.
- Full and partial payment records update balances correctly.
- Shared joint rent applies payments to one lease balance; every tenant party sees the full lease-level total due, total paid and outstanding balance, clearly labelled as shared.
- Shared-rent payment/allocation history is available to all tenant parties, while payer identity and private payment references follow the approved D03 privacy rule.
- Split joint rent tracks each tenant responsibility separately and does not expose other tenants' private transactions.
- Overdue status and late fee calculations follow configured rules.
- No gateway or automatic charging is included.

**E07-S03 — Record payments**
As an authorized Manager, I want to record payments received outside the platform.

Acceptance criteria:
- Payment amount, date, method/reference and recorder are captured.
- Partial payments and multiple payments per due are supported.
- Corrections/voids preserve an audit trail rather than erasing history.
- Tenant sees only relevant lease/payment information.
- Currency and decimal precision are respected.

**E07-S04 — Manage security deposits**
As a Manager, I want to track deposit collection, deductions and refunds separately from rent.

Acceptance criteria:
- Deposit amount and amount due are recorded per lease.
- Partial/multiple collections are supported.
- Full/partial refunds and deductions with reason/evidence are supported.
- Outstanding deposit/refund balance and status are visible.
- Complete transaction history is preserved and auditable.
- Deposit records are not mixed into rent balances.

Dependencies: E06, E02, E05.

### E08 — Tenant portal and tenancy onboarding
**Priority:** P0

**E08-S01 — Tenant portal**
As a Tenant, I want a private portal for my tenancy.

Acceptance criteria:
- Tenant can view own profile, active lease, relevant rent dues/payment history, deposit status, shared documents, maintenance requests and notifications.
- For a shared-rent lease, every tenant party sees the full shared lease-level total due, total paid, outstanding balance and shared payment/allocation history, clearly labelled as shared.
- Shared-rent amounts are not presented as an individual tenant's contribution; payer identity/private reference visibility follows D03.
- Tenant cannot enumerate other tenants, units or organization records or access another tenant's private profile, contact details, identity/verification documents or private conversations.
- Web and mobile experiences enforce equivalent access rules.

**E08-S02 — Move-in onboarding**
As a Manager, I want a tracked move-in checklist.

Acceptance criteria:
- Workflow covers invitation/account, profile/documents, verification, lease association, inspection, inventory, utility readings and portal access.
- Mandatory steps can be configured.
- Progress and reminders are visible.
- Joint tenants complete individual steps independently where applicable.
- Actor and audit history are retained.

Dependencies: E04, E05, E06, E07, E09.

### E09 — Inspections, move-out and lease closure
**Priority:** P1 (inspection foundation may be needed for P0 move-in)

**E09-S01 — Move-in, move-out and periodic inspections**
As a Manager, I want structured inspection records.

Acceptance criteria:
- Inspection types include move-in, move-out and periodic.
- Room-by-room condition, notes, photos and supporting documents are captured.
- Reports can be generated/downloaded.
- Inspection history is preserved and permission-controlled.

**E09-S02 — Compare condition and record damage**
As a Manager, I want to compare move-in and move-out condition.

Acceptance criteria:
- Relevant inspection records can be compared.
- Damage records include description, evidence and related location/item.
- Findings can link to maintenance and proposed deposit deductions.
- Changes and decisions are auditable.

**E09-S03 — Complete move-out and close lease**
As a Manager, I want to close a tenancy with a traceable final balance.

Acceptance criteria:
- Move-out date and reason are recorded.
- Final rent/utility balances, damage, maintenance and deposit deduction/refund are reconciled.
- Receipts and evidence can be attached.
- Lease is closed and unit status updated.
- Joint tenant outcomes are tracked individually where required.
- No historical tenancy or financial records are deleted.

Dependencies: E06, E07, E05, E09-S01, E10.

### E10 — Property operations
**Priority:** P1

**E10-S01 — Maintenance requests and work tracking**
As a Tenant/Manager, I want maintenance requests tracked from submission to closure.

Acceptance criteria:
- Tenant can submit description, category, priority and photos/documents.
- Manager can review, approve, reject or request more information.
- Work can be assigned to internal staff or external vendor.
- Status flow: Open → Assigned → In Progress → Resolved → Closed.
- Comments, updates, work notes, cost and completion details are recorded.
- Emergency priority and reopening a resolved request are supported.

**E10-S02 — Basic vendor directory**
As a Manager, I want vendor details and assignment history.

Acceptance criteria:
- Vendor name, company/contact and service categories are stored.
- Assignments, quotations/invoices, estimated/actual costs and notes are recorded.
- Vendor can be active/inactive; optional ratings are supported.
- No vendor self-service portal in MVP.

**E10-S03 — Property expenses**
As an Owner/Manager, I want basic property/unit expense records.

Acceptance criteria:
- Property-level and unit-level expenses are supported.
- Categories include taxes, insurance, utilities, common-area costs, repairs and appliances.
- One-time and recurring expenses, vendor/reference, attachments, estimated/actual cost and approval status are supported.
- Reports can summarize expenses.
- This is not a full accounting/bookkeeping/tax system.

**E10-S04 — Utilities and meter readings**
As a Manager, I want to track utility meters, consumption and bills.

Acceptance criteria:
- Electricity, water, gas and internet are supported.
- Meter details/readings and consumption calculations are recorded.
- Bills/payment records and history are stored.
- Tenant-paid, landlord-paid and shared utility arrangements are supported.
- Manual entry/document upload only; no provider integration.

**E10-S05 — Tasks and recurring work**
As a Manager, I want operational tasks assigned and tracked.

Acceptance criteria:
- Tasks cover inspections, preventive maintenance, rent follow-ups, renewals, meter readings and document/insurance expiry.
- Assignee, due date, priority and Pending/In Progress/Completed/Cancelled status are recorded.
- Recurrence, overdue alerts and task history are supported.
- Access respects organization/property assignments.

**E10-S06 — Shared calendar**
As a team member, I want a calendar of relevant operational dates.

Acceptance criteria:
- Calendar includes lease dates, rent due, inspections, maintenance/vendor visits, task deadlines, meter readings and deposit deadlines.
- Day/week/month views and filters are available.
- Organization timezone is applied.
- Access is permission-aware and calendar export supports .ics.

Dependencies: E02, E03, E05, E06, E07, E08.

### E11 — Communication and notifications
**Priority:** P1

**E11-S01 — Announcements and direct communication**
As a Manager, I want to communicate with tenants and team members.

Acceptance criteria:
- Organization/property/unit announcements are supported.
- Direct tenant-manager conversations and maintenance conversations are supported.
- Read/unread state, attachments and message history are retained.
- Joint tenants receive shared lease announcements as configured; private conversations remain private.
- Role and assignment permissions are enforced.

**E11-S02 — Notification preferences and delivery**
As a user, I want relevant notifications on my preferred channels.

Acceptance criteria:
- Email, in-app, mobile push and SMS channels are supported through provider adapters.
- User and organization preferences and templates are configurable.
- Delivery status, failures and retry are tracked.
- Critical account/security notifications cannot be disabled.
- Events include invitations, lease expiry/renewal, rent due/overdue/payment, deposit, maintenance, announcements and document updates.

Dependencies: E01, E02, E06, E07, E10.

### E12 — Enquiries, listings and public discovery
**Priority:** P1

**E12-S01 — Prospective rental enquiry management**
As a Leasing/Property Manager, I want to track enquiries through conversion.

Acceptance criteria:
- Capture contact details, source, visit, feedback, contact attempts and follow-ups.
- Statuses: New, Contacted, Visit Scheduled, Interested, Application Received, Converted and Rejected.
- Conversion reuses contact data and detects duplicates.
- Enquiry belongs to responsible organization and respects management agreement.
- Visibility, assignment and retention are permission-controlled.

**E12-S02 — Create and publish listings**
As an Owner/Manager, I want to publish public or private rental listings.

Acceptance criteria:
- Listing supports photos, rent, deposit, amenities, availability, description and terms.
- Publish/unpublish, expiry and status are supported.
- Shareable links can be sent through external channels.
- Enquiries flow to the responsible organization's dashboard.
- Tenant/owner private data is not exposed.

**E12-S03 — Public rental discovery**
As a prospective renter, I want to search published properties.

Acceptance criteria:
- Search supports city/locality and property type.
- Filters include rent, bedrooms, amenities and availability.
- Listing detail includes authorized photos and property information.
- Visitor can submit an enquiry or visit request.
- Public visit requests capture preferred date(s), time window(s), visitor contact details and optional note; guests may submit without signing in.
- Route visit requests to the listing's responsible organization. Only members authorized for that enquiry can access prospect contact details under D15.
- Authorized organization members can confirm a specific time, propose an alternative date/time or decline with an optional reason; retain status, actor, timestamp and response history.
- Notify the visitor of the organization's response through existing notification preferences. A visit is scheduled only after a specific time is confirmed; a proposed alternative is not yet a booking.
- Display and record visit times using the organization's timezone. No instant slot booking, public real-time availability calendar or automatic slot allocation is required for MVP.
- For confirmed visits, visitors can request cancellation or propose rescheduling; they cannot directly change or cancel the visit.
- An authorized organization member confirms or declines each change request. For rescheduling, confirm a specific new date/time; the original confirmed visit remains current until the new time is confirmed. For cancellation, the visit remains confirmed until cancellation is confirmed.
- Preserve original visit details and the full change-request/response history, including requester, responding actor and timestamps. Notify the visitor of the outcome using existing notification preferences.
- Provide organization-level configuration for eligible roles and/or named members who may confirm visits, decide cancellation/reschedule requests and decline requests; support an optional additional approval step with configured approver role(s)/user(s).
- Keep enquiry visibility/work assignment permissions separate from visit-decision permissions. Enforce configured visit authority server-side across web/mobile/API and record every decision and approval with actor, approver where applicable and timestamps.
- Generate a unique, non-sequential reference code and high-entropy secure access link for every guest enquiry/visit request; deliver the link to the submitted contact channel.
- Provide a visitor request-status page showing only visitor-safe status, visit dates/times and organization responses; allow permitted follow-up/cancellation/reschedule requests without requiring an account.
- Verify control of the submitted email/mobile before disclosing request details or accepting change requests. A reference code alone must not grant access.
- Apply secure-token expiry, revocation/reissue, rate limiting, verification-attempt protection and audit logging; never expose internal notes, staff/vendor discussions, other enquiries or private organization data.
- Allow a visitor to withdraw their enquiry from the secure request page after verifying the submitted email/mobile; require an explicit confirmation step.
- On withdrawal, set the enquiry to Withdrawn, record actor and timestamp, notify the responsible organization, and suppress routine follow-ups/reminders. Preserve the enquiry and withdrawal history under applicable retention/privacy rules; do not automatically erase records.
- Enquiry withdrawal must not silently cancel an already confirmed visit. Require a separate visit-cancellation request under D23 and apply the configured organization decision/approval permissions under D24.

- Allow visitors to submit a separate personal-data deletion request through the verified D25 secure request page; distinguish it clearly from D26 enquiry withdrawal.
- Scope each deletion request to its current enquiry only. Do not automatically search for or include other enquiries sharing the same contact identifier; require a separate verified request for each additional enquiry and process them independently.
- Require contact verification and explicit confirmation. Submission creates a Pending Review request and must not automatically erase enquiry data.
- Route the request to the responsible organization for scope/identity review and assessment of applicable retention obligations; delete or anonymize eligible personal data and retain legally required records plus minimal audit evidence.
- Track Pending Review, Approved, Rejected/Partially Fulfilled and Completed states, decision/reason, responsible actor and timestamps; notify the visitor of the outcome.
- Where multiple organizations or the platform control relevant data, route the request to the appropriate controller/processor and communicate its scope. Do not hard-code statutory deadlines before legal policy is established.
- Guest browsing and enquiry/visit-request submission do not require an account.
- Saving a listing requires sign-in or creation of a prospective-renter user account; users can view/remove their own saved listings across authenticated sessions/devices.
- Favorites are private to the user and inaccessible to listing organizations/other users; server-side ownership checks are enforced.
- Prospective-renter account creation does not create a tenant profile or grant tenant portal access; tenancy access remains invitation/link based.
- Unpublished/expired listings in a user's favorites show an unavailable state without exposing private listing data; saving does not reserve a unit.
- Notify the saved-list owner when a favorited listing becomes unavailable/expires and when it becomes publicly available again.
- Use enabled in-app/email/mobile-push preferences; do not bypass user preferences or send duplicate alerts for the same availability transition.
- Do not send alerts for price changes or unrelated listing edits; notifications do not reserve a unit or guarantee availability.
- Users can share an individual currently public listing from its detail page or Saved Listings/Favorites through WhatsApp, email or the device's native share menu; do not provide collection-wide Favorites sharing.
- Shared links resolve only to the current public listing view and expose only D16-approved public fields; they do not reveal Favorites membership, account data, private address fields or owner/tenant contact details.
- Disable sharing for unpublished, expired or otherwise non-public listings; sharing must not bypass publication approval or platform moderation.
- English/Telugu, responsive design and SEO-friendly pages are supported.
- Only published public listings are discoverable; private listings require authorized sharing.
- MVP uses structured address and text/locality search, not interactive maps.

**E12-S04 — Listing approval and moderation**
As an organization approver/Platform Super Admin, I want listings reviewed and moderated.

Acceptance criteria:
- Organization can configure direct publication or approval-based publication.
- Approver, comments, rejection reason and history are recorded.
- Platform Super Admin can review reported listings and unpublish prohibited/fraudulent/misleading content with reason and audit.
- Organization can correct and resubmit.

Dependencies: E02, E03, E04, E05, E11.

### E13 — Dashboards, reports, activity and automation
**Priority:** P1

**E13-S01 — Role-based dashboards**
As a user, I want a dashboard relevant to my role.

Acceptance criteria:
- Owner/Admin sees portfolio, occupancy, vacancy, outstanding rent, lease expiry and maintenance summaries.
- Property Manager sees assigned properties, tasks, rent follow-ups, maintenance and inspections.
- Staff sees assigned tasks and pending work.
- Tenant sees lease, dues, payment history, maintenance and notifications.
- Platform Super Admin sees organizations, registrations, usage, support tickets and system health.
- Every widget is scoped to authorized records.

**E13-S02 — Operational reports and exports**
As an authorized user, I want reports for property operations.

Acceptance criteria:
- Reports cover occupancy/vacancy, rent collection/outstanding, lease expiry/renewal, deposit status, maintenance, expenses and tenant/property summaries.
- Date/property/status filters are supported.
- Authorized Excel/PDF exports are available.
- Large exports run asynchronously where appropriate and respect access controls.

**E13-S03 — Organization activity feed**
As an Owner/Admin/authorized member, I want a feed of recent organization activity.

Acceptance criteria:
- Feed includes property/tenant/lease changes, rent/deposit updates, maintenance/inspection, invitations/membership and approvals.
- Actor, date/time and relevant record are displayed.
- Filters by type/property/user are supported.
- Feed permissions are role/org-aware and separate from detailed security audit logs.

**E13-S04 — Basic automation**
As an Owner/Admin, I want routine reminders and records generated automatically.

Acceptance criteria:
- Supports rent due generation, due/overdue reminders, lease expiry/renewal, maintenance/inspection reminders, recurring tasks, document expiry and meter-reading reminders.
- Timing and recipients are configurable.
- Jobs are idempotent, timezone-aware and retryable.
- Execution history and failures are visible to authorized operators.
- No payment gateway or automatic rent charging is performed.

Dependencies: E06, E07, E10, E11, E12.

### E14 — Imports, support and help centre
**Priority:** P1

**E14-S01 — Data import**
As an Owner/Admin, I want to import existing rental data.

Acceptance criteria:
- CSV/Excel imports support properties/buildings/units, tenants, active leases, rent schedules/history, deposits and vendors.
- Downloadable templates and field mapping are available.
- Validation and preview occur before commit.
- Duplicate detection and row-level error reports are provided.
- Import history, actor and organization are recorded.
- Imports run safely for large files and obey tenant isolation.

**E14-S02 — Bulk operations and export**
As an authorized user, I want efficient, safe bulk operations and controlled exports.

Acceptance criteria:
- Support bulk tenant invitations, rent-schedule generation, approved notification dispatch, document uploads linked to explicitly selected records and authorized CSV data exports. No generic bulk editor or bulk deletion in MVP.
- Preview organization/property scope, exact targets, settings and expected outcomes; require explicit confirmation.
- Recheck operation and per-record permissions at execution time; apply existing approval, notification preference, deduplication, financial and privacy rules.
- Process safe items independently; report completed, skipped and failed items with actionable per-item reasons. Do not silently omit inaccessible records.
- Default maximum 500 targets/recipients per job, subject to platform-configured limits and server-side rate/payload controls.
- Use asynchronous jobs above a small synchronous threshold, with progress, stable job references and clear lifecycle states.
- Use job/item idempotency keys; retries must not duplicate invitations, dues, notifications, uploads or exports.
- Cancellation is available only before processing starts; no destructive rollback after execution begins.
- Bulk notifications show recipients, channel, template/language and content before dispatch; no unrestricted mass messaging or recipient disclosure.
- Pending/active invitations are detected and excluded; resend requires explicit authorized retry.
- Every uploaded document is explicitly mapped to a permitted record/category; validate file safety and never overwrite or publish silently.
- Structured exports are CSV; readable reports/statements follow approved PDF/CSV rules. XLSX workbooks and unrestricted database dumps are deferred.
- Exports match selected filters/columns and current authorization, use bounded server-side generation, and reject oversized requests rather than silently truncate.
- Generated files use private storage, authenticated retrieval, fresh authorization and 24-hour default expiry.
- Audit actor, organization, action, scope, settings, timestamps, outcomes and failures; retain metadata/files according to configured operational/legal policy.

**E14-S03 — Support ticket management**
As a user, I want to raise and track a private, auditable support request.

Acceptance criteria:
- Categories: Account, Technical, Property Management, Billing and Other; subject and description required.
- Personal/account tickets are visible only to requester and authorized platform support. Organization Owners/Admins see only tickets explicitly linked to their organization/property, never all tickets raised by members.
- Requesters see their own tickets and customer-visible replies/status only. Support staff access assigned tickets or authorized queues; Super Admin/support leads administer assignment.
- Support staff control operational priority (Low/Normal/High/Urgent) and status (Open, In Progress, Waiting for User, Waiting for Support/Third Party, Resolved, Closed); changes are audited.
- Separate customer-visible replies from support-only internal notes at the authorization/data layer; internal notes never appear in customer views, notifications or exports.
- Support authorized private attachments with file validation, private storage and per-download authorization; initial limit 5 files/comment and 10 MB/file.
- Preserve append-only comments, status/assignment history and attachment references. No silent edit/delete of submitted messages.
- Support resolution summary and requester reopening within 7 calendar days; after that, create a related new ticket.
- Send privacy-safe in-app/email notifications for customer-visible events; deduplicate and recheck preferences/authorization at dispatch.
- Provide authorized filters/search, server-side pagination, clear error/retry states, rate limiting and audit of sensitive ticket access/actions.
- Retain records according to configured platform/organization policy and legal requirements; no arbitrary short default auto-deletion.
- No guaranteed SLA in MVP; urgent priority is triage, not emergency response.

**E14-S04 — Basic bilingual Help Centre**
As a user, I want accessible, searchable and trustworthy help articles in my app language.

Acceptance criteria:
- Provide landlord/property manager getting-started guides, tenant portal guides, common MVP workflow instructions and FAQs across account, lease, rent, maintenance and organization topics.
- Publish separately reviewed English and Telugu versions; default to app language and clearly label any available fallback language. Never present unreviewed machine translation as approved.
- Organize articles by role/topic; role labels do not grant feature access. Search published titles, summaries, body and curated tags; support useful cross-language discovery with clear result language labels.
- Add contextual article links to relevant workflows, empty/error states and a user-confirmed Contact Support path that follows ticket privacy rules.
- Add optional Yes/No helpfulness feedback with basic duplicate/abuse controls and privacy-minimized aggregate analytics.
- Platform Help Centre admins/support leads manage draft, preview, review, publish, unpublish and archive. Organization admins cannot publish global articles. Version language content independently and retain publication/audit history.
- Published articles use stable IDs/slugs; drafts and archived content are not visible to ordinary users. Search index updates are retry-safe.
- Use responsive accessible layouts, semantic headings/lists, descriptive links and alt text; instructional images have equivalent text.
- Distinguish loading, no results, unavailable search and retired article states. Preserve content versions and audit under configured/legal retention.
- Video tutorials, community forums and AI support assistant are deferred from MVP.

Dependencies: E02, E05, E11.

### E15 — Privacy, backup, offline mobile and release readiness
**Priority:** P1

**E15-S01 — Privacy and retention workflows**
As a user/admin, I want data export and account lifecycle requests handled safely.

Acceptance criteria:
- User/tenant data export, account deactivation/deletion requests and organization export are supported.
- Retention and lawful deletion/anonymization policies are configurable.
- Legally necessary lease/payment records are retained while PII is handled appropriately.
- Policy/consent acceptance is recorded.
- Sensitive access and privacy actions are audited.

**E15-S02 — Backup and recovery operations**
As an operator, I want backup and restore procedures.

Acceptance criteria:
- Backup frequency/schedule/retention are configurable.
- Database and file backup strategy is documented.
- Provider-supported point-in-time recovery is used where available.
- Organization export, restore test, backup logs and failure notifications are supported.
- Restore procedures are exercised and results recorded.
- Production provider/cost remains undecided until production readiness.

**E15-S03 — Limited offline mobile workflows**
As a Property Manager/Staff member, I want to capture limited work while offline.

Acceptance criteria:
- Recent property/unit data can be viewed offline within a defined cache limit.
- Inspection notes/photos and maintenance requests can be drafted offline.
- Sync state, retry and failure feedback are visible.
- Duplicate submission prevention and conflict detection/resolution are supported.
- Permissions are revalidated on sync; actor/timestamps are preserved.
- Sensitive cache is minimized and drafts are never silently discarded.

**E15-S04 — Accessibility, localization and performance**
As a user, I want accessible, localized and responsive experiences.

Acceptance criteria:
- WCAG 2.2 AA is the target for supported workflows.
- Keyboard, screen-reader, contrast, validation and zoom behavior are tested.
- English and Telugu are supported across web/mobile and relevant notifications.
- Default INR and Asia/Kolkata are configurable per organization; formatting is locale-aware.
- Pagination, indexing, optimized delivery and background processing are used where needed.
- Performance is tested against representative portfolios with thousands of units.

**E15-S05 — Security and release validation**
As a product owner, I want release readiness demonstrated before production.

Acceptance criteria:
- Unit, API integration, frontend component and end-to-end tests cover Owner, Manager, Staff and Tenant workflows.
- Organization/property/tenant isolation tests cover positive and negative cases.
- Authentication, MFA, recovery, document access and audit controls are tested.
- Migration and background-job retry/idempotency tests pass.
- Android and iOS build validation is performed.
- Accessibility, performance and security checks are included in release evidence.
- Open critical/high severity defects and known limitations are documented before release approval.

Dependencies: all relevant epics; hardening is iterative and begins before final release.

## 3. Post-MVP and future backlog (not part of MVP acceptance)

| ID | Capability | Phase |
|---|---|---|
| P2-01 | Interactive map discovery, map/radius search, approximate public location and map-based visit planning | Post-MVP |
| P2-02 | Digital agreement review/approval/signing with versioned party approvals, reminders and complete history | Post-MVP |
| P2-03 | Advanced e-signature and identity verification | Post-MVP |
| P2-04 | External rental portal integrations (MagicBricks, 99acres, Housing.com) | Post-MVP |
| P2-05 | Automated tenant identity/background checks | Post-MVP |
| P2-06 | AI support assistant and video tutorials | Post-MVP |
| P3-01 | Payment gateway and automatic rent collection | Future |
| P3-02 | Full accounting, bookkeeping and tax automation | Future |
| P3-03 | Vendor self-service portal | Future |

## 4. Cross-cutting definition of done

A story is not complete until applicable items below are satisfied:
- Acceptance criteria are demonstrably met and reviewed.
- Server-side authorization and organization/property scoping are implemented and tested.
- Input validation, safe errors and audit events are included where relevant.
- Unit/integration/UI tests cover success, failure, boundary and unauthorized cases.
- API/OpenAPI and user-facing documentation are updated.
- Web and mobile behavior is considered; platform-specific differences are documented.
- English/Telugu and timezone/currency behavior are respected where relevant.
- Loading, empty, error and retry states are usable.
- Accessibility and responsive behavior are checked.
- No secrets or sensitive data are logged or committed.
- CI passes; migrations and background jobs are safe to retry.
- Feature is merged only through an approved PR; no direct commits to main.

## 5. Open design decisions to resolve before the relevant epic starts

These are implementation questions, not new product commitments:
1. Detailed organization onboarding fields and any verification required for each organization type.
2. Exact permission matrix for each role and each module/action.
3. Tenant-visible versus staff-only document categories and retention rules.
4. Rent allocation rules for split/shared joint rent, including overpayments, reversals and adjustments.
5. Supported payment-record methods and correction/void workflow (recordkeeping only; no gateway).
6. Lease numbering, document numbering and organization-specific templates.
7. Management agreement fields and which services/permissions are granted by each arrangement.
8. Offline cache limits, conflict resolution UX and supported offline duration.
9. Import file limits, supported formats, field mapping and duplicate matching rules.
10. Notification provider choices and delivery fallback policy; keep provider replaceable.
11. Exact report definitions and calculations (e.g. occupancy, collection rate, outstanding balance).
12. Organization-level retention defaults and legal review requirements for target markets.

Resolve each question during detailed design for the associated epic; do not block unrelated foundation work.

## 6. Explicit implementation guardrails
- This backlog does not authorize application code changes. Obtain explicit approval before coding.
- Build a modular monolith first; do not introduce microservices prematurely.
- Keep storage, job processing and hosting provider-independent.
- Verify InfinityFree-to-Render MySQL connectivity before selecting it for development.
- Production infrastructure, pricing, payment gateway, finance and cost decisions remain postponed until production readiness.
- Never commit directly to main/base. Use feature branches and PRs; run CI before review. The user manually approves/merges.
- Do not implement post-MVP/future items as part of MVP without a later scope decision.


### Visitor deletion-request tracking — confirmed product requirement (D29)

- Provide status tracking on the existing verified secure visitor request page for Pending Review, Approved, Rejected/Partially Fulfilled and Completed.
- Show visitor-safe outcome/explanation and submitted/updated timestamps; never expose internal notes, reviewer-only details or unrelated enquiries.
- Notify the visitor on status changes using enabled existing notification channels/preferences; deduplicate events and keep sensitive information out of notification previews.
- Link notifications to the secure page and require verification again where appropriate.


### Converted-enquiry deletion handling — confirmed product requirement (D30)

- If an enquiry has been converted into a tenancy, a deletion request submitted through that enquiry's secure visitor link applies to the original enquiry data only.
- Review eligible enquiry data for deletion/anonymization subject to applicable retention obligations.
- Do not automatically delete/deactivate the tenant account, tenancy, lease, rent/payment history or other legally/operationally required tenancy records.
- Tenant-account or tenancy-related privacy requests use a separate authenticated process and review.


### Visitor deletion-request clarification — confirmed product requirement (D31)

- An authorized organization reviewer may request clarification while reviewing a visitor deletion request.
- Move the request to Pending Information and notify the visitor through the existing verified secure request page and enabled notification channels.
- Require contact verification before the visitor views/responds; append the response to the same request history with actor and timestamp.
- Return the request to Pending Review for organization review after the response.
- Keep internal reviewer notes private; do not change the original enquiry-only request scope or automatically delete data.
- Expose Pending Information as a visitor-safe status alongside existing deletion-request statuses.


### Unanswered deletion-request clarification reminders — confirmed product requirement (D32)

- Allow configuration of clarification response deadlines and reminder timing.
- If the visitor has not responded by the deadline, retain Pending Information; do not automatically approve, reject or close the request.
- Send reminders through enabled existing notification channels and link to the verified secure request page.
- Deduplicate reminder events and record attempts/delivery outcomes.
- Keep sensitive details out of notification previews; an authorized reviewer determines the next step.


### Organization configuration for deletion clarification reminders — confirmed product requirement (D33)

- Organization Owner and Organization Admin can configure organization-wide response deadlines and reminder schedules for Pending Information deletion requests.
- Individual reviewers may review requests and request clarification but cannot override organization-wide settings.
- Make the active policy visible to authorized reviewers.
- Audit each settings change with actor and timestamp.
- Apply settings consistently to requests handled by the organization.


### Configurable clarification reminder frequency — confirmed product requirement (D34)

- Allow Organization Owner/Admin to configure reminder intervals and a maximum reminder count for Pending Information deletion requests.
- Enforce platform-defined bounds for valid intervals and reminder count; do not allow excessive or unbounded schedules.
- Respect the visitor's enabled existing notification channels and the configured response deadline.
- Deduplicate scheduled reminders and record each attempt and delivery outcome.
- Expose the active organization schedule to authorized reviewers; do not allow per-request overrides.


### Applying updated reminder settings to pending requests — confirmed product requirement (D35)

- Apply updated organization reminder intervals and maximum reminder count to all existing Pending Information requests and future requests.
- Preserve sent reminder history; never resend an already-sent reminder solely due to a settings change.
- Recalculate future eligible reminders under the latest settings and deduplicate dispatch.
- Keep existing request deadlines unchanged unless the organization explicitly changes the deadline policy.
- Audit the configuration change, actor and effective timestamp.


### Final decision authority for visitor deletion requests — confirmed product requirement (D36)

- Allow explicitly authorized reviewers to investigate, request clarification and submit recommendations.
- Restrict final approval/rejection to Organization Owner or Organization Admin.
- Distinguish reviewer recommendation from final decision in workflow and status transitions.
- Enforce authorization server-side for all final-decision actions.
- Record decision-maker, outcome, rationale and timestamp in immutable request/audit history.


### Mandatory explanation for rejected/partially fulfilled deletion requests — confirmed product requirement (D37)

- Require Organization Owner/Admin to provide a visitor-safe explanation before final rejection or partial-fulfillment decision.
- For partial fulfillment, record what was completed and what could not be fulfilled, with the reason.
- Show the explanation on the visitor's verified request-status page and notify through enabled existing channels.
- Keep internal reviewer notes private and separate from the visitor-facing explanation.
- Persist decision, explanation, decision-maker and timestamp in request history/audit.


### One-time appeal for visitor deletion requests — confirmed product requirement (D38)

- Allow one appeal when a visitor deletion request is rejected or partially fulfilled.
- Submit the appeal through the existing verified secure request page; require contact verification and a non-empty appeal reason.
- Keep the appeal scoped to the original enquiry and preserve the original decision/explanation as immutable history.
- Route appeal review to the responsible organization; only Organization Owner/Admin may record the final appeal decision and rationale.
- Record appeal submission, reviewer/decision-maker, timestamps, outcome and visitor-safe explanation/history as applicable.
- Show the visitor-safe appeal status/outcome on the verified page and notify through enabled existing channels.
- Prevent a second appeal for the same deletion request; do not bypass applicable legal or operational retention rules.


### Successful deletion-request appeal automatically approves original request — confirmed product requirement (D39)

- When the Organization Owner/Admin upholds the visitor's one permitted appeal, automatically transition the original deletion request to Approved.
- Approval covers the full original enquiry-only scope, including previously rejected or unfulfilled portions; do not create a replacement request or require another approval.
- Fulfill by deleting/anonymizing eligible data subject to legal and operational retention requirements; record retained categories and reasons.
- Preserve original decision, appeal decision, resulting approval and fulfillment outcomes as linked, append-only history with actors and timestamps.
- Update the verified visitor status page and notify through enabled existing channels.


### Lease lifecycle and financial safety addendum (D130–D137)

Apply these acceptance criteria across E06–E09:
- Legal tenants, guarantors and occupants are distinct lease-party types. Only legal tenants receive tenant-portal access by default; primary-contact designation does not expand permissions.
- Reject overlapping exclusive occupancy arrangements using a transactionally safe server-side check. Joint tenants share one lease record.
- Renewal/extension and material amendments create a new effective-dated version; prior terms and generated documents remain accessible read-only to authorized users.
- Generated draft documents retain the exact template version and populated-data snapshot. Template edits affect future drafts; explicit regeneration preserves previous generated versions.
- Move-in/out checklists use standard steps with organization-configurable required/optional status. Track individual tenant steps independently where applicable; checklist completion does not itself change lease lifecycle status.
- Rent schedule changes are versioned and prospective by default for not-yet-generated dues. Existing dues/payment allocations require an explicit authorized correction with reason and configured approval.
- Rent due generation is idempotent per lease/schedule/period, timezone-aware, bounded and safely retryable; no duplicate dues on retry/concurrent execution and no automatic charging.
- Lease expiry reminders are informational; they never renew or terminate a lease automatically.




### Lease calculation acceptance criteria (D138–D142)
- Lease start/end dates are inclusive calendar dates in organization timezone. Partial-period rent uses billing-period calendar-day proration and rounds once to supported currency minor unit; UI previews inputs and result.
- Custom schedules require a positive interval/unit, first due date and explicit period boundaries. Rent increases are explicit, authorized, effective-dated versions and affect future ungenerated dues only.
- Split-rent allocations use largest-remainder minor-unit rounding; party allocations sum exactly to the lease due. Unapplied credits remain at lease scope for shared rent or party scope for split rent; no automatic refunds or cross-party transfers.
- Late fees are optional/off by default; fixed amount or percentage of overdue rent, once per due after grace period, no compounding/daily accrual. Record separately and support audited corrections/waivers.
- Deposit contributions are tracked per party when known. Refund/deduction allocation is proportional to recorded contributions by default; explicit alternative allocations require actor, reason, reconciliation and applicable approval.
- Tests cover leap years, month lengths, inclusive end dates, partial periods, currency rounding/remainder distribution, schedule version boundaries, duplicate generation, overpayment credits and deposit allocation reconciliation.

These acceptance rules remain subject to applicable law and agreement review before production; do not add automatic indexation or inferred equal deposit shares.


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


### Rent allocation, settlement and reconciliation — approved decisions (D158–D163)
- Allocate partial payments FIFO to oldest rent dues within the same responsibility scope; do not automatically allocate rent receipts to fees/deposits.
- Allow one payment to cover multiple rent dues only within the same lease/tenant responsibility scope; keep rent, fees and deposits as separate allocation categories.
- Retain overpayments as unapplied same-scope credits; future application is explicit and authorized. No automatic cross-tenant transfer/refund.
- Cheques are Pending Clearance until authorized clearance; bounced/rejected cheques reverse allocation and reopen outstanding balances with history preserved.
- Never edit/delete committed payments. Use linked audited corrections/reversals; refunds are separate linked outgoing transactions; chargebacks/rejections reverse allocations. Apply organization approval rules.
- MVP reconciliation is manual status/reference/notes only; bank integration, statement import and auto-matching are excluded.

### Outstanding balances and statements — confirmed defaults (D164–D172)
- Show due, paid/allocated, unapplied credit and outstanding separately; do not net unapplied credits into headline outstanding.
- Derive due status server-side (Upcoming, Due, Partially Paid, Paid, Overdue, authorized On Hold) from dates and valid financial events.
- Calculate outstanding using rent dues less valid cleared/received allocations and explicitly applied credits, plus separately itemized applicable late fees. Pending cheques do not count as paid; reversals reopen balances.
- Provide read-only period statements with opening/closing balances, rent dues, allocations, credits, adjustments and reversals. Include transaction/record dates, reference/receipt number and method subject to viewer permissions.
- PDF download/print for authorized users/tenants; CSV only for authorized organization users. Statement generation does not create ledger entries/invoices.
- Dashboard distinguishes collected/allocated, outstanding, overdue, unapplied credits and pending cheque clearance.
- Dispute flags alone do not change financial amounts/status. Balance summaries must be reproducible from append-only source events.
- Test FIFO across multiple periods, partial settlement, same-scope constraints, pending/cleared/bounced cheques, reversals/refunds/chargebacks, credits, statement opening/closing reconciliation, timezone boundaries and split-rent data isolation.

**Blocked for owner approval:** opening balance/import history; write-off/waiver authority; formal tenant dispute process; scheduled statement issuance; and period locking/backdated entries.
## Rent collection backlog addendum — D173–D177

Add the following MVP backlog capabilities and acceptance criteria:

1. **Opening balance entry and historical import (D173)**
   - Authorized Owner/Admin can record an opening rent balance for an existing tenancy with as-of date, reason, source/evidence and shared-lease or split-tenant responsibility allocation.
   - Provide a separate historical transaction import with file validation, preview, row-level errors, duplicate warnings, explicit commit and auditable batch provenance.
   - Imported records are labelled as historical imports; never fabricate receipts or claim independent bank verification.
2. **Waiver/write-off adjustments (D174)**
   - Authorized users can request full/partial waiver or write-off against a specific due/fee, with mandatory reason and amount.
   - Apply D10–D11 organization approval rules; persist an append-only adjustment event and visible history. No automatic write-off.
3. **Tenant disputes (D175)**
   - Tenant can flag a specific due/payment, enter a reason and optionally attach evidence.
   - Notify authorized finance users and expose tenant-safe status/outcome.
   - Dispute does not itself pause due dates/fees, change balance, reverse payment or waive charges.
4. **On-demand statements (D176)**
   - Tenant and authorized organization users can generate/download statements on demand.
   - No scheduled monthly statement jobs or automatic statement emails in MVP.
5. **Backdating controls and statement history (D177)**
   - Authorized finance users can backdate within configurable bounded window; exceptional older dates require Owner/Admin authorization, reason and approval/audit.
   - Preserve issued-statement generation history; subsequent statements reflect linked corrections without silently rewriting prior issuance records.
   - No full accounting period close/lock in MVP.

Historical import remains distinct from bank reconciliation (D163). All features must preserve D01–D04 visibility, D158–D172 allocation/balance rules and append-only financial history.

## Rent reminder and collection backlog — D178–D181

1. **Backdating policy (D178):** configure a 30-calendar-day default per organization; Owner/Admin may change it. Validate backdated dates server-side and require exceptional authorization, reason and applicable approval/audit outside the configured window.
2. **Tenant reminders (D179):** schedule default notifications 7 days before, on due date, 3 days overdue and 7 days overdue. Allow organization configuration/disablement of optional reminders. Deduplicate by due, reminder stage and recipient; stop future routine reminders after full settlement. Recheck preferences and authorization at dispatch.
3. **Recipient privacy (D180):** shared-rent reminders go to all lease parties and refer only to the shared lease balance. Split-rent reminders go only to the responsible tenant and their own amount/status. Aggregate organization alerts require finance permission. Test all channels against D01–D04.
4. **Internal follow-up (D181):** notify authorized finance users at overdue transition and create one internal follow-up task after 3 days overdue. No automated legal notices, threats, enforcement or legal action.

## Payment confirmations and overdue follow-up backlog — D182–D185

1. **Payment confirmation (D182):** after successful payment commit, notify relevant tenant recipients and expose the receipt. Shared-rent recipients are all lease parties; split-rent recipient is only the responsible tenant. Pending cheque notifications must say Pending Clearance and must not imply payment has cleared.
2. **Partial payment reminders (D183):** compute reminder amount from the latest outstanding due balance at dispatch. Show remaining balance only; stop reminders on full settlement. Recheck status and deduplicate scheduled events.
3. **Follow-up assignment (D184):** assign overdue follow-up to configured authorized property finance/manager user; otherwise authorized organization finance queue. Support audited reassignment and prevent unauthorized users from receiving or viewing the task.
4. **Dispute-aware wording (D185):** continue ordinary reminders for outstanding amounts while Under Review, with neutral status wording. Do not imply dispute outcome or change balance, due date, fees or collection state.

### Rent collection controls backlog (D186–D189)
1. **D186 — overdue escalation:** send one deduplicated Owner/Admin alert when a due reaches 7 days overdue, in addition to existing finance notifications. No additional automatic escalation stages.
2. **D187 — tenant payment evidence:** allow optional proof upload against a due/payment claim; validate file type/size and securely store it. Keep it Pending Review until an authorized finance user reviews it. Uploading proof never records/settles payment.
3. **D188 — finance permissions:** gate payment confirmation, cheque clearance, credit application, refunds and reversals behind explicit finance permissions and server-side checks. Tenants can submit evidence/disputes only; no ledger mutation.
4. **D189 — receipt PDF:** permit authenticated tenants to download only receipts visible under D01–D04 and share the downloaded file outside the app. Do not expose public/unauthenticated receipt URLs.

### Payment evidence lifecycle backlog (D190–D193)
1. **D190 — retention:** retain private payment evidence alongside the applicable financial record under the organization's retention/legal policy. Ensure cleanup respects legal holds and financial-history requirements; audit authorized deletion.
2. **D191 — review workflow:** allow authorized finance reviewers to set Accepted, Rejected or More Information Required with a required reason. Clearly separate evidence review from recording/confirming payment; review outcome must not change ledger state.
3. **D192 — multiple files/submissions:** allow repeat submissions against the same due/payment claim. Preserve each upload and review history; validate file type/size, securely store files and prevent overwrite.
4. **D193 — notifications:** send a deduplicated, privacy-safe notification to the submitting tenant on review status change. Require sign-in to see full outcome/reason and reauthorize access to evidence.

### Financial audit and export safeguards backlog (D194–D197)
1. **D194 — append-only financial audit:** capture actor/time/reason and linked target for payment, allocation, credit, refund, waiver and write-off changes. Restrict audit access; prevent ordinary edits/deletes and honor legal retention requirements.
2. **D195 — CSV export:** provide filtered payment/allocation CSV exports to authorized finance users only. Reapply organization, role, tenant-responsibility and field-level authorization on the server.
3. **D196 — export logging:** log who exported, when, export type and filters/date range. Use private controlled file delivery and exclude credentials, authentication secrets and unnecessary personal documents.
4. **D197 — failed-operation audit:** log rejected/failed financial actions with safe diagnostic context and correlation IDs. Keep attempts separate from committed ledger events; no balance or transaction mutation on failure.

## Financial reporting and rent performance backlog — D198–D201

- **D198 — Rent collection summary:** Implement monthly/custom-period totals for rent due, collected/allocated, outstanding, overdue and unapplied credits. Keep credits separate from outstanding and enforce shared/split visibility.
- **D199 — Property performance:** Add property/building/unit breakdowns with assignment and organization scoping; do not expose unauthorized property or tenant-level detail.
- **D200 — Aging report:** Calculate current outstanding balances into 1–30, 31–60, 61–90 and over-90-day buckets using due dates; partial payments reduce the bucket amount and settled dues are excluded.
- **D201 — Report export:** Add permission-controlled PDF/CSV exports using the exact report filters and authorization rules. Audit export requester, time, type, date range, filters and outcome; protect downloaded files.
- Add tests for date boundaries, timezone handling, partial allocations, unapplied credits, reversals/waivers, property assignment restrictions, shared/split tenant visibility, export authorization and reproducibility after corrections.

## Reporting date semantics and drill-down backlog — D202–D205

- **D202:** Use actual received/cleared date for collection metrics, never data-entry date. Exclude pending cheques until cleared. Preserve received, cleared and recorded timestamps independently.
- **D203:** Add report-as-of calculations for outstanding and aging using events effective on/before the selected end date and organization-timezone boundaries.
- **D204:** Preserve immutable generated-report metadata/snapshots. Later corrections affect newly generated reports according to effective dates, not prior snapshots.
- **D205:** Add drill-down from each summary metric to its contributing authorized source records; ensure detail totals reconcile exactly to the displayed metric.
- Test late-entered/backdated payments, cheque clearance/bounce, reversals, effective-dated corrections, report snapshot immutability, date/timezone boundaries, aggregation reconciliation and authorization at every drill-down.

## Financial report currency, precision, completeness and access auditing — D206–D209

- **D206:** Make organization currency explicit in report queries, results, UI and immutable snapshots. Group totals by currency; prevent mixed-currency grand totals and do not add automatic currency conversion.
- **D207:** Reuse ledger decimal/fixed-point calculations and configured minor-unit precision. Centralize report formatting/rounding and test that displayed aggregates reconcile with ledger totals.
- **D208:** Add explicit report/source-data completeness states. Show zero activity only for a successfully evaluated complete period; display clear incomplete/unavailable states for missing, delayed or failed data.
- **D209:** Add restricted audit events for sensitive report and report-snapshot access, separate from export audit records. Capture actor, organization, report/snapshot, time, action, scope and outcome; avoid recording report contents.
- Test multi-currency separation, currency precision, rounding boundaries, reconciliation, zero-activity periods, missing/incomplete source data, snapshot currency metadata, report access audit events and authorization enforcement.

## Saved report views, organization templates and secure report access — D210–D213

- **D210:** Implement personal saved report configurations (report type, filters, date range and display settings). Opening a saved view reruns the report with current data and authorization; it must not restore stale permissions or expose a frozen result.
- **D211:** Add Owner/Admin management of reusable organization report templates. Support create, edit, publish/unpublish and version/audit history as appropriate; templates configure presentation/query defaults but never grant report or property access.
- **D212:** Keep report and snapshot access authenticated and permission-checked on every request. Do not issue public report links or unauthenticated bearer URLs.
- **D213:** Exclude scheduled generation, recurring report jobs and automated report emails from MVP; retain on-demand generation and permitted manual exports.
- Test saved-view ownership and organization isolation, template publishing permissions, stale/invalid filter validation, changed user permissions after saving, cross-property and split-tenant access, authenticated snapshot retrieval and absence of public links/scheduled delivery.

## Saved-view limits, template governance and report retention — D214–D217

- **D214:** Enforce a limit of 20 personal saved report views per user per organization. Provide explicit delete/replace flows and clear limit messaging; protect against concurrent over-limit creation.
- **D215:** Add Owner/Admin template edit, unpublish and retire actions with audit/version history. Changes affect future template use only; preserve prior report snapshots.
- **D216:** Validate saved-view filters at execution time against current permissions and available fields. If invalid/unavailable, preserve the view and prompt the user to adjust it before execution; never silently remove filters or broaden results.
- **D217:** Apply organization-configured snapshot retention subject to legal requirements/holds. Provide authorized, auditable retention and deletion operations; do not silently delete snapshots or use an arbitrary short fixed default.
- Test per-user/org limits under concurrency, replacement behavior, template version history, immutable historical snapshots, revoked permissions, unavailable filters, legal holds, retention expiry and auditable deletion.

## Report privacy, template lifecycle and audit integrity — D218–D221

- **D218:** Implement server-enforced field/row authorization across report generation, aggregation, filtering, sorting, drill-down, snapshots and exports. Add safeguards against aggregate inference and differencing that could reveal restricted tenant/property data.
- **D219:** Restrict personal saved-view read/update/delete to its creator. Share organization templates only within the organization; revalidate all data permissions when a template is used.
- **D220:** Add template retirement lifecycle. Prevent hard deletion where historical report/snapshot references exist; retain stable template/version metadata and block retired templates from new report runs.
- **D221:** Make report-access and export audit events append-only for ordinary roles. Protect write paths/storage permissions; exceptional corrections must create linked, authorized, reasoned events without changing the original record.
- Test direct API access, field-level restrictions, small-group aggregate inference, exports/snapshots, cross-user saved-view access, cross-org template access, retired-template references and attempted audit tampering.

## Report usability and delivery completion — D222–D235

- **D222:** Add This Month, Last Month, This Quarter, This Year and Custom Range presets, using organization timezone boundaries.
- **D223:** Persist last-used filters/date range per user, organization and report; keep this separate from shared templates and saved views, and revalidate on every run.
- **D224:** Use server-side summary aggregation and bounded pagination for details; add stable sort keys and appropriate indexes; avoid unbounded client loads.
- **D225:** Add recoverable report error states and retry while preserving filters/date context. Confirm retries are read-only/idempotent.
- **D226:** Deliver the standard MVP report catalogue: rent collection, outstanding/aging, payment/allocation history, tenant/lease statements, occupancy/vacancy, lease expiry, maintenance status and property/unit operational summaries. Defer custom report builder.
- **D227:** Add deterministic default sorting and supported column sorting with stable pagination tie-breakers.
- **D228:** Support PDF for readable statements/summaries and CSV for authorized tabular exports; defer XLSX and custom layouts.
- **D229:** Apply organization timezone to all report date boundaries and show timezone/generated/as-of context where relevant.
- **D230:** Ensure PDF/CSV exports exactly match selected filters and current authorization; recheck access and audit every export.
- **D231:** Keep live results and immutable snapshots distinct; refresh creates a new result/snapshot and preserves prior snapshots.
- **D232:** Implement distinct loading, no-activity, incomplete, unavailable and retryable error states.
- **D233:** Protect CSV exports against spreadsheet formula injection without changing stored source data.
- **D234:** Complete keyboard/screen-reader/contrast/responsive support for report controls and tables; provide accessible chart summaries.
- **D235:** Minimize report fields and apply field/row-level authorization across result, snapshot, PDF and CSV output.
- Test date boundaries and DST/timezone cases, saved filter preferences, pagination consistency, transient retries, all report catalogue permissions, sort stability, export parity, snapshot immutability, CSV formula payloads, accessibility and data minimization.


## Data import controls and acceptance criteria — D236–D249

Complete E14-S01 with the following MVP requirements:

- **D236:** Accept UTF-8 CSV and modern XLSX only for supported entities; provide versioned templates. Reject macro-enabled/unsupported formats and never execute formulas/macros.
- **D237:** Implement controlled matching. Create new records; match only reliable identifiers within the same organization. Flag ambiguous matches. Require explicit per-record update selection and before/after preview; never delete through import.
- **D238:** Validate all rows before commit. Import valid rows after explicit confirmation and skip invalid/ambiguous rows with row-level errors. Support corrected-row retry without reimporting successful rows.
- **D239:** Enforce parent/dependency ordering: properties/buildings/units before tenants/vendors/leases, then rent schedules/deposits/historical transactions. Block dependent rows if references are missing or invalid.
- **D240:** Deliver versioned templates, required/optional field guidance, mapping, normalization preview and schema-version revalidation. Mapping preferences are convenience only and cannot add custom fields.
- **D241:** Validate file extension, MIME/content signature and parser output. Reject corrupt, encrypted, password-protected, macro-enabled and unsupported files. Use safe temporary storage, access controls and cleanup; add malware scanning where available.
- **D242:** Enforce configurable limits; initial defaults are 10 MB and 10,000 data rows. Show limits before upload and actionable errors. Larger migrations require a separately authorized operational process.
- **D243:** Process small batches synchronously and larger batches through background jobs. Show queued/processing/completed/partial/failed status and progress; support safe retries and page navigation without cancelling committed work.
- **D244:** Do not provide destructive whole-batch rollback after commit. Use normal authorized correction workflows and preserve financial/audit history. Allow cancellation before commit.
- **D245:** Require unambiguous date formats and apply organization timezone; parse money with exact decimal precision and configured currency. Reject ambiguous dates/unsupported precision; do not silently convert currencies or fabricate receipts/settlement.
- **D246:** Validate organization scope, unique identifiers, relationships, statuses, permissions and all existing business rules on the server. Import cannot bypass lease-overlap, approval, privacy or append-only financial controls.
- **D247:** Persist import batch metadata, actor/org, file name, type, template version, timestamps, counts and outcome. Provide restricted row-level error reports; retain uploaded source only as long as operational/legal requirements need.
- **D248:** Preview create/update/skip/error counts, duplicate candidates, dependencies, normalized values and changed fields. Require explicit commit confirmation; preview must not mutate business data.
- **D249:** Use stable batch and row idempotency identifiers so job retries and corrected-row retries do not duplicate committed records. New intentional imports receive new batch IDs and repeat duplicate checks.

**Verification:** Test CSV/XLSX parsing, malformed/oversized/encrypted/macro files, formula payloads, mapping/schema changes, duplicate and ambiguous matching, explicit updates, dependency order, partial failures, corrected-row retry, idempotent background retries, org isolation, permission changes, timezone/date ambiguity, decimal precision, lease overlap and financial-history protections.


Bulk Operations and Export decisions D250–D264 are recorded in `UI_DESIGN_REVIEW_AND_DECISIONS.md` and applied to this E14-S02 acceptance scope. This module is documentation-complete; no implementation is authorized by these planning decisions.


Support Ticket Management decisions D265–D281 are recorded in `UI_DESIGN_REVIEW_AND_DECISIONS.md` and applied to this E14-S03 acceptance scope. This module is documentation-complete; implementation is not authorized by these planning decisions.


Help Centre decisions D282–D297 are recorded in `UI_DESIGN_REVIEW_AND_DECISIONS.md` and applied to this E14-S04 acceptance scope. E14 is complete for MVP planning; implementation is not authorized by these planning decisions.


### E15-S01 — Privacy and data protection
As a user, I want my personal and rental information handled transparently and securely, so that I can understand and exercise appropriate privacy choices.

Acceptance criteria:
- Maintain a data inventory/classification with purpose, minimum necessary fields, authorized roles and retention basis for personal, tenancy, financial, document, support, authentication and analytics data.
- Provide a supported-language Privacy Notice at registration and account settings; version and record acknowledgement where appropriate. Explain purpose, sharing, retention and request channels.
- Document lawful basis per processing purpose before production. Obtain specific affirmative consent only where consent is the applicable basis; keep optional marketing/non-essential analytics separate from essential service terms.
- Provide optional privacy/communication controls without disabling mandatory account, security, tenancy or legally required notices.
- Enforce least privilege and organization/property/record/field/tenant-responsibility authorization across APIs, search, notifications, exports, attachments, reports and offline responses. Deny by default and recheck on access.
- Provide authenticated privacy-request intake for access/correction/deletion/concerns. Verify identity, route to authorized reviewer, support clarification/partial fulfillment/rejection with reasons and audit; no automatic deletion.
- Separate account deactivation from erasure. Fulfill approved requests by deleting/anonymizing eligible data while preserving legal, contractual, financial, security, dispute and audit records; record retained categories/reasons.
- Support category-specific configurable retention and legal holds; do not invent universal periods or silently delete records. Preserve existing explicit retention decisions.
- Include primary storage, object storage, indexes, caches, exports, derived data and backup restore/re-expiry in approved deletion workflows.
- Provide scoped, verified, time-limited data access/portability exports where required/approved; exclude third-party data, internal notes and security secrets.
- Document processors/data flows and minimum necessary sharing; no sale of personal data or unrelated advertising use.
- Require production TLS, encryption at rest where supported, secure secrets, modern password hashing and no plaintext credentials/OTP/tokens/payment secrets.
- Redact logs; restrict/audit privileged access; define incident/breach response before production.
- Maintain privacy accountability, data/processor/retention registers and impact review for new sensitive processing. Obtain jurisdiction-specific legal review before launch.

Dependencies: E01, E02, E04, E05, E07, E11, E13, E14.

**Verification:** Test cross-org and field-level access denial, tenant split/shared privacy, request identity verification, partial/retained-record fulfillment, legal holds, export scoping/expiry, log redaction, deletion propagation, backup restore reapplication, processor inventory and notification privacy. D298–D316 are the governing decisions in the decision register.


### E15-S02 — Backup and Recovery (MVP planning)
**Status: Complete — decisions D317–D333 approved.**

**Scope and acceptance criteria**
- Define provider-independent recovery coverage for MySQL data, required metadata and private uploaded objects; preserve database/file consistency using recovery-point manifests or equivalent provider snapshots.
- Require a validated daily full database recovery point; use incremental/log-based PITR only when the selected production provider supports and the team tests it. Development/free tiers are not assumed to provide PITR.
- Keep uploaded files in durable private object storage; use versioning/recoverable object history where supported. Render ephemeral disk is never the only copy.
- Apply provisional retention of daily 7 days, weekly 4 weeks and monthly 6 months, pending legal/provider/cost review and explicit production approval.
- Encrypt backups at rest and in transit; separate key recovery from artifacts; restrict and audit backup/restore privileges.
- Catalogue backup artifacts and verify checksums/readability; monitor freshness, failures, capacity and expiry cleanup.
- Use provisional MVP planning targets of RPO 24 hours and RTO 8 hours; validate actual achievable objectives before production and do not market them as an SLA.
- Restore into isolation first; validate schema, tenant isolation, financial integrity and associated files; reapply D309 deletion/anonymization events before production access; require explicit cutover approval.
- Test representative restores monthly and broader recovery exercises quarterly; record achieved recovery times, gaps and remediation.
- Keep recovery operator-led in MVP; no automatic cross-region failover. Protect secrets and use synthetic/anonymized development data.
- Model backup/restore jobs, artifact metadata, verification, retention and recovery audit records in the logical design; no implementation is authorized here.

**Deferred / production-readiness gates:** Select provider and verify PITR/versioning/immutability capabilities; approve actual retention and legal holds; complete cost review; assign operational owners; measure and approve production RPO/RTO; document incident communications and key-recovery procedures.


### E15-S03 — Offline Mobile Support (MVP planning)
**Status: Complete — decisions D334–D350 approved.**

**Scope and acceptance criteria**
- Provide a limited offline mode for previously synchronized, authorized operational data on Expo Android/iOS.
- Cache only assigned property/unit basics, relevant maintenance/task summaries and inspection/checklist content. Exclude financial details, identity documents, private documents and unrelated organization records by default.
- Support local drafts/queued updates only for low-risk maintenance, inspection and operational task workflows. Clearly label local-only work; server confirmation is required before it is treated as committed.
- Keep authentication/MFA, org/role administration, leases, rent schedules, all financial mutations/approvals, privacy requests and sensitive exports online-only.
- Require prior online sign-in and initial authorized sync; protect cached data with encrypted app-private storage and OS-backed key protection. Exclude local cache from device backups where supported.
- Enforce a 7-day maximum offline cache freshness window; preserve encrypted pending user work when the read cache expires and never silently discard it.
- Partition cache/queue by user and organization; sync revalidates authorization and business rules on the server.
- Use stable idempotency identifiers, dependency-aware retries, safe conflict detection and explicit user review for conflicts; never overwrite newer server state silently.
- Support bounded photo/file attachments only for approved maintenance/inspection workflows; no offline video/bulk media.
- Show offline/stale state, last sync, pending count, per-item sync state and clear retry/conflict feedback.
- Warn before logout/account removal when unsynced work exists; isolate accounts and clear sensitive cache/keys on confirmed logout.
- Test intermittent connectivity, app restarts, expired sessions/cache, revoked access, duplicate retries, concurrent edits and failed uploads.

**Deferred:** Full offline app, financial/lease changes, unrestricted local tenant/document access, offline administration, offline video/bulk uploads and advanced multi-device conflict-free editing.


## E15-S04 — Application Security and Access Protection (D351–D368)

**Priority:** MVP / production security gate. **Status:** Product decisions confirmed; implementation not started.

**Scope and acceptance criteria**
- Passwords use Argon2id salted adaptive hashes; no plaintext credential storage or logging.
- Authentication, OTP, verification and recovery endpoints have progressive throttling, bounded attempts and account-enumeration-resistant responses.
- Access tokens are short-lived; refresh tokens rotate, are securely verifiable server-side, and support reuse detection and session-family revocation. Logout and security events revoke the appropriate sessions.
- Existing MFA master/email/mobile controls are preserved. Organization policy can require MFA for privileged roles; platform admin accounts require MFA. OTPs are purpose-bound, single-use and five-minute expiry with issue/resend/attempt limits.
- Password reset tokens are single-use and 30-minute expiry; successful reset revokes all active sessions and notifies verified channels.
- Central server-side authorization denies by default and checks organization, role/capability, record/property assignment, relationship and field scope on every operation.
- Organization isolation and IDOR protections cover APIs, search, exports, notifications, background jobs, file delivery and offline sync; client-supplied scope is never trusted.
- Request validation, parameterized data access, safe error handling, HTTPS, strict CORS, security headers and CSRF protection where cookie authentication is used are implemented.
- Request sizes, upload sizes, pagination/query complexity and sensitive endpoint rates are bounded.
- Uploaded files are private, content/type/size validated, stored under generated names, scanned/quarantined where available, and downloaded only after fresh authorization; temporary URLs are short-lived and object-scoped.
- Secrets are injected from secure deployment configuration, least-privileged and rotatable; no secrets in repository, client bundle or logs.
- Security events are auditable with sensitive values redacted and access restricted.
- CI includes dependency and secret scanning; critical/high vulnerabilities are remediated or formally risk-accepted before production.
- Automated regression coverage includes auth/MFA/session, authorization, tenant isolation, IDOR, upload and privacy boundaries. Pre-production security review and appropriate DAST/penetration assessment are completed and findings dispositioned.
- High-risk account/privileged changes support recent-authentication or MFA step-up; mobile tokens use OS-backed secure storage only.

**Dependencies:** E15-S01 privacy controls, E15-S02 backup/recovery, E15-S03 offline mobile, existing authentication/MFA and organization/role model. Provider selection is not required for the application-level design; actual TLS, secret manager, storage, scanning and CI capabilities must be verified for the selected production stack.

**Out of scope:** Security certification claims, guaranteed attack prevention, certificate pinning as an MVP requirement, custom SIEM/SOC, automated fraud scoring and provider-specific infrastructure implementation.

## E15-S05 — Application Monitoring and Operational Observability (D369–D386)

**Priority:** MVP operational readiness / production gate. **Status:** Product decisions confirmed; implementation not started.

**Scope and acceptance criteria**
- Emit structured timestamped logs with service, environment, severity, event and correlation IDs; redact secrets, credentials, private content and unnecessary personal data.
- Collect request volume/latency/error rates, resource saturation, database health, storage capacity, queue/job health, notification outcomes and backup freshness.
- Correlate API requests, database operations and background jobs through request/trace/job identifiers; use bounded sampling and no sensitive payload capture.
- Provide separate liveness/readiness checks with safe, minimal responses and restricted detailed diagnostics.
- Monitor external application/API availability and critical non-mutating health paths using synthetic probes; require repeated failures before alerting.
- Provide restricted operator dashboards and sanitized exception tracking with release/environment/correlation context.
- Observe job lifecycle, retries, age and failures; bounded retries and exhausted/stuck job alerts apply to imports, exports, notifications, cleanup and backup workflows.
- Configure actionable severity-based alerts for sustained availability, latency/error, resource, database, queue, dependency, notification and backup issues; deduplicate and route to designated operators/runbooks.
- Adopt provisional retention of 30 days for detailed operational logs/traces and 13 months for aggregated non-identifying metrics, subject to production privacy/legal review. Other business/audit retention remains separate.
- Restrict observability tools and detailed telemetry to authorized platform operations/engineering staff. Keep metrics low-cardinality and control ingestion/sampling cost.
- Link alerts and evidence to the D314 incident process. Establish on-call ownership, runbooks, measured baselines and final thresholds before production.
- Keep product analytics/session replay/public status page out of MVP absent separate approval and privacy review.

**Dependencies:** E15-S01 privacy/data protection, E15-S02 backup/recovery, E15-S04 security/access protection, background job abstractions and provider-independent service architecture. Selected hosting/database/storage/notification providers must be checked for health/metrics/log export support.

**Out of scope:** Uptime SLA, public status page, custom SIEM/SOC, session replay, behavioral advertising analytics and provider-specific monitoring implementation.

## E15-S06 — Deployment, Release and Environment Management

**MVP outcome:** Repeatable releases across isolated environments, with staging verification, explicit production approval, safe schema evolution and recoverable application deployment.

**Acceptance criteria**
- Isolate local/development/staging/production databases, storage, queues, integrations, credentials and access; use synthetic/anonymized development data (D332).
- Validate typed configuration at startup; missing/invalid required production settings prevent startup; no insecure fallback or accidental dev endpoint/credential use.
- Inject secrets through protected environment-specific secret facilities with least privilege and rotation; never expose secrets in source, artifacts, client bundles or logs.
- Build immutable versioned web/backend artifacts once; record commit/checksum; promote the same artifact from staging to production.
- Protect base branch; require reviewed PRs and CI checks; deploy only approved commits/tags. Production promotion requires explicit human approval and least-privilege deployment identity.
- CI gates cover relevant lint/type/unit/integration/build/API-contract/security/dependency/secret checks. Exceptions require approval, owner and expiry.
- Stage with isolated test data/integrations; verify health and critical smoke workflows. Staging cannot message real tenants or mutate production.
- Gate traffic on readiness; drain in-flight requests/jobs where supported; deploy API, web and workers compatibly; verify after deployment.
- Use ordered versioned expand–migrate–contract migrations, bounded/retry-safe backfills and delayed destructive cleanup. Verify recovery point before material production migrations.
- Do not assume destructive/data migration rollback is safe. Retain prior known-good application artifact and roll back only if compatible; otherwise forward-fix or use controlled recovery.
- Feature flags only stage/disable eligible functionality; they never grant permissions or bypass approval. Track owner, purpose, default and removal.
- Preserve /api/v1 compatibility for supported older mobile clients; breaking changes need version/deprecation planning.
- Release Android/iOS separately through approved signed store channels, internal testing and staged rollout. Expo development builds remain; EAS is not mandated. OTA updates must be native-runtime/backend compatible and store-compliant.
- Record artifact/commit, environment, migrations, approver/operator, timestamps, smoke result and rollback/incident reference; publish concise release notes.

**Dependencies:** E15-S02 backup/recovery, E15-S04 security, E15-S05 observability, D332 synthetic data, API contract, Expo architecture and provider-independent storage/job abstractions.

**Open before production:** hosting and CI/deployment provider, infrastructure-as-code tool, deployment topology, signing-key custody, approval roster, migration windows and on-call ownership.

**Out of scope:** selecting production cloud/provider or budget, unattended production promotion, mandatory EAS, active-active/multi-region and guaranteed zero-downtime SLA.

## E15-S07 — Production Readiness and Launch Governance

**MVP outcome:** A controlled, evidence-based production go/no-go process with accountable owners, tested recovery, verified security/privacy, accepted critical workflows and a monitored initial rollout.

**Acceptance criteria / launch gates**
- Maintain a versioned readiness register with Not Started/In Progress/Blocked/Verified/Accepted Exception states. Verification records evidence, verifier, date, release and environment. Exceptions require approver, rationale, mitigation, expiry and follow-up; critical security/data/recovery gates cannot be waived routinely.
- Assign accountable owners and backups for product/business, operations, security/privacy, database/backup recovery, support, incident coordination and mobile releases; document escalation and actual coverage.
- Inventory production services, stores, queues, domains/certificates, messaging providers, app stores and processors with owners, criticality, access and recovery dependencies.
- Verify DNS/TLS, secure redirects, CORS, email authentication/delivery, SMS and push credentials using controlled test accounts.
- Review production configuration, secret injection/rotation, least privilege, MFA, repository/environment protection and removal of test/default credentials/debug endpoints.
- Complete security risk review and checks; resolve critical/high findings or document time-bounded approved exceptions. Verify tenant isolation/IDOR, auth/session/MFA, file access, secrets/log redaction and dependencies. Scans are not certification.
- Review privacy notice/terms, applicable consent, data inventory, purposes/retention, processors, privacy request/deletion handling and jurisdiction-specific legal obligations.
- Rehearse representative sanitized-data migrations; verify schema, reconciliation, isolation, constraints and recovery approach. Stop on unexplained discrepancy; require approved recovery point/operator.
- Verify encrypted backup freshness/integrity/access/retention and successful restore/deletion-replay evidence under D327/D328.
- Run representative load/concurrency/soak tests for critical flows/jobs; document capacity, limits, thresholds and headroom.
- Execute role-based end-to-end acceptance across authentication, org isolation, property/unit, invitations, leases, rent/payment records, maintenance, notifications, reports/import/export, privacy and support, including financial reconciliation and shared/split visibility.
- Validate accessibility, responsive behavior, English/Telugu localization and fallback on supported web/mobile devices.
- Publish Help Centre/support path, train handlers, establish ticket routing/escalation and approve customer outage/maintenance communications. Do not promise unstaffed SLAs.
- Exercise incident/security response roles and runbooks with a tabletop; verify containment, evidence, communications and recovery process.
- Verify production monitoring, alert delivery/routing, dashboard access, runbooks and ownership for critical signals.
- Freeze exact release/artifact, mobile builds, migrations, flags and notes; final staging regression/smoke tests; named authority records Go/No-Go. Material changes require renewed review.
- Run a limited invited pilot/cohort with documented scope, duration, success criteria, stop conditions and owner before broader rollout.
- Predefine stop/rollback triggers for data exposure, isolation failure, ledger corruption, auth compromise, sustained critical outage, migration discrepancy or failed recovery. Preserve valid writes and evidence.
- Record cross-functional launch sign-off, residual risks/exceptions, evidence, release identity, environment, approvers and timestamp.
- Operate a heightened stabilization period; review incidents, errors, queues, backups and customer impact daily; assign findings and complete a retrospective.

**Dependencies:** E15-S01 privacy, E15-S02 backup/recovery, E15-S04 security, E15-S05 observability, E15-S06 deployment/release, E14 support/help centre, approved MVP workflows and actual provider setup.

**Not satisfied by documentation alone:** named owners, provider configuration, legal review, successful tests, measured capacity, restore evidence, app-store approvals, support staffing and production Go decision must be completed and evidenced before launch.

**Out of scope:** claiming production readiness now, an uptime/support SLA, unrestricted public launch before pilot review, or selecting provider/budget as part of this module.


## E15-S08 — MVP Final Review and Documentation Gap Closure

**MVP outcome:** Maintain one coherent, traceable planning baseline across approved product decisions, MVP scope, implementation epics, authorization, conceptual data design and UX artifacts.

**Acceptance criteria**
- Use the decision register as the authoritative source for confirmed product decisions and explicit deferrals; align scope, backlog, permission, data and UX documents to it.
- Classify each unresolved item as Confirmed MVP, Deferred/Post-MVP, Open Blocking Decision or Production-readiness Dependency. Do not treat missing documentation as approval.
- Replace stale pending-approval notes when a later decision has resolved the issue, preserving the historical trail and linking the superseding decision IDs.
- Link each implementation story to applicable decision IDs, permissions, data implications and testable acceptance criteria before coding.
- Block only the affected workflow when a major decision or traceability requirement is unresolved; do not invent financial, privacy, security or authorization behavior.
- Keep conceptual database/UX documentation distinct from implemented schema, code or tests.
- Keep production evidence and Go/No-Go sign-off separate from product decisions and planning documents.
- Require separate explicit implementation approval before application code, migrations, infrastructure changes or deployment. PR merge remains a user decision.
- Record future scope changes with affected decision IDs, epics, roles, data, UX, tests and migration/recovery implications.

**Review findings**
- Lease and rent policy questions previously marked pending are resolved by D138–D197.
- The backlog's E00–E15 epic structure remains the implementation planning structure; E15-S01–E15-S08 provide cross-cutting privacy, recovery, offline, security, observability, release, launch and review governance.
- D70 and D85 remain post-MVP deferrals. Provider selection, legal review, named operational ownership, production configuration, measured test evidence and release sign-off remain production-readiness dependencies.
- No application code, schema migration, test suite, infrastructure or production evidence is created by this documentation module.

**Dependencies:** D01–D424; E00–E15 backlog; all seven planning/design documents.

**Out of scope:** application implementation, automatic backlog execution, production provider selection, legal certification, CI claims, production deployment and PR merge.
