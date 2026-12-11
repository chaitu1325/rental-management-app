# Database Design — Logical Model

This document defines the proposed logical database model for the Rental Management App. It is based on the approved product scope, implementation backlog, architecture decisions, security requirements and role/permission matrix.

**Status:** Design proposal for review. It is not a final physical schema and does not authorize implementation. No Prisma models, SQL migrations or application code are included.

## 1. Database principles

1. **MySQL + Prisma** is the agreed baseline. The model remains portable and avoids unnecessary vendor-specific features.
2. **Organization-owned data is tenant-scoped.** Every organization-owned business record carries an `organization_id`, directly or through a rigorously enforced parent relationship.
3. **Global identity is separate from membership.** One user can belong to multiple organizations and hold different roles in each.
4. **Ownership, management and tenancy are different relationships.** Do not infer legal ownership from the organization that manages a property or from who occupies a unit.
5. **History is first-class.** Leases, membership, assignments, management agreements, deposits, payment records, approvals and audit events must preserve lifecycle/history.
6. **Money uses fixed-precision decimal types.** Never use binary floating-point for money.
7. **Authorization is enforced server-side.** Database relationships must make organization/property/tenant scope checkable; UI visibility is not a security boundary.
8. **Soft deletion is not universal.** Use explicit lifecycle/status and archival for business records; use controlled deletion only where policy and law permit.
9. **Provider independence.** File bytes live behind a storage adapter; database rows hold metadata and storage keys, not assumptions about a specific cloud provider.
10. **No payment gateway or automatic charging in MVP.** Rent, deposit, utility and expense transactions are records of manually received/paid amounts.

## 2. Scope and modeling conventions

### 2.1 Naming and keys

- Use stable primary keys (UUID/ULID stored consistently, e.g. `CHAR(36)` or a binary UUID convention chosen during physical schema design).
- Every organization-owned table should include `organization_id`, even where a parent already has it, when this materially improves safe scoping and composite foreign-key enforcement.
- Use composite unique keys and foreign keys such as `(organization_id, id)` to prevent cross-organization relationships.
- Use `created_at`, `updated_at` where appropriate; lifecycle records additionally use `effective_from`, `effective_to`, `status`, `closed_at` or event timestamps.
- Store instants in UTC. Store an organization's IANA timezone (e.g. `Asia/Kolkata`) and calculate local calendar schedules using that timezone.
- Use ISO currency codes (e.g. `INR`) on monetary records. Do not assume every organization's currency is INR.
- Use explicit status enums or reference tables for stable workflow states. Avoid encoding important states only in free text or JSON.

### 2.2 Organization scope

- `users` and authentication credentials are global identity data.
- `organizations` is the tenant boundary.
- `organization_memberships` joins users to organizations and stores their organization-specific role and membership lifecycle.
- Every organization-owned record must be reachable only through a membership/permission check, except for public listing read models and explicitly authorized platform operations.
- Do not accept an arbitrary `organization_id` from the client as proof of access.
- For child records, verify that parent and child have the same organization. Prefer composite foreign keys where supported by the chosen Prisma/MySQL mapping; also enforce the invariant in service-level validation and tests.

### 2.3 Relationship cardinality overview

- User ↔ Organization: many-to-many through OrganizationMembership.
- Organization → Property: one-to-many.
- Property → Building: one-to-many, optional.
- Property/Building → Unit: a unit belongs to exactly one Property and optionally one Building within that Property.
- Property ↔ Owner: many-to-many through PropertyOwnership, with effective dates and ownership share where known.
- Organization ↔ Property: management relationship is represented by ManagementAgreement, separate from ownership.
- Unit → Lease: one-to-many over time; only one active exclusive occupancy arrangement at a time unless joint occupants are parties to the same lease.
- Lease ↔ Tenant: many-to-many through LeaseParty, with party type, rent responsibility and portal-sharing rules.
- Lease → RentSchedule → RentDue; payment transactions are allocated to one or more rent dues.
- Lease → DepositAccount → DepositTransactions; deposit accounting is independent of rent.
- Property/Unit → Maintenance, Inspection, Utility, Expense and Task records.
- Listing → Enquiry; an enquiry may convert to a tenant/lease without duplicating the contact identity.
- User/Organization/Resource → Documents, Notifications, AuditEvents and ApprovalRequests according to access scope.

## 3. Logical entity relationship diagram

The diagram is intentionally a domain overview, not a complete table-by-table physical ERD.

```mermaid
erDiagram
  USER ||--o{ ORGANIZATION_MEMBERSHIP : joins
  ORGANIZATION ||--o{ ORGANIZATION_MEMBERSHIP : has
  ORGANIZATION ||--o{ PROPERTY : owns_portfolio
  PROPERTY ||--o{ BUILDING : contains_optional
  PROPERTY ||--o{ UNIT : contains
  BUILDING o|--o{ UNIT : groups
  PROPERTY ||--o{ MANAGEMENT_AGREEMENT : managed_under
  PROPERTY ||--o{ PROPERTY_OWNERSHIP : ownership_history
  USER ||--o{ TENANT_PROFILE : may_link
  ORGANIZATION ||--o{ TENANT_PROFILE : records
  UNIT ||--o{ LEASE : leased_over_time
  LEASE ||--|{ LEASE_PARTY : has_parties
  TENANT_PROFILE ||--o{ LEASE_PARTY : participates
  LEASE ||--o{ RENT_SCHEDULE : defines
  RENT_SCHEDULE ||--o{ RENT_DUE : generates
  LEASE ||--o| DEPOSIT_ACCOUNT : secures
  DEPOSIT_ACCOUNT ||--o{ DEPOSIT_TRANSACTION : records
  PAYMENT_TRANSACTION ||--o{ PAYMENT_ALLOCATION : allocates
  RENT_DUE ||--o{ PAYMENT_ALLOCATION : receives
  ORGANIZATION ||--o{ DOCUMENT : stores_metadata
  ORGANIZATION ||--o{ AUDIT_EVENT : records
  PROPERTY ||--o{ MAINTENANCE_REQUEST : receives
  UNIT ||--o{ INSPECTION : inspected
  PROPERTY ||--o{ LISTING : advertises
  LISTING ||--o{ ENQUIRY : receives
```

## 4. Identity, organizations and authorization

### 4.1 Global identity

| Entity | Purpose | Key fields / relationships |
|---|---|---|
| User | Global account identity | id, display_name, primary_email, primary_mobile, status, email_verified_at, mobile_verified_at, created_at |
| UserCredential | Authentication credential metadata | user_id, password_hash, password_changed_at, credential_status; never store plaintext passwords |
| UserSession | Refresh/session lifecycle | user_id, token_hash, device metadata, created_at, expires_at, revoked_at, last_seen_at |
| UserSecurityEvent | Login/security history | user_id, event_type, occurred_at, source metadata, outcome |
| UserPreference | User-level preferences | user_id, locale, notification preferences, accessibility preferences |

Email/mobile uniqueness and normalization policy must be finalized before schema creation. Prefer normalized identifiers and enforce uniqueness for verified login identifiers according to the chosen account policy. Do not create duplicate user identities when an invited tenant links an existing account.

### 4.2 Organizations and memberships

| Entity | Purpose | Key fields / relationships |
|---|---|---|
| Organization | Tenant boundary/account | id, organization_type (INDIVIDUAL_LANDLORD / PROPERTY_MANAGEMENT_COMPANY), name, status, currency_code, timezone, default_locale, created_at |
| OrganizationProfile | Organization contact/branding details | organization_id, legal/display names, contacts, logo metadata, structured address |
| OrganizationMembership | User's membership in an organization | organization_id, user_id, role_id, status, joined_at, deactivated_at |
| Role | Built-in role definition | code for OWNER, ADMIN, PROPERTY_MANAGER, STAFF, TENANT; platform role is separate |
| Permission | Resource/action definition | resource, action, description |
| RolePermission | Role-to-permission grant | role_id, permission_id, optional scope semantics |
| PropertyAssignment | Membership assignment to property | organization_id, membership_id, property_id, effective dates, status |
| StaffCapabilityGrant | Explicit staff delegation | organization_id, membership_id, property_id, resource/action or capability code, validity |
| OrganizationInvitation | Invitation lifecycle | organization_id, invited identifier, proposed role, inviter, token hash, expiry, status, accepted_by, accepted_at |
| OrganizationSettingHistory | Change history for org settings | organization_id, setting key, prior/new value (safe structured representation), actor, timestamp |

A membership is unique for an active user/organization relationship; the physical constraint should allow historical deactivation/reactivation without creating ambiguous active memberships. Role is attached to membership, not to User. A user's Platform Super Admin capability must be modeled separately from organization roles, with explicit platform privilege grants and audit.

For MVP, ship the six built-in roles. Keep the permission model extensible for custom roles later, but do not introduce a complex dynamic policy editor before it is needed. The role-permission matrix remains the source of intended access behavior.

### 4.3 Tenant identity and relationship

| Entity | Purpose | Key fields / relationships |
|---|---|---|
| TenantProfile | Organization's tenant/customer record | organization_id, user_id nullable until account linked, contact details, status, verification status |
| TenantIdentifier | Alternate email/mobile/contact identity | tenant_profile_id, type, normalized value, verification state; access restricted |
| TenantInvitation | Invite tenant to activate/link portal account | organization_id, tenant_profile_id, channel, destination, token hash, expiry, status, accepted_at |
| TenantVerification | Verification review record | tenant_profile_id, status, reviewer_membership_id, reviewed_at, reason/notes |
| TenantVerificationDocument | Link to private document metadata | tenant_verification_id, document_id, category, review status |

A TenantProfile is an organization-scoped business record; User is a global login identity. A person may be a tenant in one organization and Owner/Staff in another. Never use a user's global role to infer tenant status.

## 5. Property, ownership and management

| Entity | Purpose | Key fields / relationships |
|---|---|---|
| Property | Portfolio property | organization_id, property_type, name, address fields, public_address_visibility, status |
| Building | Optional building within property | organization_id, property_id, name, address/floor metadata |
| Unit | Rentable unit/space | organization_id, property_id, building_id nullable, unit_code, type, floor, bedrooms/bathrooms/area, furnished status, availability status |
| PropertyOwnership | Actual/legal owner relationship | organization_id, property_id, owner party reference, ownership share, effective dates, sensitive contact/document references |
| ManagementAgreement | Organization's management mandate | organization_id, property_id, external owner reference, effective dates, status, service scope |
| ManagementService | Services included in an agreement | management_agreement_id, service code, responsibility and limitations |
| PropertyAmenity | Property-level amenities | organization_id, property_id, amenity type, description |
| UnitInventoryItem | Furniture/appliance/included item | organization_id, unit_id, item, condition, serial/reference, notes |
| UnitStatusHistory | Availability/occupancy status history | organization_id, unit_id, old/new status, effective timestamp, reason |

Ownership must not be represented as a single owner_id on Property because multiple owners and ownership changes are supported. ManagementAgreement is not proof of ownership. Management services should be structured enough to evaluate permitted activities (e.g. rent collection, maintenance coordination) and validity dates.

Unit belongs to a Property, and may optionally belong to a Building. If Building is supplied, enforce that it belongs to the same Property. The unit's public listing address must respect the property's configured address visibility.

## 6. Leases, parties, rent and deposits

### 6.1 Lease and party relationships

| Entity | Purpose | Key fields / relationships |
|---|---|---|
| Lease | Contractual tenancy record | organization_id, unit_id, lease_number, type, status, start_date, end_date nullable, rent_model, currency_code |
| LeaseParty | Tenant/guarantor/occupant association | organization_id, lease_id, tenant_profile_id, party_type, is_primary_contact, portal_access, effective dates |
| LeaseTermHistory | Versioned lease terms | lease_id, version, terms snapshot/reference, effective dates, changed_by, change reason |
| LeaseRenewal | Renewal/extension history | lease_id, prior end date, new dates, terms version, status |
| LeaseTermination | Early/normal termination details | lease_id, termination date, reason, initiated_by, closed_at |
| LeaseTemplate | Reusable org-specific or system template | organization_id nullable for system templates, property/lease category, name, version, status |
| LeaseDocument | Link generated/uploaded draft to lease | lease_id, document_id, template/version metadata |

Use LeaseParty to distinguish legal tenants, guarantors and occupants. Only legal tenant parties are leaseholders. Tenant portal access is an explicit relationship and must not be granted automatically to guarantors/occupants.

For a unit, enforce no overlapping active leases for exclusive occupancy. Joint tenants are multiple LeaseParty records on the same Lease, not multiple competing Lease records. MySQL does not provide a simple general exclusion constraint for date ranges; overlap prevention must be implemented transactionally in the service layer and protected by appropriate locking/unique active-state strategy. The exact concurrency strategy belongs in physical schema/implementation design.

### 6.2 Rent model

| Entity | Purpose | Key fields / relationships |
|---|---|---|
| RentSchedule | Recurring rent obligation definition | organization_id, lease_id, interval type, interval value, amount DECIMAL, currency_code, due-day/rule, grace period, late-fee rule, effective dates |
| RentScheduleChange | Schedule/rent change history | schedule_id, old/new amount/rule, effective date, reason, actor |
| RentDue | Individual rent charge/period | organization_id, lease_id, schedule_id, period start/end, due date, amount due, amount outstanding, status |
| RentResponsibility | Split-rent responsibility by lease party | rent_due_id or schedule/party allocation rule, lease_party_id, share/amount, currency |
| PaymentTransaction | Manually recorded receipt | organization_id, payer/received-from reference, received date, amount DECIMAL, currency, method/reference, status, recorded_by |
| PaymentAllocation | Allocation of a receipt to one or more dues | organization_id, payment_transaction_id, rent_due_id, allocated amount |
| PaymentCorrection | Correction/void/reversal metadata | payment_transaction_id, reason, requested/approved by, replacement/reversal reference, timestamps |

Shared rent: one RentDue and one lease-level outstanding balance; any permitted tenant payment is allocated to that shared obligation. Split rent: responsibilities are tracked per LeaseParty, and allocations reduce the relevant party responsibility. Partial payments are supported. Do not store only a mutable balance as the source of truth; derive outstanding amounts from due amounts, allocations and approved adjustments, with cached totals only as a performance optimization.

Overpayments, unallocated credits, refunds, payment reversals, allocation ordering and exact split rounding are still open product decisions. The model must preserve the original receipt and correction trail rather than overwrite financial history.

### 6.3 Deposits

| Entity | Purpose | Key fields / relationships |
|---|---|---|
| DepositAccount | Deposit obligation for a lease | organization_id, lease_id, required_amount DECIMAL, currency_code, status |
| DepositTransaction | Deposit collection/refund/deduction event | organization_id, deposit_account_id, type (COLLECTION / REFUND / DEDUCTION / ADJUSTMENT), amount DECIMAL, date, reason, reference, recorded_by |
| DepositPartyAllocation | Optional tenant-level responsibility/refund allocation | deposit_transaction_id, lease_party_id, amount |
| DepositEvidence | Supporting inspection/document references | deposit_transaction_id, document_id, notes |

Deposits are separate from rent. Partial collections and multiple refunds/deductions are transactions. Preserve reason, evidence, actor and approval. Do not silently delete or rewrite deposit transactions. Under D142, track known tenant contributions and default to proportional allocation; explicit alternatives require per-party amounts and a reason.

## 7. Documents and private file metadata

| Entity | Purpose | Key fields / relationships |
|---|---|---|
| Document | File metadata and storage pointer | organization_id nullable only for explicitly global/system docs, storage_key, original_name, mime_type, size, checksum, uploaded_by, created_at, malware_scan_status |
| DocumentLink | Attach a document to a domain record | organization_id, document_id, resource_type, resource_id, category |
| DocumentAccessGrant | Explicit user/membership/tenant sharing | organization_id, document_id, grantee type/id, permission, expiry |
| DocumentVersion | Version history for replaceable documents | document_id, version, storage_key, checksum, uploaded_by, created_at |

The physical design must decide whether DocumentLink uses typed nullable foreign keys or a controlled polymorphic association. Do not rely on an unchecked resource_type/resource_id pair alone for security-critical documents. A typed relation or module-owned attachment tables are safer for sensitive records.

Store only object-storage keys and metadata in MySQL. The storage adapter handles upload/download/delete and time-limited URLs. Every download must re-check organization, property, tenant relationship, document category and explicit sharing. Identity documents and private owner information need stricter access than ordinary property photos.

## 8. Property operations

| Domain | Suggested entities | Important relationships / notes |
|---|---|---|
| Maintenance | MaintenanceRequest, MaintenanceComment, MaintenanceAssignment, MaintenanceStatusHistory | Linked to organization and property; optionally unit, tenant/lease party, vendor and tasks. Attachments use Document links. Preserve requester, assignee, priority, emergency flag and resolution history. |
| Vendors | Vendor, VendorServiceCategory, VendorAssignment, VendorQuote, VendorInvoiceReference | Organization-scoped vendor records; no vendor login/portal in MVP. |
| Inspections | Inspection, InspectionArea, InspectionItem, InspectionFinding, InspectionPhotoLink | Linked to property/unit and optionally lease/move-in/out. Findings can create maintenance tasks and support deposit deduction evidence. |
| Inventory | UnitInventoryItem, InventoryConditionHistory | Condition and photos across check-in/out inspections. |
| Utilities | UtilityAccount, UtilityMeter, MeterReading, UtilityBill, UtilityAllocation | Property/unit scope; manual meter/bill entry; allocation may be shared or tenant/landlord responsibility. |
| Expenses | Expense, ExpenseCategory, ExpenseAttachment, ExpenseApproval | Property/unit, vendor, invoice and approval references; recurring/one-time; estimated and actual amount. Not a general ledger. |
| Tasks | Task, TaskAssignment, TaskRecurrence, TaskStatusHistory | Link to property/unit/lease/request/document as applicable; assigned user/membership, due date, priority and recurrence. |
| Calendar | CalendarEvent or derived event projection | Prefer deriving events from domain records where practical; persist manually created appointments. Avoid duplicating authoritative rent/lease dates. |

For expenses, utility bills and vendor invoices, keep business records separate from any future full accounting ledger. Amounts are DECIMAL and include currency code. A tenant sees only the utility allocations/bills explicitly attributable or shared with their tenancy.

## 9. Enquiries, listings and public discovery

| Entity | Purpose | Key fields / relationships |
|---|---|---|
| Listing | Public/private rental listing | organization_id, property_id/unit_id, visibility, status, published_at, expires_at, public-safe content |
| ListingMedia | Listing photo/media ordering | listing_id, document_id, display order, caption |
| ListingApproval | Publication approval history | listing_id, requester, approver, status, comments, timestamps |
| ListingReport | Public report/moderation queue | listing_id, reporter/contact reference, reason, status, moderator, action history |
| SavedListing | User-owned favorite listing | user_id, listing_id, saved_at; unique (user_id, listing_id) |
| Enquiry | Prospective renter enquiry | organization_id, listing_id, contact identity, source, status, assigned membership |
| EnquiryActivity | Contact attempts, visits and follow-ups | enquiry_id, activity type, actor, scheduled/occurred time, notes |
| EnquiryConversion | Link enquiry to resulting tenant/lease | enquiry_id, tenant_profile_id, lease_id nullable, converted_at |

A user may save only a listing that is currently publicly discoverable. SavedListing is owned by a global User, not by an organization membership or TenantProfile; enforce unique (user_id, listing_id) and user-scoped reads/writes. Users can only see or remove their own favorites. When a listing is unpublished or expires, retain the user's saved reference only as needed to show an unavailable state, and never return private listing content. Favorites do not reserve inventory or establish a tenancy. Prospective-renter accounts are ordinary User identities and do not create TenantProfiles or bypass invitation-based tenant onboarding.

Only published public listings are discoverable without authentication. Private listings require a scoped share token or authenticated permission. Public queries must use a safe listing projection and never expose TenantProfile, PropertyOwnership private contact details or internal management notes.

The MVP address model is structured text/locality data. Do not add map-provider-specific geospatial columns or provider IDs now; the address can be extended later for map-based discovery.

## 10. Communication, notifications, support and help

| Entity | Purpose | Key fields / relationships |
|---|---|---|
| Conversation | Conversation container | organization_id, type, related property/unit/lease/request, created_by |
| ConversationParticipant | User/tenant participant and visibility | conversation_id, user_id or tenant_profile_id, role, joined/left timestamps |
| Message | Message content and author | conversation_id, author identity, body, created_at, edited/deleted metadata |
| MessageReadState | Per-participant read position/state | message_id or conversation participant, read_at |
| Notification | User-targeted notification | user_id, organization_id nullable, event type, payload reference, read_at, created_at |
| SavedListingAvailabilityEvent (logical event; may be represented by Notification/AuditEvent payload) | Idempotent availability transition for a favorited listing | listing_id, transition (UNAVAILABLE / PUBLIC_AGAIN), transition key/version, occurred_at; resolve current SavedListing owners at dispatch time |
| NotificationDelivery | Channel delivery attempt | notification_id, channel, provider key, status, retry count, delivered_at, error code |
| NotificationPreference | User/org channel preferences | user_id, organization_id nullable, event/channel, enabled |
| NotificationTemplate | Localized message template | organization_id nullable, event type, locale, channel, version |
| SupportTicket | Customer support case | requester user, organization_id nullable, category, priority, status, assignee |
| SupportComment | Customer-visible response/comment | ticket_id, author, body, created_at |
| SupportInternalNote | Private support note | ticket_id, support actor, body, created_at |
| HelpArticle | Searchable help content | locale, category, status, slug, content, version |

Saved-listing availability notifications reuse Notification and NotificationDelivery, honor each user's enabled channel preferences, and must be idempotent per listing availability transition. Resolve current SavedListing owners when dispatching so users who removed a favorite are not notified. Unavailable notifications must reference only a safe public listing projection; restored-availability notifications are sent only after the listing is publicly discoverable again. Do not emit these notifications for price changes or unrelated edits.

Conversation participant rules must preserve private one-to-one conversations even where participants share a lease. Shared lease announcements should be modeled as explicitly addressed organization/lease communication, not inferred from group membership alone. Internal support notes must be structurally separated or have explicit visibility that cannot accidentally be returned in customer APIs.

## 11. Approvals, audit, settings and automation

| Entity | Purpose | Key fields / relationships |
|---|---|---|
| ApprovalPolicy | Organization rule for an operation | organization_id, action/resource, threshold/conditions, active status |
| ApprovalRequest | Requested approval instance | organization_id, requester, resource reference, requested action, status, created_at |
| ApprovalDecision | Individual approver decision | approval_request_id, approver membership, decision, comment, decided_at |
| AuditEvent | Append-only business/security event | organization_id nullable for platform events, actor, action, resource type/id, timestamp, outcome, source metadata |
| ActivityEvent | User-facing organization activity feed | organization_id, actor, event type, safe summary, resource reference, occurred_at |
| OrganizationSetting | Current org setting values | organization_id, key, typed value, updated_by, updated_at |
| AutomationDefinition | Scheduled rule configuration | organization_id, type, enabled, timing/recipients/config |
| AutomationExecution | Individual job execution | automation_definition_id, idempotency key, scheduled_at, status, attempts, started/finished, error |
| ImportJob | Data import execution | organization_id, type, uploaded document, status, created_by |
| ImportRowResult | Row-level validation/result | import_job_id, row number, status, errors, resulting resource reference |
| ExportJob | Asynchronous export | organization_id, type, filters, requester, status, output document, expiry |
| DataRequest | User/org export or deletion request | requester, organization scope, type, status, reviewer, timestamps |

AuditEvent and ActivityEvent serve different purposes. AuditEvent is a protected evidence record and should not be edited/deleted by normal application roles. ActivityEvent is a filtered user-facing projection and may be regenerated from domain events. Avoid storing unnecessary sensitive before/after values; redact secrets and protected personal data.

ApprovalRequest may need typed foreign keys or a module-specific approval target table. A generic resource reference must be validated against organization scope and allowed resource types. Approval decisions are append-only history; rejected/cancelled requests remain available for audit.

AutomationExecution requires a unique idempotency key scoped to the organization/rule/run period so retries do not generate duplicate rent dues, reminders or tasks.

## 12. Key integrity constraints and indexes

The following are logical constraints to translate into MySQL indexes, foreign keys and transactional service rules during physical schema design.

### 12.1 Uniqueness and referential integrity

- Unique normalized verified login identifier for User (email/mobile policy to be finalized).
- Unique active OrganizationMembership for `(organization_id, user_id)`; preserve deactivated history or reactivate the existing row.
- Unique organization property/unit identifiers where business rules require (e.g. property code and `(property_id, unit_code)`).
- Unique lease number within organization.
- Foreign keys must not allow a Lease to reference a Unit in another organization.
- Building must belong to the same Property as the Unit that references it.
- LeaseParty must reference TenantProfile from the same organization as Lease.
- RentSchedule, RentDue, PaymentTransaction and PaymentAllocation must all share the same organization and compatible currency.
- DepositAccount must reference a Lease in the same organization; DepositTransaction must reference its DepositAccount.
- PropertyAssignment and StaffCapabilityGrant must reference a membership and property in the same organization.
- DocumentLink/DocumentAccessGrant must not bridge organizations.
- Listing must reference a Property/Unit in the same organization.
- Enquiry must reference a listing and organization consistent with the listing's responsible organization.

### 12.2 Indexing

At minimum, consider indexes for:
- OrganizationMembership: `(user_id, status)`, `(organization_id, status)`.
- Property/Unit: `(organization_id, status)`, `(organization_id, property_id)`, searchable locality/city fields.
- PropertyAssignment: `(organization_id, membership_id, status)`, `(organization_id, property_id, status)`.
- Lease: `(organization_id, unit_id, status)`, `(organization_id, start_date, end_date)`.
- LeaseParty: `(organization_id, tenant_profile_id)`, `(lease_id, party_type)`.
- RentDue: `(organization_id, due_date, status)`, `(lease_id, period_start, period_end)`.
- PaymentAllocation: `(payment_transaction_id)`, `(rent_due_id)`.
- MaintenanceRequest: `(organization_id, status, priority)`, `(property_id, status)`, `(unit_id, status)`.
- Task: `(organization_id, assigned_to, status, due_at)`.
- Notification: `(user_id, read_at, created_at)`.
- AuditEvent: `(organization_id, occurred_at)`, `(actor_user_id, occurred_at)`, `(resource_type, resource_id, occurred_at)`.
- Listing: `(visibility, status, city/locality, property_type)` for public search.
- AutomationExecution: unique idempotency key and `(status, scheduled_at)`.

Use query plans and realistic data volumes to tune indexes. Avoid indexing every field; indexes have write/storage cost.

### 12.3 Monetary and date precision

- Monetary amount: MySQL DECIMAL (candidate `DECIMAL(19,4)`; confirm scale and rounding rules for supported currencies before physical schema).
- Store currency code with each financial transaction/obligation, not only on Organization.
- Use date-only types for contractual start/end and rent period dates where no time-of-day semantics exist.
- Use UTC timestamps for events, sessions, audit and delivery records.
- Keep organization IANA timezone for local schedule interpretation and daylight-saving-safe recurrence.

## 13. Lifecycle, deletion and retention

- Users: deactivate/lock account; do not cascade-delete organization business history.
- Organization membership: deactivate/revoke; retain actor references in historical records.
- Organization: lifecycle status (active/suspended/closed); closure is guarded and does not hard-delete financial/lease records.
- Property/Building/Unit: archive or mark unavailable; prohibit new leases when archived; retain historical leases and inspections.
- Lease: Draft → Active → Expired/Terminated/Closed as appropriate; preserve renewals, term versions, parties and closure evidence.
- Rent/payment/deposit: append corrections/reversals; never overwrite or delete the original financial event.
- Documents: retention-aware deletion workflow; remove stored bytes only after authorization, retention checks and audit.
- Tenant/user deletion requests: separate account deactivation from lawful deletion/anonymization of personal data. Preserve legally required lease/payment records and pseudonymize where legally permitted.
- Audit events: append-only from normal application-user perspective; define platform retention policy before production.
- Notifications: delivery logs can have shorter retention than legal/business records, subject to support/security needs.
- Backups: retention and restore policy are operational decisions to finalize before production; backups must not become an uncontrolled indefinite copy of deleted personal data.

Exact legal retention periods and erasure rules require jurisdiction-specific legal review; do not hard-code an assumed period in this design.

## 14. Concurrency, transactions and derived data

- Create lease and check unit overlap in one transaction with appropriate locking/serialization. Concurrent requests must not create overlapping exclusive leases.
- Generate RentDue rows idempotently per schedule and period; unique period keys prevent duplicate dues.
- Record PaymentTransaction and its PaymentAllocation rows atomically. Validate allocation total, transaction currency and due balances; preserve overpayment policy as a pending decision.
- Record DepositTransaction and approval decision atomically where approval is required.
- Change membership/role/property assignment and revoke access in one controlled operation; ensure subsequent requests and mobile sync observe the new permissions.
- Keep derived balances/summary fields rebuildable from source transactions.
- Background jobs use idempotency keys, retry state and execution history.
- Use optimistic concurrency/version columns for high-contention editable records where appropriate; physical strategy is implementation design.

## 15. Prisma/MySQL physical-design guidance (not schema code)

When translating this model into Prisma:
- Use explicit relation models for all many-to-many relationships that carry business fields (membership, LeaseParty, PropertyOwnership, PropertyAssignment, PaymentAllocation).
- Prefer enums for stable finite states; use lookup tables where administrators must configure values.
- Use Decimal fields for money and avoid JavaScript floating-point arithmetic; use a decimal library in application calculations.
- Use explicit `onDelete` behavior. Avoid broad cascading deletes across leases, rent, deposits, audit, documents or membership history.
- Map composite uniqueness and indexes explicitly.
- Prisma relation modeling may not express every composite organization-scope invariant cleanly; supplement with database constraints where supported and mandatory service-level checks/tests.
- Do not expose ORM entities directly as API response objects; use validated DTOs and permission-filtered projections.
- Keep migrations small, reviewed, tested and reversible where practical.

No Prisma schema or migration is included in this planning document.

## 16. Open decisions before physical schema is finalized

These decisions should be resolved with the relevant product workflow before implementation; confirmed lease calculation defaults are documented in D138–D142 below.

1. **Identity uniqueness:** Can one email/mobile be shared by family members, and can a user change a verified primary identifier while preserving login history?
2. **Organization lifecycle:** What verification fields/documents are required for Individual Landlord versus Property Management Company registration?
3. **Ownership parties:** Are property owners always represented as global Users, or can they be external contacts without login accounts? This proposal allows external owner records.
4. **Management agreement scope:** Which service codes and authority levels are mandatory, and can one agreement cover multiple properties?
5. **Lease dates:** D138 confirms inclusive calendar dates and calendar-day proration for partial periods. Month-to-month/open-ended renewal continuity still requires separate lifecycle specification where applicable.
6. **Rent frequency:** D138–D139 confirm partial-period proration, explicit custom interval/unit and prospective versioned rent increases; remaining edge cases must follow these rules.
7. **Joint rent:** D140 confirms largest-remainder rounding, responsibility-scoped credits and prospective share changes; explicit corrections retain approval/audit history.
8. **Payment corrections:** Who can void/correct a manual receipt, what reason/evidence is required and when second approval is mandatory?
9. **Deposit responsibility:** D142 confirms tracking known tenant contributions and proportional default settlement; explicit alternatives require documented per-party allocation.
10. **Currency:** Which currency minor-unit/decimal scales are supported, and should one organization be allowed to record transactions in a currency different from its default?
11. **Documents:** Final document categories, tenant-visible defaults, versioning rules and retention by category.
12. **Tenant access:** For split-rent joint leases, which payment rows and statements can each tenant see?
13. **Property manager finance visibility:** Default visibility for rent, deposit and expense amounts.
14. **Staff delegation:** Final capability granularity and whether grants can be time-bound or task-specific.
15. **Custom fields:** Which entities need custom fields in MVP, and should values be strongly typed columns, typed value tables or JSON-backed configuration?
16. **Public enquiries:** Duplicate matching rules, contact retention and whether enquiries can exist before a listing is published.
17. **Audit retention:** Retention periods, immutable storage requirements and which sensitive before/after fields must be redacted.
18. **Organization closure/deletion:** Legal retention, export and anonymization workflow.
19. **Import behavior:** Duplicate matching keys and whether import updates existing records or only creates new ones.
20. **Approval model:** Which operations require one or multiple approvers, threshold semantics and whether approver must be different from requester.

## 17. Recommended design review order

1. Confirm the open identity, organization and ownership decisions.
2. Confirm lease, joint-rent, payment and deposit accounting rules.
3. Confirm document access and sensitive-data retention.
4. Confirm permission-dependent visibility for Property Managers, Staff and joint tenants.
5. Convert this logical model into a physical ERD and reviewed Prisma schema proposal.
6. Review API resource boundaries and transaction/idempotency requirements.
7. Only after explicit project-owner approval, begin schema implementation and migrations.

## 18. Scope boundary

This is database planning documentation only. It does not create or change application code, Prisma models, SQL, migrations, APIs, UI screens, production infrastructure or provider configuration. Implementation requires a separate explicit approval.


## Lease decisions confirmed for logical design (D130–D137)

- LeaseParty distinguishes legal tenants, guarantors and occupants. Portal access is an explicit relationship; legal tenants receive lease-party access by default, while guarantors/occupants do not. Primary-contact status is separate from permissions.
- A unit has at most one exclusive active occupancy arrangement. Joint tenants are LeaseParty rows on one Lease. Enforce overlap checks transactionally with appropriate locking/serialization; do not rely only on a preflight query.
- Renewal/extension and material amendments create versioned history with effective dates. Preserve prior terms, generated documents, rent schedule history and audit evidence.
- LeaseDocument generation records the exact template identifier/version and populated data snapshot. Template edits affect future drafts only; explicit regeneration preserves prior generated versions.
- Move-in/move-out checklist configuration is separate from lease lifecycle status. Track individual joint-tenant steps where applicable and shared unit-level steps separately.
- RentSchedule changes are versioned and effective-dated. By default, changes affect only not-yet-generated RentDue rows. Existing dues and allocations require an explicit authorized correction, reason and applicable approval.
- RentDue generation uses organization timezone and stable lease/schedule/period identity. Enforce idempotency at the persistence/service boundary so retries and concurrent workers cannot create duplicate dues.
- Lease expiry reminders are informational only; they never create a renewal or change lifecycle status automatically.

The following remain product-owner decisions before physical schema/API implementation: inclusive/exclusive end-date semantics; proration and custom interval calculations; rent increase timing/calculation; split-rent rounding, reassignment, overpayment and unallocated-credit treatment; late-fee calculation and enforcement; and joint-tenant deposit responsibility/refund allocation. Do not encode guessed defaults for these rules in migrations or financial calculations.


## Confirmed lease calculation rules (D138–D142)

- Lease start/end dates are inclusive calendar dates interpreted in the organization's timezone. Partial-period proration uses scheduled period amount / calendar days in the billing period × chargeable occupied days, rounded once to the currency's supported minor unit. Persist sufficient inputs or calculation snapshots to explain the resulting due.
- Custom RentSchedule intervals require a positive interval value/unit, first due date and explicit period boundaries. Rent increases are explicit, effective-dated schedule versions; do not automatically index or modify already-generated RentDue rows.
- Split-rent party allocations use largest-remainder rounding at the currency minor-unit precision so the sum equals the lease-level due. Preserve responsibility-level unapplied credits: lease-level for shared rent and party-level for split rent. No implicit cross-party transfer or automatic refund.
- Late fees are optional, disabled by default, and support a fixed amount or percentage of overdue rent, once per RentDue after grace period. No compounding or daily accrual. Keep fee transactions distinct from rent principal and preserve correction/waiver history.
- DepositPartyAllocation records known contributions. Refund/deduction allocation defaults to proportional recorded contributions; where contribution evidence is absent or an agreed alternative is used, store explicit per-party allocation and reason. Reconcile allocations to transaction total and preserve append-only evidence.

These are product defaults for logical design. Legal/contract constraints must be validated before production. Do not implement automatic indexation, cross-tenant credit transfers or inferred equal deposit shares.


## Manual rent payment records — confirmed defaults (D143–D157)

- Model a manual Payment record as an observed receipt, separate from RentDue and from its allocations. No gateway, automatic debit, bank-feed or provider integration in MVP.
- Store exact positive monetary amounts and currency precision; retain received date, creation timestamp, actor, organization, method and optional external reference separately. Never store payment-card or banking authentication secrets.
- Support descriptive methods Cash, UPI, Bank Transfer, Cheque, Card and Other; method selection does not assert settlement/clearance.
- Allocate receipt numbers uniquely within the organization at commit time. Numbers are never reused; gaps are permitted. Payment receipt documents are generated from the saved record and are not tax invoices or independent settlement evidence.
- Preserve original payment/receipt history. Corrections and reversals must be linked, append-only financial events with actor, reason, timestamp and applicable approval; no ordinary in-place edits/deletes.
- Keep allocation state explicit (fully allocated, partially allocated, unallocated). Unallocated money remains queryable and visible to authorized users; do not infer allocation rules or auto-apply funds before the outstanding major policy decisions are approved.
- Add duplicate-review signals and idempotency keys. Heuristic similarity must not automatically merge or reject legitimate transactions.
- Enforce D01–D04 tenant visibility at field and transaction level, including shared versus split-rent receipt rows and private references. Payment list queries are organization-scoped, permission-checked and paginated.
- Payment-to-due allocation, cheque clearance, credit application, refund/reversal semantics and external reconciliation are deliberately not finalized by these defaults; obtain product-owner approval before schema/API implementation.


## Confirmed rent allocation and settlement rules (D158–D163)
- Partial payments allocate FIFO to the oldest outstanding rent due within the same responsibility scope. Shared rent remains lease-scoped; split rent remains tenant-responsibility-scoped. Rent payments do not automatically settle late fees/deposits.
- A single payment can be split across multiple rent dues only within its responsibility scope. Rent, late fees and deposits remain separate allocation categories.
- Overpayments remain unapplied credits at shared-lease or split-tenant scope. Future application requires an explicit authorized allocation; no automatic cross-tenant transfer/refund.
- Cheques remain Pending Clearance and do not reduce outstanding until marked Cleared by an authorized user. Bounce/rejection reverses allocation and restores outstanding; retain evidence and actor/time.
- Corrections/reversals are linked append-only events; refunds are separate outgoing transactions linked to original payments; chargebacks/rejections reverse affected allocations. Apply D10–D11 approval policies.
- Reconciliation is manual status/reference/notes only in MVP; no bank integration, statement import or automatic matching.

## Confirmed outstanding balance and statement defaults (D164–D172)
- Persist rent dues separately from payment receipts, allocations, credits and adjustments. Calculate outstanding from valid received/cleared allocations and explicitly applied credits; pending cheques do not count as paid. Late fees remain separately identifiable.
- Show due, paid/allocated, unapplied credit and outstanding as distinct values. Do not silently net unused credit into the headline outstanding figure.
- Derive due status server-side from due date and financial events (Upcoming, Due, Partially Paid, Paid, Overdue, or authorized On Hold). Clients cannot set statuses.
- Statements are read-only views over the event history with opening/closing balance, dues, allocations, credits, adjustments and reversals. Include period, currency, timezone and generation time.
- PDF statement download/print is available to authorized viewers; CSV is organization-user-only and permission-checked. Statement generation never posts ledger entries.
- Dashboard metrics separate collected/allocated, outstanding, overdue, unapplied credits and pending cheques; aggregation respects split-rent privacy.
- Dispute flags are workflow metadata only; they do not themselves alter balances. Any financial effect requires a separately authorized transaction/event.
- Reproducible balances are derived from persisted source events; caches are rebuildable. Statements show transaction and posting dates where they differ and link reversals to originals.

**Still awaiting product-owner approval:** opening balance/history import; write-offs/waivers; formal tenant dispute workflow; scheduled versus on-demand statement issuance; and financial-period locking/backdating controls.
## Rent ledger data-model addendum — D173–D177

The logical model must support the following without mutating committed financial history:

- **Opening balances (D173):** represent an opening balance as a separately identified ledger adjustment with as-of date, responsibility scope (shared lease or individual split-rent tenant), amount/currency, reason, source/evidence reference, creator and approval/audit metadata. Do not model it as a fabricated payment or receipt.
- **Historical imports (D173):** track each import batch, source file/reference, initiating user, validation/preview results, row-level outcomes, duplicate detection and commit status. Imported historical transactions must be distinguishable from live receipts and must not imply bank verification. Preserve import provenance and idempotency.
- **Waivers/write-offs (D174):** store full/partial waivers and write-offs as append-only adjustment events linked to the affected due or fee, with amount, reason, actor/time and approval reference. They are not payment, refund or receipt records.
- **Disputes (D175):** store a dispute case linked to the specific due/payment, tenant requester, reason, optional evidence, status, authorized response/outcome and timestamps. A dispute record alone has no balance, due-date or fee-calculation side effect.
- **Statement history (D176–D177):** retain statement generation metadata (scope, period, generated-at, generated-by, timezone, version/snapshot reference). Later corrections produce a new statement view/version; do not overwrite the historical issuance record.
- **Backdating (D177):** retain actual received date separately from posting/recorded timestamp. Record the policy window applied and any exceptional Owner/Admin authorization, reason and approval. No formal period-close lock is required for MVP.

Continue to derive balances from append-only dues, allocations, credits and adjustment events (D170). Enforce responsibility scope and tenant visibility from D01–D04. These are logical design requirements only; schema implementation remains separately gated.

## Rent reminder and backdating data addendum — D178–D181

- Store organization backdating policy, defaulting to 30 calendar days, with effective configuration history and actor/time audit. Each backdated transaction retains received date, posting timestamp, applied policy/window and any exceptional authorization.
- Represent rent reminder schedules as organization-configurable policy settings, with default offsets of -7 days, due date, +3 days and +7 days. Persist notification event/deduplication identity so retries or repeated scheduler runs cannot send duplicate reminders.
- Resolve reminder recipients from lease responsibility type: all lease parties for shared rent; only the responsible tenant for split rent. Aggregate alerts require explicit finance authorization. Never copy restricted transaction detail into notification payloads.
- Create internal overdue follow-up tasks at the +3-day threshold for authorized finance users, idempotently linked to the relevant due/overdue event. These tasks do not mutate balances or lease status.

## Payment notification and follow-up data addendum — D182–D185

- Payment-committed notification events reference the committed payment/receipt and resolve recipients according to shared/split responsibility scope. Cheque events must distinguish Pending Clearance from Cleared; do not emit a paid/cleared notification for a pending cheque.
- Reminder amount/content is derived from the current server-side outstanding balance for that due at dispatch time, after valid allocations/credits/reversals. Preserve idempotent event keys and recheck current status to avoid stale amounts.
- Overdue follow-up tasks store the due reference, assigned user or finance queue, assignment/reassignment actor and timestamps, status and audit history. Only eligible, authorized property finance/manager assignees may receive assignment.
- Dispute state is informational context for reminder wording. It does not mutate due amount, status, due date, late fee calculation or allocation. Preserve the dispute relationship and status snapshot used for the notification.

### Rent collection data and authorization addendum (D186–D189)
- D186: model the 7-day-overdue Owner/Admin alert as a deduplicated notification event linked to the overdue due; do not create an unbounded escalation chain.
- D187: tenant-submitted payment evidence is a separate, auditable evidence record linked to the relevant due/payment claim, with uploader, timestamp, file metadata/storage reference and review status. It must not create a payment, allocation, clearance or balance mutation.
- D188: enforce finance capabilities server-side for payment confirmation, cheque clearance, credit application, refund and reversal operations. Tenant evidence/dispute permissions are separate and cannot write to the financial ledger.
- D189: receipt PDF access requires authenticated authorization against the receipt's current tenant/lease responsibility scope. Do not issue public bearer URLs; use controlled private file delivery and auditable access where appropriate.

### Payment evidence lifecycle and retention addendum (D190–D193)
- Evidence records are separate from payments and allocations. Store claim/due reference, uploader, organization/tenant scope, submitted timestamp, private storage key, original filename metadata, validated media type/size, checksum where practical, review status and audit metadata.
- Retention follows the linked financial record's applicable retention schedule and legal holds. Evidence cleanup must be controlled, auditable and must not orphan a required financial record; avoid public storage or public URLs.
- Model review events append-only: reviewer, outcome (Accepted/Rejected/More Information Required), mandatory reason and timestamp. Keep previous outcomes/history; an evidence status never mutates payment, due, allocation, credit or cheque-clearance records.
- Support one-to-many evidence submissions per due/payment claim, each with its own lifecycle and review events. Do not replace earlier uploads.
- Create deduplicated status-change notification events for the submitting tenant. Notification payloads contain no sensitive file content; opening the detail rechecks authentication, organization context and authorization.

### Financial audit and export data addendum (D194–D197)
- Maintain append-only financial audit events linked to the relevant organization and business records. Capture actor, action, target, timestamp, outcome, reason and safe before/after change metadata where appropriate. Prevent ordinary update/delete; protect audit access and apply legally required retention/holds.
- CSV export requests/events record requesting actor, organization, export type, filters/date range, requested/generated timestamps and outcome. Generated files use private controlled storage/delivery and expire according to a bounded policy; do not create public links.
- Export audit metadata must not include passwords, tokens, payment authentication secrets or unnecessary identity documents. Apply the same tenant responsibility and field-level visibility rules to export queries as to UI/API reads.
- Record failed/rejected financial operation attempts as security/operational events with actor/context, operation type, timestamp, safe error classification and correlation/idempotency key where available. Never represent failed attempts as committed payment/allocation/refund events; do not store credentials or sensitive payloads in logs.

## Financial reporting data and exports — D198–D201

- Build report totals from persisted rent dues and append-only payment, allocation, credit, adjustment and reversal events (D170); unapplied credits remain a separate measure and are not subtracted from outstanding.
- Support monthly and custom date-range aggregation for due, collected/allocated, outstanding, overdue and unapplied-credit measures (D198), with organization currency/timezone and authorization scope applied server-side.
- Property/building/unit report dimensions must resolve through organization-scoped relationships and authorized property assignments (D199); do not duplicate or denormalize tenant-private split-rent details into broadly accessible aggregates.
- Calculate aging buckets from each due's due date and current outstanding balance: 1–30, 31–60, 61–90 and over 90 days (D200). Exclude fully settled dues; count each remaining due once in exactly one bucket, with partial allocations reflected in its remaining balance.
- PDF/CSV report generation uses the same permission-filtered query and field rules as the interactive report (D201). Record requester, timestamp, report type, date range, filters and outcome using D196 export audit controls. Generated files require authenticated, authorized retrieval.
- Report summaries/caches are reproducible from source events and must be invalidatable/recomputed after linked corrections; never make a report export mutate financial records.

## Financial reporting date semantics and traceability — D202–D205

- Store and distinguish actual received date, cheque clearance date, transaction recorded/posted timestamp and effective date for corrections. Collection metrics use actual received/cleared date (D202); pending cheques are not counted as collected until cleared.
- For report-as-of calculations (D203), select only financial events effective on or before the report end date, using organization timezone for calendar boundaries. Keep event creation/recording timestamps separately so late-entered transactions can be identified without shifting their effective date.
- Preserve generated report snapshot metadata: report type, requester, generated timestamp, selected start/end dates, timezone/currency, filters, scope and source/as-of cutoff (D204). A later correction affects newly generated/current reports according to its effective date but does not mutate an already generated snapshot.
- Drill-down queries (D205) must resolve metric totals to their contributing source records/events, use the same aggregation rules and return a reconciliable detail set. Enforce authorization on every query and file/API path; do not expose hidden split-rent parties or unauthorized properties.
- Snapshot retention follows applicable report/audit retention policy; no report generation or drill-down operation mutates the financial ledger.

## Reporting currency, precision, completeness and access audit — D206–D209

- Store/report monetary values using the same exact fixed-point/decimal representation and configured currency precision as ledger records (D206–D207). Every report result and snapshot must retain its currency identity; aggregation keys include currency. Do not sum unlike currencies or perform implicit conversion.
- For multi-currency scopes, return distinct totals per currency. Any future conversion feature requires an explicit rate source, rate timestamp and conversion policy; it is not implied by this MVP decision.
- Represent report data availability/completeness independently from numeric values (D208), such as complete, incomplete/pending or unavailable, with source/as-of context where applicable. A complete period with no matching activity may return zero; missing or unavailable source data must not be represented as zero.
- Persist a restricted report-access audit event for sensitive report and snapshot views/download retrieval (D209), separate from export audit events. Capture actor/user, organization, report type and snapshot ID where applicable, timestamp, action, requested scope/filters and outcome. Avoid storing report contents or unnecessary personal/financial payloads in the audit event.
- Enforce authorization before returning report data or snapshots; record successful access and relevant denied/failed access outcomes without leaking sensitive report contents. Apply the established audit retention and access controls.

## Saved report views and organization templates — D210–D213

- Model personal saved report views separately from report result snapshots (D210). Store owner user ID, organization context, report type, validated filter/date configuration, display preferences and created/updated timestamps. Enforce owner-only access by default; do not persist sensitive result rows in the view definition.
- Model organization report templates (D211) with organization ID, creator, name, report type, validated filter/presentation configuration, publication status and version/audit metadata. Only authorized Owners/Admins may create or publish them. A template is configuration, not a permission grant; enforce the consuming user's current access at query time.
- Report view/template references must be organization-scoped and validated server-side. Do not trust client-supplied organization IDs, filters or saved configuration to establish access.
- D212: Do not create public/anonymous report or snapshot tokens. Authenticated report and snapshot retrieval must recheck current membership, role, property assignment and D01–D04 visibility.
- D213: No MVP scheduling tables, recurring report jobs or automated email delivery are required. Keep any future scheduling implementation behind a later approved scope decision.

## Saved-view limits, template lifecycle and snapshot retention — D214–D217

- Enforce a maximum of 20 personal saved report views per user per organization (D214). Validate the limit transactionally on create/duplicate to avoid concurrent requests exceeding it. Users may explicitly delete or replace a view; never silently overwrite.
- Organization templates require lifecycle metadata and audit history for edits, publication, unpublication and retirement (D215). Retain template versions/references needed to explain prior generated snapshots; template changes must not mutate existing snapshots.
- Saved-view execution must validate each stored filter against current user permissions, report capabilities and property/organization scope (D216). If any filter is unavailable, return a structured validation result identifying the filter for user correction; do not execute a broader query by dropping it automatically.
- Snapshot retention must use organization-configured policy subject to applicable legal/contractual retention requirements (D217). Store retention-policy context and snapshot metadata; deletion/expiry must be controlled, auditable and protected against accidental bulk deletion. Do not hard-code an arbitrary short retention period.
- Preserve legal holds or other applicable retention overrides where required; do not purge records while a valid hold or mandatory retention obligation applies.

## Report security, saved-view ownership, template retirement and audit integrity — D218–D221

- Enforce field-level and row-level authorization in the report query/service layer, not only in UI rendering (D218). Apply it consistently to aggregates, grouping, filters, sorting, drill-downs, exports and snapshots. Prevent inference/differencing where small groups or repeated filters could disclose restricted tenant-level data; return only safe aggregates permitted by policy.
- Personal saved-view records (D219) must be scoped to creator user ID and organization ID. Organization templates are organization-scoped shared configuration. Enforce ownership and membership on every read/update/delete/use operation.
- Organization templates use lifecycle state such as active/unpublished/retired rather than hard deletion when referenced by reports or snapshots (D220). Preserve template identity/version metadata for historical interpretation; retired templates cannot be selected for new report runs.
- Report-access and export audit events use append-only storage semantics (D221). Ordinary update/delete APIs and database permissions must not allow normal organization roles to mutate or erase events. Any exceptional correction is a new linked event with actor, timestamp, reason and authorization, preserving the original event.
- Restrict audit storage and retrieval, protect against tampering, and ensure report/export audit events do not contain unnecessary sensitive report payloads.

## Report usability, delivery and operational safeguards — D222–D235

- Store per-user, per-organization, per-report last-used filter/date preferences separately from saved views (D223). Treat them as untrusted convenience settings; validate on load and reauthorize every query.
- D222/D229: Resolve date presets and date-only boundaries using the organization's configured timezone. Persist report timezone and explicit start/end boundaries in generated snapshot metadata.
- D224: Implement server-side aggregate queries and bounded cursor/offset pagination for detail lists. Enforce maximum page sizes, stable sort keys and indexes appropriate to report filters; do not return unbounded histories.
- D225: Report reads/retries are idempotent and do not mutate ledger or operational records. Preserve query parameters client-side and use request correlation for diagnostics.
- D226: MVP standard report types are rent collection, outstanding/aging, payment/allocation history, tenant/lease statements, occupancy/vacancy, lease expiry, maintenance status and property/unit operational summaries. No arbitrary query-builder schema is required.
- D227: Define stable, deterministic sort keys with a unique tie-breaker so records do not duplicate or disappear between pages. Sorting changes presentation only, never aggregate values or authorization.
- D228/D230: PDF and CSV generation must use the same validated report query, filters, date boundaries, currency and authorization as the on-screen result. Recheck permission at export time; record export audit metadata. No XLSX/custom-layout export requirement in MVP.
- D231: Keep live query results and immutable snapshots distinct. Snapshot metadata includes report type, generation time, filters, timezone, currency, scope and source/as-of context; refreshing creates a new snapshot and does not update an old one.
- D232: Represent no-results, incomplete, unavailable, loading and error states distinctly in API responses; never collapse missing source data into an empty/zero result.
- D233: Sanitize/escape CSV cell values that could be interpreted as spreadsheet formulas. Do not alter stored source values; apply safe export encoding at serialization.
- D234: Provide semantic table data and chart summary/accessible data representation; accessibility is primarily a UI requirement, with APIs supplying labels and stable values.
- D235: Report projections should select only necessary fields. Avoid copying unnecessary personal data/documents into report snapshots or exports; retain authorization and privacy boundaries.


## Data import batch model and integrity — D238–D249

Add logical data-model requirements (not a finalized physical schema):

- **ImportBatch:** organization ID, initiated-by user ID, entity/import type, original filename, file format, template/schema version, stable batch key, status, started/finished timestamps, total/created/updated/skipped/failed counts and processing metadata.
- **ImportRowResult:** batch ID, stable row key/fingerprint, source row number, outcome, matched target reference where authorized, validation/error codes, and committed target reference. Avoid copying unnecessary personal or document data into diagnostic fields.
- **ImportMappingProfile (optional):** user/organization-scoped mapping preferences with template/schema version. Treat as untrusted configuration and revalidate before use; never store arbitrary executable expressions.
- Enforce organization-scoped foreign keys and uniqueness; all matching queries include organization scope. A stable batch/row idempotency key prevents duplicate writes on retries.
- Preview/validation results are separate from committed business records. Commit only after explicit confirmation and revalidate permissions, matches and business constraints in the transaction/worker.
- Use per-row outcomes and bounded transactions so valid rows can commit while invalid rows are reported. Preserve referential order and prevent dependent rows from committing when required parents fail.
- Updates use an allowlist of fields and explicit before/after change records; do not allow imports to delete records or bypass normal domain services, approvals or append-only financial events.
- Keep batch metadata and audit history durable. Store source files/error artifacts in provider-independent private object storage with expiring access; apply configured retention and cleanup. Never rely on ephemeral application disk for durable files.
- Background workers must be retry-safe, bounded and idempotent. A failed worker retry resumes/recognizes committed rows rather than duplicating them. Batch status and row outcomes must remain reconcilable.


## Bulk operation and export job model — D250–D264
- **BulkOperationJob:** organization ID, initiator, operation type, stable job/idempotency key, selected scope/filters/settings, confirmation timestamp, status, progress counters, lifecycle timestamps and outcome summary.
- **BulkOperationItem:** job ID, stable item key, target type/reference, outcome state, safe error code/message and resulting record reference where permitted. Enforce uniqueness for job + item key to prevent duplicate effects on retry. Avoid copying unnecessary personal/document contents into job diagnostics.
- **ExportJob:** retain requester, organization, export type, selected columns/filters/scope, authorization context/version where useful, status, row count, private output-object reference, creation/completion timestamps and expiry. Never store public file URLs.
- **BulkDocumentItem:** associate each uploaded object with an explicitly selected target record and document category; validate target authorization and file safety before committing the association. Preserve existing document version/history; no silent overwrite.
- Enforce job and item idempotency transactionally with the underlying domain operation. Recheck current authorization and business constraints at execution time; do not rely on permissions captured at preview time.
- Use private provider-independent object storage for source/output files, authenticated retrieval and short-lived access (24-hour default export expiry). Cleanup follows configured operational/legal retention and is auditable.
- Audit bulk job creation, confirmation, execution, cancellation-before-start, per-item outcomes and export generation/retrieval separately from business-record audit events. Audit records are append-only for ordinary roles.


## Support ticket data model — D265–D281
- **SupportTicket:** ID, requester user ID, scope type (personal or organization), optional organization/property/related-record references, category, subject, description, priority, status, assignee/support-queue reference, created/updated/resolved/closed timestamps and retention metadata. Organization linkage must be explicit; never infer it from requester membership.
- **SupportTicketComment:** ticket ID, author, body, visibility (customer-visible or support-internal), created timestamp and immutable event identity. Enforce visibility in every query/API path.
- **SupportTicketAttachment:** ticket/comment ID, private object reference, original filename, validated media type/size, scan state, uploader, created timestamp and retention state. No public URLs; authorize each read/download.
- **SupportTicketEvent:** ticket ID, event type, actor, timestamp and safe before/after metadata for status, priority, assignment and resolution/closure. Keep append-only for ordinary roles.
- **SupportTicketParticipant** (optional explicit participation): ticket ID, user ID, permitted role/scope and added-by metadata. Use only where an authorized support workflow explicitly adds a participant; never grant access based on organization membership alone.
- Keep notifications idempotent and separate from ticket/comment persistence. Ticket/comment commit succeeds independently of email/push delivery; dispatch retries must not duplicate comments or customer-visible notifications.
- Retention applies to ticket records, comments, attachments and audit events according to configured policy/legal holds. Attachment cleanup must not break required ticket/audit history; record authorized deletion/anonymization events.


## Help Centre content data model — D282–D297
- **HelpArticle:** stable article ID, category/topic, role tags, stable slug, publication/archive state, created/updated metadata and current-version references.
- **HelpArticleVersion:** article ID, language (English/Telugu), version number, title, summary, body/content blocks, curated tags/synonyms, author, reviewer/publisher, change summary, lifecycle state and timestamps. Enforce unique article + language + version; publishing one language version does not imply another is published.
- **HelpArticleFeedback:** article/version, language, optional authenticated user reference or privacy-safe anonymous token, Yes/No response and timestamp. Apply uniqueness/rate controls to reduce duplicate or abusive submissions; no mandatory free-text comment.
- **HelpArticleEvent:** append-only administrative events for draft, edit, review, publish, unpublish and archive, including actor, language/version and timestamp.
- **HelpSearchEvent (privacy-minimized):** normalized query, selected language, result count, optional category/context and timestamp. Avoid storing unnecessary personal identifiers or sensitive free-text. Restrict access to platform administrators and aggregate reporting.
- Search indexes contain only published versions available to the relevant audience. Publication lifecycle changes must update indexes idempotently; drafts and archived versions are excluded from ordinary search.
- Contact Support may pass an article ID/version and user-confirmed page context into a ticket draft. Persist only when the user submits the ticket; enforce existing ticket scope/visibility.


## Privacy and data protection data model — D298–D316
- **PrivacyNoticeVersion:** notice ID, language, version, content reference/hash, publication/effective timestamps and status. Keep acknowledgement records linked to user, notice version, timestamp and context where appropriate; do not treat acknowledgement as blanket consent.
- **ConsentRecord (purpose-specific, only where applicable):** user, purpose, notice/consent text version, affirmative action, timestamp, source and withdrawal timestamp. Do not use one global consent flag for unrelated purposes; preserve evidence of prior consent state as required.
- **PrivacyRequest:** requester, verified identity status, request type (access/correction/deletion/concern), data subject/scope, status, assigned reviewer, clarification, decision, reasons, timestamps, fulfillment actions, retained categories/reasons and audit reference. Do not store unnecessary copies of identity documents.
- **DataCategoryRetentionPolicy:** category, purpose, retention basis, configured duration/event trigger, legal-hold behavior, owner, version/effective dates and review metadata. Policies are configurable; no universal hard-coded period.
- **LegalHold:** scope, authority/reason, start/end/release actor and timestamps. Prevent eligible cleanup while active; audit creation/release.
- **DeletionFulfillmentEvent:** request, system/store/index/export/backup scope, action (delete/anonymize/retain), result, timestamp and reason. Preserve a minimal audit trail without retaining the deleted content itself.
- **Processor/DataFlowRegister:** processor/service, data categories, purpose, region/location, transfer/access model, contract/security review, retention/return/deletion terms and review dates. Keep secrets/credentials outside this register.
- **SecurityAuditEvent:** privileged access, export, retention-policy change, legal-hold action and privacy fulfillment metadata. Store safe identifiers and redacted before/after metadata; append-only for ordinary roles.
- Deletion workflows must coordinate relational data, private object storage, search indexes, caches and derived/exported datasets. Backups follow a defined expiry cycle; restored backups must replay applicable deletion/anonymization records before normal access.
- Encrypt production data at rest where supported and in transit; store secrets in managed secret configuration. Never persist plaintext passwords, OTPs, access/refresh tokens, payment PINs or card security codes.


## Backup and Recovery — logical data design
The logical model should represent, without committing to a provider-specific implementation:
- **BackupJob / BackupArtifact:** source scope, recovery-point timestamp, artifact/version reference, status, size, checksum, encryption/key reference, retention expiry and completion evidence.
- **BackupVerification:** artifact reference, verification method/time, checksum/readability result and diagnostic status.
- **BackupRetentionPolicy:** recovery-point class, retention duration, legal-hold state, approval and effective version; separate from business-record retention policies.
- **RestoreJob / RestoreCheckpoint:** source artifact/recovery point, isolated target, status, validation checkpoints, measured duration, approvals and cutover outcome.
- **RecoveryAuditEvent:** append-only actor/service, action, scope, timestamp, outcome and incident/reference metadata.

Do not store backup secrets or key material in these records. Keep artifacts private and encrypted; protect append-only financial/audit data; coordinate database and object versions; replay D309 deletion/anonymization after restore before access. The model is conceptual until implementation is separately approved.


## Offline Mobile — logical data design
- **Client encrypted cache:** local-only, user- and organization-partitioned copies of the minimal authorized operational records; include source record version and last successful sync timestamp. Exclude cache contents from device backup where supported.
- **Client pending operation queue:** local encrypted records with stable idempotency ID, user/org context, action/target, base record version, client action time, dependency/order, attachment references and local state.
- **Server sync receipt/idempotency record:** record accepted/rejected operation ID, authenticated actor/org, server receipt/commit time, outcome and linked authoritative record/audit event to make retries safe.
- **Conflict/rejection record:** retain safe references to the conflicting record/version and reason/status for user review without copying unauthorized record contents into error logs.
- **Attachment upload state:** private staged-file reference, validation result, checksum, upload progress and final server object reference; local staging is removed after confirmed upload or explicit discard.

Local cache/queue implementation remains client-side and encrypted; the server is authoritative. Client timestamps are untrusted, and server timestamps govern audit/business effects. Conceptual model only; no schema or API implementation is authorized.


## Security and session data model considerations — D351–D368

The logical model must support the following records/attributes without storing recoverable secrets:

- **UserCredential:** user reference, password hash, hash algorithm/parameters, password-change timestamp and credential status. Never store plaintext passwords.
- **AuthSession / RefreshTokenFamily:** user, session/family identifier, hashed refresh-token verifier, issued/expiry/rotation/revocation timestamps, reuse-detection outcome and minimal device/client metadata. Never persist raw bearer/refresh tokens.
- **VerificationChallenge:** user/purpose/channel, hashed or otherwise non-recoverable OTP verifier, expiry, consumed/superseded state, attempt counters and issue timestamps. Never store OTP in plaintext or logs.
- **PasswordResetChallenge:** user, single-use token verifier, expiry, consumed/revoked state and request metadata; raw reset token is delivered once and not stored.
- **MfaPolicy / MfaMethodState:** platform and organization policy references, enabled/required state and verified method metadata. Recovery changes are audited; do not store OTP secrets in ordinary profile fields.
- **SecurityEvent:** event type, actor/subject where known, organization scope where applicable, timestamp, outcome, correlation reference and minimized metadata. Append-oriented, access-restricted and redacted.
- **FileObject metadata:** generated storage key, owner/organization/record association, detected type, size, validation/scan status, checksum and lifecycle timestamps. Store no public permanent URL; authorization is resolved at access time.

All security records follow least-privilege access, organization isolation and retention policy. Secret verifiers must use appropriate cryptographic hashing; raw credentials, OTPs, reset tokens, access tokens and private file contents must not be written to logs or audit metadata. This is a conceptual design addendum, not a finalized physical schema or migration.

## Operational observability data model considerations — D369–D386

The logical model should support operational telemetry without duplicating business or financial records:

- **OperationalLogEvent:** timestamp, service/environment, severity, event name, correlation/request/job reference and minimized redacted attributes. Avoid tenant/user identifiers as routine metric dimensions.
- **ServiceMetric / MetricSeries:** metric name, bounded dimensions, time bucket, value and source service; aggregated metrics must not contain direct personal identifiers.
- **TraceContext:** trace/span correlation identifiers, service/release metadata, sampled timing and sanitized status; raw request bodies and sensitive payloads are excluded.
- **HealthCheckResult:** component/check name, timestamp, status and safe diagnostic code; detailed dependency output remains operator-restricted.
- **AlertEvent / AlertIncident:** rule, severity, service/environment, first/last occurrence, deduplication key, status, acknowledgement/resolution actor/time and runbook reference.
- **BackgroundJobTelemetry:** job reference/type, lifecycle state, attempt count, queue age, duration, safe error code and correlation ID. Business payloads and secrets are not copied into telemetry.

Telemetry may be stored in an external observability platform rather than the application MySQL database. If persisted internally, apply access controls, bounded retention and cleanup independently of financial/audit history. Provisional 30-day log/trace and 13-month aggregated metric retention applies unless production privacy/legal review changes it. This is a conceptual model, not a physical schema or migration.

## Deployment and Release Data / Migration Considerations

- Treat schema migrations as ordered, immutable, versioned deployment artifacts with recorded identifier, checksum/release association, execution status and timestamp. Migration history is operational metadata, not a substitute for business audit records.
- Record release/artifact/commit identity, environment, deployment start/completion, operator/approver, migration identifiers, smoke-test outcome and rollback/incident reference. This may live in the deployment platform or a restricted operational store rather than tenant-facing MySQL tables.
- Apply expand–migrate–contract: additive schema first; deploy code compatible with old/new shapes; perform bounded/retry-safe backfills; verify; remove obsolete schema only in a later release. Avoid incompatible app versions during rollout.
- Follow D317–D328 for verified backups/recovery points before material production migrations. Review locks, table size, duration and write compatibility. Failed/partial migration must stop promotion and remain visibly failed; never mark partial work complete.
- Do not use automatic reverse migrations as ordinary rollback. Prefer forward corrective migration; restore/cutover follows isolated restore, validation, deletion replay and operator approval under D326/D328.
- Preserve data/API compatibility for supported older mobile versions and in-flight background jobs. Use additive fields, tolerant readers and staged deprecation; do not remove fields still used by supported clients.
- Keep environment-specific configuration/secrets outside schema migrations and source-controlled data. Do not copy production tenant data into development; use synthetic/anonymized fixtures.
- Conceptual model only: no physical deployment tables, provider selection or migrations are created.

## Production Readiness and Launch Governance — Data Considerations

- Maintain a versioned readiness checklist and evidence register outside tenant business tables where practical. Conceptual fields: gate ID/category, release/environment, status, evidence reference/checksum, verifier, verification timestamp, owner, exception rationale/approver/expiry, and follow-up state.
- Record Go/No-Go decision identity, exact release/artifact/commit, environment, migration set, signatories, timestamp, residual risks and linked evidence. Append a new decision record for a changed release; do not overwrite historical approval.
- Track pilot cohort membership and rollout stage using minimal operational metadata; do not duplicate tenant profile/financial data into a launch-control store. Cohort access remains enforced by normal authorization.
- Keep incident, deployment, backup, migration and security audit evidence linked by stable references/correlation IDs; do not copy secrets, raw credentials or unnecessary personal/financial payloads into readiness records.
- Retain readiness and launch evidence under an approved operational/audit retention policy and applicable legal holds. Access is restricted to authorized governance/operations roles.
- These are conceptual records only; no physical schema, migration or application implementation is created by this documentation.


## MVP Final Review and Traceability — Data Model Guardrails

- Keep this document conceptual until a separately approved implementation design maps requirements to physical MySQL/Prisma schema, constraints, indexes and migrations.
- Every implemented data entity/event must trace to an approved decision and backlog acceptance criterion; include organization/record scope, retention, audit and access implications where applicable.
- If a decision changes, assess historical data, financial event immutability, tenant isolation, idempotency, offline synchronization, backup/restore and migration compatibility before proposing a schema change.
- Readiness, launch approval and evidence records described in E15-S07 remain governance concepts; this review does not create physical tables or operational evidence.
