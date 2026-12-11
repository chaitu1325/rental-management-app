# Rental Management App — Product Scope

## 1. Product overview
A multi-tenant SaaS rental management platform for individual landlords and property management companies. It supports residential and commercial rentals, with responsive web and Android/iOS mobile applications. Individual landlords use the same organization model as companies; they do not require a separate architecture.

## 2. Organizations, users and access
- A user can own multiple organizations and belong to multiple organizations.
- A user can hold different roles in each organization and switch organizations without logging out.
- Organization-owned records are isolated by organization. User identity is separate from organization membership.
- Organization registration supports self-service and platform-admin-assisted onboarding.
- Tenant onboarding is invitation-only for MVP: a manager creates a tenant record, invites by email/mobile, and the tenant accepts and creates or links an account. Public tenant self-registration is deferred.
- Organization roles: Platform Super Admin, Organization Owner, Organization Admin, Property Manager, Staff and Tenant.
- Roles are organization-specific. Property managers and staff may be restricted to assigned properties. Permissions are granular; custom roles can be added later.
- Invitations support role assignment, property restrictions, expiry, resend, revoke and acceptance tracking. Memberships can be deactivated without deleting user accounts.
- Tenants can access only their own profile, tenancy, relevant shared lease/payment information, requests and communications; never organization-wide data.

## 3. Property and ownership model
Hierarchy: **Organization → Property → Building (optional) → Unit**. A unit may be directly under a property. Support standalone homes and commercial spaces, apartment complexes, buildings, shops, offices and individual rooms.

Represent separately:
1. Legal/actual property ownership.
2. The organization’s management responsibility.
3. Tenancy/lease occupancy.

Support owned properties, properties managed for an external owner, and partial management with selected services. Record multiple owners where applicable, management agreements, validity periods and service responsibilities. Protect sensitive owner details through permissions.

## 4. Tenancies, leases and rent
- Single and joint tenancies; multiple leaseholders can share one lease and unit. Identify a primary contact. Keep guarantors and other occupants distinct from legal tenants.
- Joint rent supports shared responsibility (one lease balance) and split responsibility (individual tenant balances). Both support partial payments.
- Fixed-term, month-to-month and open-ended leases; renewals/extensions preserve history; early termination records date and reason; expiry reminders.
- Configurable rent schedules: monthly, weekly, quarterly, half-yearly, annual or custom interval; due dates, grace periods, late-fee rules and scheduled increases.
- Generate rent due records automatically; record full/partial payments and outstanding balances. No payment gateway or automatic charging in MVP.
- Deposits are separate from rent: amount due, partial/multiple collections, refunds, deductions with reasons, outstanding balance and complete transaction history.
- Reusable residential/commercial lease templates, configurable clauses, organization templates, version history, uploaded documents, populated draft generation, preview and download.
- Tenant verification is manual for MVP: collect identity/address documents, track Pending/In Review/Verified/Rejected, reviewer, date, notes/rejection reason and audit history. Automated identity/background checks are deferred.
- Move-in workflow: tenant invitation/account, profile and documents, verification, lease association, inspection, inventory and utility readings, portal access. Track configurable steps, reminders and joint-tenant completion independently.
- Move-out/closure: date/reason, final inspection, compare condition, damages/maintenance, final rent and utility balances, deposit deductions/refund, evidence/receipts, close lease and update unit status. Preserve history; never erase financial or tenancy history.

### Agreement approval boundary
Draft agreement creation, preview and download are in MVP. Digital agreement approval/signing is post-MVP. Later, all required parties must review and approve a specific agreement version; record account identity, timestamp, version and history, send pending reminders, and activate only after every required party approves. Rejections prevent activation. Advanced e-signature and identity verification are also post-MVP.

## 5. Property operations
- Unit availability statuses: Available, Occupied, Reserved, Under Maintenance and Unavailable. Track vacancy dates, expected rent, reservations, occupancy history and vacancy duration. Prevent overlapping active leases except joint tenants on the same lease.
- Maintenance requests include category, description, priority, attachments and photos. Managers can review, approve, reject or request information; assign staff/vendors; track Open → Assigned → In Progress → Resolved → Closed; exchange comments/updates; record cost and work notes; support emergencies and reopening.
- Basic vendor records: contact/company, service categories, assignments, quotations/invoices, estimated/actual costs, notes/history, active status and optional ratings. No vendor portal in MVP.
- Amenities and unit details: parking, lift, security, gym, pool/common areas; bedrooms, bathrooms, balconies, floor area, floor and furnished status. Track furniture/appliances and condition.
- Inspections: move-in, move-out and periodic; room-by-room condition, photos, notes, damage, comparisons, downloadable PDF reports and history. Link findings to maintenance and deposit deductions.
- Basic property/unit expenses: taxes, insurance, utilities, common-area maintenance, repairs and appliances; recurring/one-time, categories, vendor/invoice references, attachments, estimated/actual cost, approvals and reports. Not full accounting/bookkeeping/tax filing.
- Basic utilities: electricity, water, gas and internet; meter details/readings, consumption, bills and payment records, shared expenses, tenant/landlord responsibility and history. Manual entry and documents only; no provider integrations.
- Tasks for inspections, preventive maintenance, rent follow-ups, renewals, meter readings and document/insurance expiry. Assign staff, due date, priority, status, recurrence, overdue notifications and history.
- Shared calendar: lease dates, rent due, inspections, maintenance/vendor visits, tasks, meter readings and deposit deadlines; day/week/month views, filters, reminders, organization timezone and .ics export.
- Communication centre: announcements, direct tenant/manager messages, maintenance conversations, read/unread, attachments and history. Respect joint-lease sharing, private conversations and role/property access.
- Global search across properties, buildings, units, tenants, leases and vendors; filters, sorting, pagination and bulk operations such as invitations, schedule generation, notifications, uploads and Excel export.
- Excel/CSV imports for properties/buildings/units, tenants, active leases, rent schedules/history, deposits and vendors. Provide templates, field mapping, validation, preview, duplicate detection, error reports and import history.

## 6. Enquiries, listings and public discovery
- Record prospective rental enquiries, contact/source, visits, feedback, contact attempts and follow-ups. Track New, Contacted, Visit Scheduled, Interested, Application Received, Converted or Rejected. Convert to tenant while reusing contacts and avoiding duplicates.
- Enquiries belong to the responsible organization; restrict visibility, assignment and conversion by role and management agreement. Apply configurable retention and privacy controls.
- Create public/private listings with photos, rent, deposit, amenities, availability, descriptions and terms. Publish/unpublish, expiry and status controls; share links through messaging/email. Enquiries flow to the organization dashboard.
- Public discovery website: search by city/locality/property type and filters such as rent, bedrooms, amenities and availability; photos/details, enquiries and visit requests; English/Telugu, responsive and SEO-friendly.
- Property visits use request-and-confirm scheduling: visitors submit preferred dates/time windows; the responsible organization confirms a specific time, proposes an alternative or declines. Guests may request without an account; the visit is scheduled only when the organization confirms. Use existing notifications and organization timezone. Instant booking and a public real-time availability calendar are deferred.
- For confirmed visits, visitors request cancellation or propose new dates/times; the responsible organization confirms or declines. The original confirmed visit remains in effect until a cancellation or specific rescheduled time is confirmed. Retain request/response history and notify the visitor through existing preferences. Direct visitor cancellation/rescheduling is not supported.
- Each organization configures which roles or designated members may confirm, reschedule/cancel or decline visit requests, and whether an additional approval step is required. Enquiry access alone does not grant authority to finalize visits; enforce visit permissions server-side and audit decisions and approvals.
- Each public enquiry/visit request receives a unique reference code and secure access link. Visitors can check visitor-safe status and submit permitted follow-up/change requests without an account, after verifying control of the submitted email/mobile. The reference code alone does not authenticate; protect links with high-entropy tokens, expiry/revocation, rate limits and audit controls. Do not expose internal notes or other prospects' data.
- Visitors may withdraw their enquiry through the secure request link after verifying their submitted contact. Mark it Withdrawn, notify the responsible organization, stop routine follow-ups/reminders and retain the enquiry/withdrawal history under applicable retention rules; withdrawal does not automatically delete records. If a visit is already confirmed, enquiry withdrawal does not cancel the appointment; a separate cancellation request is required.
- Only published public listings appear publicly. Private listings require authorized sharing. Do not expose tenant or owner personal data.
- Public visitors may browse and submit enquiries/visit requests as guests. Saving favorites requires a signed-in user account; saved listings are private to that user and synchronized across authenticated sessions/devices. A prospective-renter account does not grant tenant portal access; tenancy access remains invitation/link based. Unpublished/expired saved listings show an unavailable state without revealing private data. Saving does not reserve a unit or guarantee availability. Notify users when a saved listing becomes unavailable/expires or becomes publicly available again, through their enabled notification channels/preferences; deduplicate alerts and exclude price-change/general-edit notifications.
- Users may share individual currently public listing links from listing details or Saved Listings/Favorites through WhatsApp, email or the device's native share menu. Sharing the full Favorites collection is not supported. Shared links expose only approved public listing fields; unpublished/expired listings cannot be shared as public listings.
- Listing publication may be direct or approval-based. Record approver, comments, rejection and history. Platform Super Admin can review reports and unpublish fraudulent/misleading/inappropriate listings with reason and audit trail; organizations may correct and resubmit.
- External listing portal integrations (MagicBricks, 99acres, Housing.com) are deferred.

### Maps boundary
MVP stores structured address fields (address, locality, city, state, postal code), supports text/locality search, visit scheduling and configurable public address visibility. Interactive maps, map search, radius/distance filters, approximate map locations and map-based visit planning are post-MVP. Keep the data model map-ready without selecting or implementing a map provider now.

## 7. Notifications, localization and organization settings
- Channels: email, in-app, mobile push (Android/iOS) and SMS. Provider adapters, user/organization preferences, templates, delivery/failure tracking and retry.
- Events include invitations, lease expiry/renewal, rent due/overdue/payment record, deposits, maintenance, announcements and document/lease updates. Critical account/security notifications cannot be disabled.
- India-first defaults: INR and Asia/Kolkata. Organizations configure currency/timezone; dates, numbers and currency are locale-aware. Rent schedules/reminders use organization timezone. Use decimal monetary types, never floating point.
- MVP languages: English and Telugu, with user preference across web/mobile/notifications and translated notification/email templates. Additional languages later.
- Organization settings: contact/profile, logo/branding, currency/timezone/language, rent/payment record settings, lease/document templates, notifications, approval rules, property categories/custom fields, maintenance categories/priorities, expense categories, utility types and numbering formats. Record settings history.
- Custom fields for properties, buildings, units, tenants, leases, vendors and maintenance: text/number/date/dropdown/checkbox/file; required/optional, label/help, options, role visibility, active state and ordering.

## 8. Dashboards, reporting, support and help
- Role dashboards: Owner/Admin portfolio, occupancy, vacancy, outstanding rent, lease expiries and maintenance; Property Manager assigned portfolio/tasks/follow-ups/inspections; Staff assigned tasks; Tenant lease/rent/payment/maintenance/notifications; Platform Super Admin organizations, registrations, usage, tickets and system health.
- Reports: occupancy/vacancy, rent collection/outstanding, lease expiry/renewal, deposits, maintenance, expenses and tenant/property summaries. Authorized Excel/PDF exports and date/property/status filters.
- Organization activity feed for property/tenant/lease changes, rent/deposit, maintenance/inspection, invitations/membership and approvals. Include actor/time/record and filters; separate from security audit logs.
- Basic automation: rent due generation and reminders, lease expiry/renewal, maintenance/inspection, recurring tasks, document expiry and meter-reading reminders. Configurable timing/recipients, idempotent execution, timezone awareness, retry and job history. No automatic charging.
- Support tickets in MVP: categories Account, Technical, Property Management, Billing, Other; priority/status, attachments, assignment by Platform Super Admin, internal notes, customer comments/history and email/in-app notifications. Users see own tickets; organization admins see relevant org tickets; support staff see assigned/authorized tickets. Internal notes are never exposed to customers.
- Basic Help Centre in English/Telugu: getting started for landlords/managers, tenant portal guides, step-by-step tasks, searchable FAQs/articles, contextual links and ticket creation. Video tutorials and AI support assistant deferred.

## 9. Privacy, security and platform operations
- Account/device security: sessions/devices, individual/all logout, revoke on password change or suspected compromise, MFA, login history/alerts, temporary failed-login protection and secure recovery.
- MFA configuration: `MFA_ENABLED` master flag; `MFA_EMAIL_ENABLED` and `MFA_MOBILE_ENABLED` channel flags. Master OFF disables MFA. Master ON enables only channels whose flags are ON; both channel flags OFF means no MFA.
- Audit events: login/security, property/unit/tenant, lease, rent/deposit, maintenance, documents, memberships and role changes. Record actor, organization, record, action, timestamp, relevant before/after values and source/IP where appropriate. Normal users cannot edit/delete audit logs.
- Approval workflows configurable by operation, role/user approver, status, comments/reasons, requester and audit; owner/admin bypass only where allowed and audited.
- Platform Super Admin manages organizations, activation/suspension, registration/usage, support intervention, platform audit, system health/jobs, global config and support requests. No default access to private tenant documents or sensitive organization data; exceptional access requires explicit authorization and audit.
- Privacy: user/tenant data export, account deactivation/deletion requests, configurable retention, consent/policy acceptance records, organization export, lawful deletion/anonymization and masking. Retain legally necessary lease/payment records while handling PII appropriately.

- Public enquiry visitors can submit a separate personal-data deletion request through their verified secure request link. The responsible organization reviews scope and applicable retention obligations; eligible data is deleted or anonymized, while required records and minimal audit evidence are retained. Submission is not automatic deletion and is distinct from enquiry withdrawal.
- A deletion request applies only to the specific enquiry from which it is submitted. Other enquiries sharing the same email/mobile are not included and require separate verified requests; process each independently.
- Backup/recovery: configurable schedule/frequency/retention, file backups, provider-supported point-in-time recovery, organization export, tested restore, logs and failure alerts. Provider/cost decisions are deferred until production readiness.
- Accessibility target WCAG 2.2 AA; responsive, keyboard/screen-reader support, contrast, validation, zoom and accessible controls; include accessibility testing in CI.
- Performance: server pagination, indexes, efficient APIs, compression/optimized assets, background imports/exports/notifications/reports, reference-data caching and monitoring; support portfolios with thousands of units.
- Offline mobile: limited Android/iOS access to recent property/unit data; capture inspection notes/photos and maintenance requests; drafts, auto-sync, status/retry, duplicate prevention and conflict handling. Minimize sensitive cache; revalidate permissions on sync; preserve timestamps/actor; never silently discard data.

## 10. Explicitly deferred or future
- Post-MVP: interactive map discovery, digital agreement approvals/signing, advanced e-signature/identity verification, external rental portal integrations, AI support assistant and video tutorials, automated tenant/background checks.
- Future phase: payment gateway/automatic rent collection, full accounting/bookkeeping/tax automation and vendor portal.
- Production pricing, financial decisions and infrastructure costs are intentionally postponed until production readiness.


### Visitor personal-data deletion progress (confirmed D29)

Visitors can track the status of a personal-data deletion request through the existing verified secure request page and receive status-change notifications through enabled existing notification channels/preferences. Show visitor-safe status, outcome/explanation and timestamps only. Do not expose internal notes, reviewer-only details or other enquiries. Notifications are deduplicated and avoid sensitive content in previews.


### Deletion requests after enquiry conversion (confirmed D30)

A deletion request submitted from a converted enquiry is reviewed for the original enquiry data only. Eligible enquiry data may be deleted or anonymized subject to applicable retention requirements. The request does not automatically delete/deactivate the tenant account, tenancy, lease or legally required tenancy records; tenant-related privacy requests follow a separate authenticated process and review.


### Visitor deletion-request clarification (D31)

During review of a visitor's personal-data deletion request, an authorized organization reviewer may request clarification. The request enters Pending Information; the visitor is notified through the existing secure request page and enabled notification channels, verifies contact ownership, and submits a response. Preserve the clarification and response with actors/timestamps in request history, then return the request for organization review. Internal notes remain private and the request remains scoped to the originating enquiry.


### Reminders for unanswered deletion-request clarification (D32)

Organizations may configure a response deadline and reminder schedule for deletion requests in Pending Information. If the visitor does not respond by the deadline, the request remains Pending Information and reminders are sent through enabled existing notification channels. The system must not automatically approve, reject or close the request; an authorized reviewer decides the next step. Record reminder attempts and delivery outcomes.


### Organization configuration for deletion clarification reminders (D33)

The Organization Owner and Organization Admin may configure organization-wide response deadlines and reminder schedules for deletion requests awaiting visitor clarification. Individual reviewers may handle requests and ask clarification questions but cannot override the organization-wide settings. Audit configuration changes with actor and timestamp and apply the policy consistently across the organization.


### Configurable clarification reminder frequency (D34)

Organization Owner and Organization Admin can configure reminder intervals and a maximum reminder count for deletion requests awaiting visitor clarification. Enforce sensible platform-defined limits to prevent excessive or unbounded reminders. Reminders use the visitor's enabled existing channels, are deduplicated, and have recorded attempts and delivery outcomes. Individual reviewers cannot override organization-wide settings.


### Applying updated reminder settings (D35)

Changes to an organization's clarification reminder intervals or maximum reminder count apply to existing Pending Information deletion requests and future requests. Previously sent reminders are not repeated; retain reminder history and recalculate future eligible reminders under the updated settings. Existing request deadlines remain unchanged unless the organization explicitly changes the deadline policy. Audit the settings change and its effective time.


### Final decision authority for visitor deletion requests (D36)

Authorized organization reviewers may investigate deletion requests, request clarification and recommend an outcome. Only the Organization Owner or Organization Admin may approve or reject the request. Record the final decision-maker, outcome, rationale and timestamp, and enforce this restriction server-side across web, mobile and APIs.


### Explanation for rejected or partially fulfilled deletion requests (D37)

An Organization Owner/Admin must provide a mandatory visitor-safe explanation when rejecting a deletion request or approving only partial fulfillment. For partial fulfillment, explain what could not be fulfilled and why. Show the explanation on the visitor's verified request page and notify through enabled existing channels. Internal reviewer notes remain private. Preserve the explanation with the final decision and audit history.


### One-time appeal of visitor deletion decisions (D38)

Visitors may submit one appeal of a rejected or partially fulfilled deletion request through the verified secure request page. Require contact verification and an appeal reason. An Organization Owner or Admin reviews and records the final appeal decision and rationale. Preserve the original decision and full appeal history; notify the visitor through enabled existing channels and show the visitor-safe outcome on the verified page. The appeal does not expand the original enquiry-only scope or override legal/operational retention requirements. No second appeal is allowed for the same request.


### Successful appeal automatically approves the original deletion request (D39)

If the Organization Owner/Admin upholds the visitor's one permitted appeal, automatically approve the original deletion request for its full original enquiry-only scope, including portions previously rejected or left unfulfilled. No replacement request or additional approval is required. The organization proceeds with deletion/anonymization of eligible data subject to legal and operational retention obligations, records any retained data and reason, preserves the original decision and linked appeal/approval/fulfillment history, and notifies the visitor through enabled existing channels.


### Lease calculation defaults (D138–D142)
Lease dates are inclusive calendar dates in the organization's timezone. Partial billing periods use calendar-day proration, rounded once to the supported currency minor unit. Custom rent intervals require an explicit positive interval/unit and first due date; rent increases are manually authorized, versioned and prospective. Split-rent allocations use largest-remainder currency rounding; unapplied credits remain at the same lease/tenant responsibility scope and are not automatically transferred or refunded. Optional late fees are disabled by default and, when configured, apply once per overdue rent due after grace period (fixed amount or percentage; no compounding). Joint deposit refunds/deductions default to proportional recorded tenant contributions; alternative allocations require explicit amounts and reason. These product defaults remain subject to applicable law and contract review before production.


### Manual rent payment recording — confirmed MVP defaults (D143–D157)
MVP supports authorized manual recording of received rent payments only; it does not initiate payments or connect to gateways/bank feeds. Capture amount, currency, received date, descriptive method (Cash, UPI, Bank Transfer, Cheque, Card or Other), optional reference and notes. Generate unique organization-scoped payment/receipt numbers and downloadable payment receipts (not tax invoices). Preserve immutable transaction/receipt history, audit metadata, explicit allocated/partially allocated/unallocated states, duplicate-review warnings and permission-filtered payment history. Apply existing shared/split tenant visibility rules. Allocation priority, cheque clearance, overpayment use, reversals/refunds/chargebacks and external reconciliation require separate product-owner approval before implementation.


### Rent allocation, balances and statements — confirmed MVP decisions (D158–D172)
Manual rent receipts allocate FIFO to oldest rent dues within the same responsibility scope. One payment may cover multiple rent dues within that scope; rent, late fees and deposits remain separate. Overpayments remain unapplied same-scope credits until explicitly applied by an authorized user. Cheques remain pending until cleared; bounced/rejected items reopen balances. Corrections/reversals are append-only, refunds are linked outgoing records and chargebacks reverse affected allocations under configured approval rules. Reconciliation is manual only. Outstanding balances distinguish dues, paid/allocated amounts, unapplied credits and overdue amounts. Provide read-only statements and permission-filtered PDF/CSV exports; dashboard metrics separate outstanding, overdue, credits and pending cheques. Apply D01–D04 visibility and preserve auditable source-event history.
## Rent collection scope confirmation — D173–D177

The MVP rent-finance scope includes controlled opening rent balances for existing tenancies and a separate validated historical transaction import workflow (D173). Historical imports must retain provenance and must not fabricate receipts or imply bank verification. MVP also includes explicit, auditable full/partial waivers and write-offs under organization approval policy (D174), tenant-initiated disputes on specific dues/payments with no automatic financial pause or reversal (D175), on-demand statements only (D176), and bounded backdating with exceptional Owner/Admin authorization plus preserved statement issuance history (D177).

MVP does not include scheduled monthly statement emails/jobs, accounting-style period closing/locking, automatic write-offs, or automatic dispute-based suspension of dues/fees. Historical imports do not add bank integration or automated reconciliation; D163 remains unchanged.

## Rent reminders and collection communication — MVP scope (D178–D181)

MVP includes an organization-configurable backdating window defaulting to 30 calendar days, with exceptional older dates requiring Owner/Admin authorization and audit (D178). It includes tenant rent reminders at 7 days before due, due date, 3 days overdue and 7 days overdue by default, configurable/disableable by the organization (D179). Shared-rent reminders are sent to all lease parties; split-rent reminders are tenant-specific, and aggregate alerts are finance-restricted (D180). Authorized finance users receive overdue notifications and an internal follow-up task is created after 3 days overdue (D181). Automated legal notices, threats, enforcement and legal action are excluded.

## Payment confirmations and overdue follow-up — MVP scope (D182–D185)

MVP includes payment-commit notifications with receipt access under shared/split tenant visibility rules, with pending cheques clearly distinguished from cleared payments (D182). Partial-payment reminders show only the remaining outstanding amount and stop on full settlement (D183). Overdue follow-up tasks route to the designated authorized property finance/manager user or organization finance queue, with audited reassignment (D184). Outstanding reminders continue during a dispute with neutral Under Review wording and no automatic financial effect (D185).

### Rent collection controls — MVP scope (D186–D189)
MVP includes a single Owner/Admin escalation at 7 days overdue (D186); optional tenant-submitted payment evidence that remains unconfirmed until finance review (D187); explicit finance-only authority for financial ledger operations (D188); and authenticated, permission-scoped receipt PDF downloads with external sharing of the downloaded file, but no public receipt links (D189).

### Payment evidence lifecycle — MVP scope (D190–D193)
MVP retains payment proof with the related financial record under applicable retention/legal requirements (D190); supports finance review outcomes Accepted, Rejected and More Information Required with reasons but no automatic ledger effect (D191); allows multiple preserved evidence submissions per due/payment claim (D192); and sends privacy-safe status notifications to the submitting tenant with authenticated detail access (D193).

### Financial audit and exports — MVP scope (D194–D197)
MVP includes a durable append-only audit trail for financial changes (D194), permission-scoped CSV exports of payment/allocation records (D195), auditable export activity with sensitive-data exclusions (D196), and restricted records of failed/rejected financial operations that never create ledger entries or alter balances (D197).

## Financial reporting and rent performance — MVP scope (D198–D201)

MVP includes monthly and custom-period rent collection summaries for due, collected/allocated, outstanding, overdue and unapplied credits (D198); permission-scoped rent performance by property, building and unit (D199); an outstanding-balance aging report using 1–30, 31–60, 61–90 and over-90-day buckets (D200); and authorized PDF/CSV report exports with the existing export audit and access protections (D201). All reporting is derived from persisted financial source events and applies organization, property, role and shared/split tenant visibility rules. Unapplied credits remain separately reported and are not netted against outstanding balances.

## Financial reporting definitions and drill-down — MVP scope (D202–D205)

Collection reporting uses actual received/cleared dates rather than data-entry dates, and pending cheques count only after clearance (D202). Outstanding and aging reports are calculated as of the selected report end date using events effective on or before that date (D203). Newly generated reports incorporate later-recorded corrections by effective date, while previously generated report snapshots and their original parameters/timestamps remain preserved (D204). Summary metrics provide permission-scoped drill-down to their underlying financial records for verification and reconciliation (D205). All behavior respects organization timezone, financial event history and D01–D04 visibility.

## Financial reporting safeguards — MVP scope (D206–D209)

Reports use the organization's configured currency and never combine unlike currencies into one total (D206). Monetary calculations follow the ledger's fixed-point precision and consistent rounding boundaries (D207). Reports distinguish verified zero activity from missing, incomplete or unavailable data (D208). Sensitive financial report and snapshot access is audited separately from exports, with access restricted by role and scope (D209). No automatic foreign-exchange conversion is included in MVP.

## Saved reports and secure report reuse — MVP scope (D210–D213)

MVP includes personal saved report views that retain filter/date/display configuration and rerun using current data and permissions (D210), plus reusable organization report templates managed by authorized Owners/Admins (D211). Reports and snapshots remain authenticated and subject to current access checks; public or unauthenticated sharing is excluded (D212). Scheduled report generation and automated email delivery are deferred post-MVP; on-demand reports and permitted manual exports remain in scope (D213).

## Saved report governance and retention — MVP scope (D214–D217)

Personal saved report views are limited to 20 per user per organization, with explicit delete/replace behavior (D214). Organization Owners/Admins may edit, unpublish or retire templates without changing previously generated snapshots (D215). Saved views with filters no longer permitted must be corrected before execution; the system must not silently broaden results (D216). Generated snapshots follow organization-configured retention and applicable legal requirements, with authorized/audited deletion and no arbitrary short fixed default (D217).

## Report privacy and governance — MVP scope (D218–D221)

Reports enforce field-level and row-level access, including protections against sensitive information being inferred from aggregates or drill-downs (D218). Personal saved views are private to their creator, while organization templates are shared within the organization without granting data permissions (D219). Referenced organization templates are retired rather than hard-deleted, preserving historical context (D220). Report-access and export audit records are append-only and protected from ordinary user modification or deletion (D221).

## Reporting usability and delivery — MVP scope (D222–D235)

MVP includes standard date presets and custom ranges (D222), per-user last-used report filters (D223), server-side summaries and paginated detail data (D224), and recoverable report errors that preserve the user's context (D225). The standard catalogue covers rent collection, outstanding/aging, payment/allocation history, tenant/lease statements, occupancy/vacancy, lease expiry, maintenance status and property/unit operational summaries (D226); a custom report builder is excluded. Reports support deterministic sorting (D227), PDF and authorized CSV exports (D228), organization-timezone date semantics (D229), export parity with current filters and permissions (D230), distinct live results and immutable snapshots (D231), explicit loading/empty/incomplete/unavailable/error states (D232), safe CSV encoding (D233), accessible responsive report interfaces (D234), and data minimization with field/row-level security (D235).


## Data import safety and execution — MVP scope (D236–D249)

The MVP Data Import module supports UTF-8 CSV and modern XLSX files for the approved entities, with versioned templates, field mapping, validation and a no-side-effect preview (D236, D240, D248). Imports follow the approved controlled policy: create new records, flag ambiguous matches, and update existing records only when explicitly selected after a before/after preview; imports cannot delete records (D237).

Validate all rows before commit, then import valid rows while reporting and skipping invalid/ambiguous rows; corrected rows can be retried without duplicating committed rows (D238, D249). Respect entity dependency order and block rows with missing/invalid parents (D239). Enforce file safety and configurable limits (initial defaults 10 MB/10,000 data rows), with larger migrations handled separately (D241–D242). Larger batches use background processing with visible status/progress (D243).

Committed imports are not destructively rolled back as a batch; corrections use normal authorized workflows and preserve audit/financial history (D244). Dates, currencies, relationships, organization isolation and all existing business rules are validated server-side (D245–D246). Record import provenance and outcomes, restrict row error reports, and retain uploaded source files only as operational/legal needs require (D247). No business records are created until explicit confirmation (D248). This scope does not include arbitrary custom fields, schema changes, macros, unsupported/encrypted files or destructive import rollback.


## Bulk operations and export scope — D250–D264
- MVP bulk actions are limited to tenant invitations, rent-schedule generation, approved notification dispatch, explicitly mapped document uploads and permission-controlled CSV data exports. No generic bulk editing or bulk deletion.
- All bulk actions require target preview and explicit confirmation, per-record authorization, bounded jobs (default 500 targets), idempotent retries, item-level results and audited execution. Large jobs run in the background; cancellation is only available before execution starts.
- Bulk notification recipients/content are previewed and respect preferences, mandatory notifications, deduplication and privacy. Duplicate/pending invitations are not silently resent.
- Structured exports are CSV; human-readable reports/statements follow approved PDF/CSV rules. XLSX workbooks, custom layouts and unrestricted database dumps are deferred. Exports use current filters/permissions, private authenticated delivery and expiring downloads.


## Support Ticket Management scope — D265–D281
- Provide authenticated support tickets with categories Account, Technical, Property Management, Billing and Other; subject/description, priority/status, attachments, assignment, customer-visible replies and private support notes.
- Personal/account tickets are private to the requester and authorized platform support. Organization Owners/Admins can see only tickets explicitly linked to their organization/property; membership alone does not grant ticket visibility.
- Support staff use authorized queues/assignments; preserve conversation, attachment, status and assignment history. Support customer reopening within 7 days after resolution.
- Provide privacy-safe in-app/email notifications, authorized search/filter/pagination, private attachment delivery, audit, abuse controls and configurable/legal retention. No guaranteed SLA, emergency response or automatic short-term deletion in MVP.


## Basic bilingual Help Centre scope — D282–D297
- Provide English/Telugu landlord and property-manager getting-started guides, tenant portal guides, step-by-step MVP workflow articles and FAQs.
- Use reviewed language versions, selected-app-language defaults with clearly labeled fallback, topic/role navigation and published-content search including curated cross-language discovery.
- Provide contextual help and user-confirmed Contact Support links integrated with the privacy rules for support tickets. Include optional helpfulness feedback and privacy-minimized aggregate analytics.
- Platform Help Centre administrators/support leads manage versioned draft/review/publish/archive workflows. Organization admins cannot publish global content. Public articles contain no private customer data. Accessible text-first content is MVP; video tutorials, forums and AI assistant are deferred.


## Privacy and data protection — MVP scope (D298–D316)
- Apply privacy by design, data minimization, purpose limitation, least privilege and transparent privacy information across account, organization, tenant, financial, document, support, reporting and analytics data.
- Provide privacy notice/version acknowledgement and optional preference controls; obtain specific affirmative consent only where it is the applicable lawful basis. Mandatory service/security communications remain governed by existing rules.
- Provide authenticated access/correction/deletion request intake, identity verification, authorized review, partial fulfillment and audit. Separate account deactivation from erasure; preserve legally/contractually required financial, tenancy, security and audit records.
- Use category-specific retention schedules/legal holds; account for primary data, files, indexes, caches, exports, analytics and backup restoration. Do not silently delete or claim immediate erasure from backups.
- Provide scoped, verified, time-limited data copies where required/approved; exclude third-party data, internal notes and secrets. Use private storage and current authorization.
- Require production security safeguards, redacted logs, processor/data-flow governance and incident response readiness. Do not sell personal data or repurpose rental data for unrelated advertising.
- Jurisdiction-specific legal obligations, retention periods and controller/processor allocation require qualified review before production; these product decisions are not a legal compliance certification.


## Backup and Recovery — MVP scope
- Include provider-independent backup/recovery requirements for production database records and private uploaded files, with integrity verification, restricted access, encryption, controlled restore and privacy-deletion replay.
- Treat daily 7-day, weekly 4-week and monthly 6-month backup retention, 24-hour RPO and 8-hour RTO as provisional planning defaults only; finalize against selected provider, legal requirements, measured restore tests and cost before production.
- Recovery is operator-led in MVP. Automated failover, active-active/multi-region recovery and provider-specific implementation are not MVP commitments.
- Development environments must not rely on ephemeral local storage as the only copy and should use synthetic/anonymized data rather than production personal data.


## Offline Mobile Support — MVP scope
- Include a limited offline mode in Expo Android/iOS for previously synchronized, authorized operational work: assigned property/unit basics, relevant tasks/maintenance and inspection/checklist content.
- Permit local drafts/queued submissions only for selected low-risk maintenance, inspection and operational task workflows. Clearly label unsynced work and require server acknowledgement before treating it as committed.
- Authentication/MFA, organization and permission administration, lease lifecycle, rent schedules, all financial operations/approvals, privacy requests and sensitive exports remain online-only.
- Protect minimal local data using encrypted app-private storage, OS-backed key protection, user/organization partitioning and a 7-day maximum cache freshness window. Preserve pending unsynced work rather than silently discarding it.
- Server remains authoritative: revalidate permissions, record versions and business rules on every sync; surface conflicts for review rather than silently overwriting changes.
- Full offline functionality and advanced multi-device conflict-free synchronization are deferred.


## E15-S04 — Application Security and Access Protection

MVP includes secure password hashing; rate-limited authentication, OTP and recovery; short-lived access tokens and rotating/revocable refresh sessions; configurable MFA requirements for privileged organization roles and mandatory MFA for platform administration; single-use expiring OTP/reset tokens; deny-by-default server-side authorization; strict organization/record/field isolation; API validation and abuse limits; HTTPS/browser security controls; private validated file uploads; managed secrets; redacted security audit events; dependency/secret scanning; and security regression testing. Sensitive account and privileged changes use recent-authentication/MFA step-up where appropriate. Mobile credentials use OS-backed secure storage.

Security requirements apply consistently to web, Android/iOS, REST APIs, background jobs, exports, notifications, file delivery and offline synchronization. Provider-specific implementation must be validated before production. Security scans and reviews do not constitute certification. No application code or infrastructure implementation is authorized by this product-scope decision.

## E15-S05 — Application Monitoring and Operational Observability

MVP operational readiness includes structured redacted logs; request/service/database/resource/job/storage/notification/backup metrics; request and job correlation; safe liveness/readiness checks; external non-mutating availability probes; restricted operator dashboards; sanitized exception tracking; actionable deduplicated alerts; dependency monitoring; and incident linkage. Monitor background jobs through completion/retry/failure and alert on stuck or exhausted work. Use provisional 30-day detailed log/trace retention and 13-month aggregated non-identifying metrics, subject to production review. Restrict telemetry access, bound metric cardinality/ingestion cost, and keep product analytics, session replay and public status page out of MVP. These requirements do not establish an uptime SLA or guarantee incident detection. No monitoring provider or infrastructure implementation is selected by this scope decision.

## E15-S06 — Deployment, Release and Environment Management

MVP delivery uses isolated local/development/staging/production environments, typed fail-closed configuration and protected environment-specific secrets. Build immutable web/backend artifacts once and promote the same artifact after PR/CI gates, staging smoke tests and explicit human production approval. Keep the base branch protected and deploy only approved commits/tags. Use readiness checks and safe request/job draining where supported. Database changes use ordered backward-compatible expand–migrate–contract migrations, bounded backfills and verified recovery points; destructive schema/data rollback is not assumed safe. Retain a compatible prior application artifact and use forward fixes or controlled recovery when rollback is unsafe. Preserve `/api/v1` compatibility for supported older mobile clients. Android/iOS store releases remain separate signed processes; Expo development builds remain, without mandating EAS. OTA updates, if used, must match native-runtime/backend compatibility and store rules. Record approvals, artifact/commit, migrations, verification and rollback/incident references. Hosting/deployment provider, infrastructure tooling, signing ownership and production operations remain open production-readiness choices; this scope does not authorize implementation or production deployment.

## E15-S07 — Production Readiness and Launch Governance

Production launch is gated by an evidence-based readiness register, named operational/security/privacy/support owners, production dependency and access review, verified DNS/TLS and messaging delivery, security and jurisdiction-specific legal/privacy review, rehearsed data migration, successful backup restore/deletion-replay evidence, measured capacity testing, role-based end-to-end acceptance, accessibility/localization checks, trained support, incident tabletop and tested monitoring/alert routing. A named release authority records Go/No-Go against an exact release artifact and unresolved-risk register. Begin with a limited invited pilot and expand only after explicit review against predeclared success/stop criteria. Security/data-isolation/ledger/recovery failures trigger immediate stop and controlled rollback/forward recovery without discarding valid writes. Maintain heightened post-launch stabilization and retrospective. These requirements are gates, not proof that any test, approval or deployment has occurred; provider, legal, staffing and operational evidence must be completed before launch.


## E15-S08 — MVP Final Review and Documentation Gap Closure

The MVP planning baseline uses the decision register as the authoritative source for confirmed product decisions and explicit deferrals. Product Scope defines the release boundary; the backlog maps approved requirements into implementation epics and testable acceptance criteria; the role matrix, conceptual database design, UI/UX specification and wireframes provide their respective implementation constraints. Earlier open notes must be marked as superseded when later approved decisions resolve them, preserving the history and decision references. Major unresolved business/security/privacy/financial/authorization rules block only the affected workflow. Production-readiness evidence remains separate from product approval. This review does not authorize code, migrations, infrastructure changes, provider selection, deployment or PR merge.
