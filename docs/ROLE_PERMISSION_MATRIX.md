# Organization Roles and Permission Matrix

This document defines the proposed MVP authorization baseline for the Rental Management App. It translates the approved product scope into permissions that can guide database design, API policy design and UI navigation.

**Status:** Proposed design for product-owner review. It is not an authorization to implement application code. Permissions should be enforced by the backend; hiding a control in the UI is never sufficient.

## 1. Authorization model

Authorization is evaluated using all of the following dimensions:

1. **Platform scope** — whether the actor has a platform-level support/administration capability.
2. **Organization membership** — whether the actor is an active member of the organization that owns the record.
3. **Organization role** — the role assigned to that user in the active organization. A user's role in another organization has no effect.
4. **Property scope** — for Property Managers and Staff, whether the target property is assigned to the actor (directly or through an approved team assignment).
5. **Record relationship** — for Tenants, whether the record belongs to their own user/tenant identity or is explicitly shared with their lease group.
6. **Record state and workflow** — whether the requested action is valid for the current lifecycle state and any required approval has been satisfied.

Apply **deny by default**. A permission granted in one organization must never grant access to another organization. Organization context must be validated on every API request and every referenced record must be checked against that context.

## 2. Role definitions

| Role | Scope | Intended responsibility |
|---|---|---|
| Platform Super Admin | Platform | Operate the SaaS platform, manage organizations and support cases, and perform tightly audited platform interventions. Not an automatic organization member. |
| Organization Owner | One organization | Full organization-level control, including membership, settings, portfolio and organization ownership-sensitive actions. |
| Organization Admin | One organization | Day-to-day administration of organization users, portfolio and operations. Cannot transfer ownership or perform Owner-exclusive account/organization actions. |
| Property Manager | Assigned properties within one organization | Manage assigned properties, units, tenants, leases and property operations within granted scope. |
| Staff | Explicitly assigned tasks, plus separately granted capabilities | Work only on assigned tasks by default, with minimum task context. Property assignment alone grants no browse or operational permissions. Additional features require explicit, scoped capability grants. |
| Tenant | Own tenant identity, tenancy and explicitly shared lease records | View and manage own portal information, rent/deposit statements, maintenance requests and relevant communications. Never browse the organization's portfolio or other tenants. |

Individual landlords use the Organization Owner role in an organization of type Individual Landlord. No separate authorization model is needed.

## 3. Permission legend

- **Full** — may view, create, update and manage the resource within the stated scope, subject to workflow and sensitive-field restrictions.
- **Manage** — may perform normal operational create/update actions but not destructive, ownership-transfer or organization-wide administrative actions.
- **Assigned** — only for properties/records assigned to the user and only for the specific operational capabilities granted.
- **Own** — only the user's own tenant/account records and explicitly shared records for their active lease.
- **Read** — read-only access within the stated scope.
- **Request** — may submit or respond to their own request; cannot administer the underlying resource.
- **Limited** — restricted fields/actions; sensitive data is masked or unavailable unless separately authorized.
- **No** — no access by default.

A permission must be represented as an action on a resource, not inferred solely from a screen or role name. Suggested action vocabulary: `view`, `create`, `update`, `delete/archive`, `assign`, `approve`, `reject`, `export`, `manage-settings`, and `view-sensitive`.

## 4. Organization-level permissions

| Capability | Platform Super Admin | Owner | Admin | Property Manager | Staff | Tenant |
|---|---|---|---|---|---|---|
| View organization profile/status | Read | Full | Manage | Read | No | No |
| Update organization profile/branding | No* | Full | Manage | No | No | No |
| Manage organization settings | No* | Full | Manage | No | No | No |
| View organization members | Limited** | Full | Full | Read (operational contacts only) | No | No |
| Invite Staff/Property Manager members; resend/revoke those invitations | No* | Full | Manage | No | No | No |
| Invite another Admin / resend or revoke Admin invitation | No* | Full | Request Owner approval | No | No | No |
| Assign/change Staff or Property Manager roles | No* | Full | Manage | No | No | No |
| Assign/change another Admin's role | No* | Full | Request Owner approval | No | No | No |
| Deactivate/reactivate Staff or Property Manager membership | No* | Full | Manage | No | No | No |
| Deactivate/reactivate another Admin membership | No* | Full | Request Owner approval | No | No | No |
| Transfer organization ownership | No | Full | No | No | No | No |
| Delete/close organization | No | Full**** | No | No | No | No |
| Switch active organization | N/A | Yes | Yes | Yes | Yes | Yes |

* Platform intervention is not a normal organization permission. It requires a separately authorized support/administrative action, explicit reason and platform audit record; it must not silently bypass organization controls.

** Platform Super Admin sees only the minimum member information needed for platform administration/support. No default access to private tenant documents or sensitive organization records.

*** Admin may directly manage Staff and Property Manager memberships. Inviting, assigning/changing or deactivating another Admin requires Owner approval; the requesting Admin cannot approve their own request. Admins cannot manage Owner memberships or transfer ownership.

**** Organization closure must be a guarded lifecycle workflow with confirmation, retention/legal checks and audit. It must not hard-delete legally required tenancy/financial history.

## 5. Property and operational permissions

Property Manager access is restricted to assigned properties. Staff have task-only access by default: they see only assigned tasks and the minimum context needed to complete them. Staff access to any broader property or operational feature requires an explicit capability grant scoped to the relevant property and action. Owner and Admin access is organization-wide unless a more restrictive policy is configured.

| Capability | Platform Super Admin | Owner | Admin | Property Manager | Staff | Tenant |
|---|---|---|---|---|---|---|
| View properties/buildings/units | No* | Full | Full | Assigned | Task context only; no browse by default | Own active/past unit only |
| Create/update property, building or unit | No* | Full | Manage | Manage assigned | No | No |
| Archive property/building/unit | No* | Full | Manage (guarded) | No | No | No |
| Manage property owners and ownership details | No* | Full | Manage (sensitive fields limited) | Limited | No | No |
| Manage management agreements/service scope | No* | Full | Manage | Read assigned agreement scope | No | No |
| View unit availability and occupancy | No* | Full | Full | Assigned | No by default; task context only if needed | Own unit status only |
| Reserve a unit / manage listing availability | No* | Full | Manage | Manage assigned | No by default; explicit capability required | No |
| Manage amenities and inventory | No* | Full | Manage | Manage assigned | No by default; explicit capability required | Read tenant-relevant inventory |
| Manage inspections | No* | Full | Manage | Manage assigned | No by default; explicit inspection capability required | Participate/view own reports as shared |
| View final inspection report/findings | No* | Full (authorized) | Full (authorized) | Assigned properties, authorized | No by default; task context only if explicitly shared | Final report and findings relevant to shared lease/unit only; private or individually restricted findings hidden |
| Manage maintenance requests | No* | Full | Manage | Manage assigned | No by default; explicit maintenance capability required | Request and view own/shared lease requests |
| Manage vendors and assignments | No* | Full | Manage | Manage assigned | No by default; task assignment grants no vendor access; explicit scoped capability required for assignment-specific vendor details or records | No |
| Manage property/unit expenses | No* | Full | Manage | Create/update assigned; sensitive cost visibility configurable | No access by default; expense-evidence submission only with explicit scoped capability; no expense amounts or financial screens | No |
| Manage utility meters/readings/bills | No* | Full | Manage | Manage assigned | No by default; explicit utility-reading capability required | View own allocated/tenant-responsible details |
| Manage tasks and calendar | No* | Full | Manage | Manage assigned | View/update assigned tasks only | Own tenant appointments/reminders only |
| Manage enquiries | No* | Full | Manage | Assigned properties/enquiries | No by default; explicit enquiry-follow-up capability required | No access to enquiry pipeline or prospect contact details |
| Create/edit/publish listings | No* | Full | Manage | Assigned properties, subject to publish policy | No | No |
| Export property/operational data | No* | Full | Manage | Assigned data only | No by default | Own portal data only |

## 6. Tenant, lease, rent and deposit permissions

Property Manager rent/deposit amount visibility is organization-configurable. By default, managers receive only the financial detail needed for operational follow-up on assigned properties; full rent/deposit values require an explicit sensitive-financial permission. Apply the same policy to dashboards, lists, detail views, reports, exports, search and notifications. Masking in the UI is not a substitute for server-side field authorization.

Tenant permissions apply to the tenant's own profile and tenancy. Under confirmed D04, each tenant can view the lease/draft, receipts and statements relevant to that tenant, and documents explicitly shared with all lease parties; identity and verification documents uploaded by another tenant remain private to the submitting tenant and authorized reviewers. Under confirmed D09, joint tenants may view the final inspection report and findings relevant to their shared unit/lease only; private conversations, unrelated personal information and findings explicitly restricted to another individual remain hidden. For a shared-rent lease, every tenant party may see the full shared lease-level total due, total paid, outstanding balance and shared payment/allocation history, including the payer's name on each visible transaction. These amounts must be labelled as shared and must not be presented as the tenant's individual contribution. Private payment references and unrelated personal details remain hidden. For split-rent leases, a tenant sees payer identity only on their own visible transactions, alongside the aggregate lease progress allowed by D02. This does not grant access to another tenant's private identity documents, contact details, private profile fields or private conversations.

| Capability | Platform Super Admin | Owner | Admin | Property Manager | Staff | Tenant |
|---|---|---|---|---|---|---|
| Create/manage tenant records | No* | Full | Manage | Manage assigned | Limited create/update if delegated | No |
| Invite tenant / link account | No* | Full | Manage | Manage assigned | No | Accept own invitation |
| View tenant profile | No* | Full | Full | Assigned | Limited to assigned operational fields | Own |
| View identity/verification documents | No* | Full (authorized) | Limited/authorized | Assigned, if verification responsibility granted | No by default | Own uploaded documents |
| Review/verify/reject tenant | No* | Full | Manage | Assigned if granted | No | Submit/respond only |
| Create/update lease and terms | No* | Full | Manage | Assigned | No | Read own lease; propose correction/request |
| Terminate/renew lease | No* | Full | Manage (approval policy may apply) | Request/initiate assigned; approval as configured | No | Request/acknowledge |
| Generate/view/download draft agreement | No* | Full | Manage | Assigned | No | Read/download own shared draft |
| Digital approval/signing | Deferred post-MVP | Deferred | Deferred | Deferred | Deferred | Deferred |
| Configure rent schedule / rent increase | No* | Full | Manage | Assigned; approval policy may apply | No | Read own schedule |
| Generate rent due records | No* | Full | Manage | Assigned if granted | No | No |
| Record rent payment received (manual recordkeeping) | No* | Full | Manage | Assigned if granted | Submit for review only if delegated | View own/shared lease statement; submit evidence if enabled |
| Edit/void/correct payment record | No* | Full with audit | Manage with audit/approval policy | Request correction; direct edit only if specifically granted | No | Request correction |
| View rent balance/history | No* | Full | Full | Assigned; amounts limited by organization-configured financial visibility unless explicit sensitive-financial permission is granted | No by default; explicit financial capability required | Own responsibility/transactions plus aggregate lease progress for split rent; full shared lease balance/history for shared rent |
| Manage deposit collection/refund/deduction | No* | Full | Manage (approval policy may apply) | Assigned; amounts/details limited by organization-configured financial visibility unless explicit sensitive-financial permission is granted; refund/deduction may require approval | Submit evidence only if delegated | View own/shared deposit statement; raise query |
| View deposit documents/receipts | No* | Full | Full | Assigned | No by default; explicit document capability required | Relevant receipts/statements for own tenancy plus documents explicitly shared with all lease parties |

Payment records in MVP are manual records only. These permissions do not imply payment gateway, automatic debit or custody of funds.

## 7. Documents, communication and support

| Capability | Platform Super Admin | Owner | Admin | Property Manager | Staff | Tenant |
|---|---|---|---|---|---|---|
| Upload organization/property documents | No* | Full | Manage | Assigned | No by default; explicit upload capability required | No |
| View/download organization documents | No* | Full | Full | Assigned | No by default; only explicitly shared documents when authorized | No |
| View/download lease or tenancy documents | No* | Full (authorized) | Full (authorized) | Assigned | Explicitly shared only | Own lease/draft, relevant receipts/statements and explicitly shared lease-party documents |
| View/download identity documents | No* | Authorized | Authorized | Only if verification duty granted | No by default | Own uploaded documents only; never another tenant's |
| Delete/archive documents | No* | Full with retention safeguards | Manage with safeguards | No by default | No | No |
| Manage announcements | No* | Full | Manage | Assigned properties if delegated | No | No |
| Send direct messages to tenants | No* | Full | Full | Assigned tenants | No by default; explicit conversation capability required | Own conversations |
| View organization activity feed | No* | Full | Full | Assigned/operational events | No by default; task-related events only when needed | Own relevant events only |
| View detailed security audit logs | Platform audit only, controlled | Full | Authorized read | No by default | No | Own security history only |
| Create support ticket | Platform support | Yes | Yes | Yes | Yes | Yes |
| View support tickets | Platform support, authorized | Organization tickets | Organization tickets | Own/authorized relevant tickets | Own tickets | Own tickets |
| Assign support tickets / internal notes | Platform support role only | No | No | No | No | No |
| View internal support notes | Platform support role only | No | No | No | No | No |

Document access is independently authorized by document category, organization, property, tenancy relationship and sharing status. Under D04, a tenant's default document set is their lease/draft, relevant receipts/statements and explicitly shared lease-party documents. Being able to view a tenant record or share a lease does not automatically grant access to another tenant's identity or verification documents.

## 8. Platform Super Admin permissions

Platform Super Admin is a platform-level role, not an organization role. It may:
- Register, view and manage organization lifecycle (activate, suspend, deactivate) and platform-level usage/registration information.
- Manage platform-wide configuration and view system health/background-job status.
- Access and assign support tickets and add internal support notes.
- Review reported public listings and moderate them with a recorded reason.
- Perform a narrowly scoped, exceptional support intervention only when authorized, time-bound where practical, reason-coded and audited.

It does **not** automatically grant:
- Access to private tenant identity documents, lease documents or organization financial records.
- Membership in every organization.
- Ability to change an organization's roles, owner or business data as if it were its Owner.
- Ability to bypass access checks without a separately recorded break-glass workflow.

## 9. Property scope and delegation rules

1. Owner and Admin permissions normally cover all properties in their organization.
2. Property Manager permissions are limited to explicitly assigned properties. A manager can be assigned to multiple properties.
3. Staff can access only explicitly assigned tasks by default, with minimum task context. Property assignment alone grants no broader access; every additional operational capability must be explicitly granted and scoped to properties/actions.
4. Assignment changes take effect immediately for subsequent requests. Cached/mobile data must be revalidated during sync.
5. A user may hold different roles in different organizations; evaluate the active organization membership on every request.
6. A user may be both a landlord/Owner in one organization and a tenant in another. These contexts must remain separate.
7. A tenant's access is based on the tenant-account link and lease-party relationship, not on their email address alone.
8. Joint tenants on a shared-rent lease receive the full shared lease balance and shared payment/allocation history, including payer names on visible shared transactions; private payment references remain hidden. For split-rent leases, each tenant sees their own responsibility, transactions (with payer identity) and outstanding balance plus aggregate lease-level total due, paid and outstanding; other tenants' individual transactions and payment details remain hidden. Private documents, profile fields, contact details and one-to-one conversations remain private.
9. Guarantors and occupants do not receive tenant portal access unless a separate explicit access relationship is later approved.
10. No role may access records from another organization by guessing identifiers or changing request parameters.

## 10. Approval-sensitive actions

The following actions should be configurable in the organization approval workflow and should have an immutable audit trail. For expenses, rent corrections and deposit refunds, each organization defines approval requirements by operation, amount threshold and approver. Owner/Admin bypass is valid only when explicitly enabled by that organization's policy; the bypass actor, reason and governing rule must be recorded.

| Action | Default policy recommendation |
|---|---|
| Create organization / initial Owner assignment | Platform registration or assisted onboarding workflow |
| Transfer organization ownership | Owner-only, explicit confirmation and security re-authentication |
| Change organization Owner/Admin roles | Owner-only; notify affected parties |
| Create or materially change lease terms | Owner/Admin authority; organization may require second approval |
| Terminate or renew lease | Owner/Admin authority; configurable approval |
| Change rent amount / scheduled increase | Owner/Admin authority; configurable approval |
| Correct/void rent payment record | Organization-configured approval by operation, amount threshold and approver; correction reason required |
| Record deposit deduction/refund | Organization-configured approval by operation, amount threshold and approver; reason/evidence required as applicable |
| Approve expenses | Organization-configured approval by operation, amount threshold and approver |
| Publish listing | Direct publish or configured organization approval |
| Suspend organization / platform intervention | Platform Super Admin workflow with reason and platform audit |

Listing publication follows confirmed D17. Each organization configures either direct publishing or approval-based publishing and designates the eligible approver role(s) or user(s). In direct-publish mode, only members with the listing-publish permission may publish; in approval-based mode, publication remains blocked in Pending Approval until an authorized organization approver approves it. Record submitter, approver, decision, timestamps, comments/rejection reason and resubmission history. Platform Super Admin moderation is a separate platform-level authority for reported public listings; it may review, unpublish or require correction with a recorded reason regardless of the organization's publication setting. This moderation authority does not grant routine access to private tenant or organization records.

The matrix defines who may initiate or approve; it does not prescribe legal or financial policy. Approval requirements for expenses, rent corrections and deposit refunds are organization-configurable by operation, amount threshold and approver. Owner/Admin bypasses require explicit policy permission and immutable audit evidence. Numeric defaults remain unresolved under D11 and must not be assumed.

Enquiry contact details (including prospect phone numbers and email addresses) are visible only to organization members explicitly assigned to or otherwise authorized for the specific enquiry. Organization membership alone does not grant access; Staff require an explicit enquiry-follow-up capability, scoped to the relevant enquiry/property and actions. Tenant users cannot access enquiry records or prospect contact details. Enforce these restrictions in list/detail APIs, search, notifications, exports, attachments and mobile/offline data.\n\n## 11. Sensitive data and audit requirements

- Apply field-level restrictions to identity documents, private contact details, owner personal information, financial details and internal support notes.
- Log role/membership changes, property assignments, sensitive document access, exports, lease changes, rent/deposit corrections, approvals, moderation and platform interventions.
- Audit records include actor, active organization, role/permission context, target resource, action, timestamp, outcome and relevant before/after values. Capture source/IP where appropriate and lawful.
- Do not expose sensitive fields in search results, notifications, logs, exports or mobile offline cache unless the recipient has the relevant permission.
- Tenant data export is restricted to the tenant's own data; organization export requires Owner/Admin authorization and is audited.
- Deactivation revokes access but does not delete the global user identity or historical business records.

## 12. Recommended implementation representation (design guidance only)

The authorization design should support:
- Global user identity.
- Organization membership with status and organization-specific role assignment.
- Role/permission definitions and resource-action grants.
- Property assignment for managers.
- Staff capability delegation (property + capability/action).
- Tenant-to-user link and lease-party relationship.
- Explicit document sharing/category access.
- Optional organization-specific overrides/custom roles in a later phase.

For MVP, begin with the six agreed built-in roles and a centralized policy layer. Avoid hard-coding permission checks throughout UI components or scattering role-name conditionals across services. The database design should allow permission grants to evolve without changing the global user identity model.

This is a logical model recommendation, not a final physical schema. Table names, keys, uniqueness constraints and Prisma models belong in the database design document.

## 13. Open decisions for product-owner confirmation

1. Should Organization Admin be allowed to manage all non-Owner roles, or should selected sensitive roles/actions remain Owner-only? This matrix proposes Owner-only control over Owner/Admin elevation and ownership transfer.
2. Which financial actions require a second approver, and what default thresholds should apply to expenses, rent corrections and deposit refunds?
3. D05 is confirmed: Property Manager rent/deposit amount visibility is organization-configurable; full sensitive amounts require explicit permission and remain scoped to assigned properties.
4. Which Staff capabilities should be enabled by default, versus always requiring explicit delegation? This matrix proposes explicit delegation.
5. D01–D03 are confirmed: shared-rent tenants see the full shared lease balance/history with payer names on visible shared transactions; split-rent tenants see their own transactions (including payer identity) plus aggregate lease progress, not other tenants' individual transactions. Private payment references remain hidden.
6. D04 is confirmed: tenants see their lease/draft, relevant receipts/statements and explicitly shared lease-party documents; identity and verification documents remain private.

Until these decisions are confirmed, treat the proposed defaults as conservative design guidance and do not infer broader access.

## 14. Definition of done for authorization

- Every protected API operation has a named resource/action policy.
- Organization membership, active state and organization scope are checked server-side.
- Property assignments and staff delegations are checked server-side.
- Tenant ownership/lease-party relationship is checked server-side.
- Denied access is the default for missing/ambiguous policy.
- Cross-organization identifier substitution tests prove isolation.
- Sensitive-field and document-category access are tested independently from record access.
- Role changes, assignment changes, approvals and privileged interventions are audited.
- Web and mobile navigation reflect permissions but do not replace backend authorization.
- Tests cover users with multiple organizations and different roles in each, including Owner in one organization and Tenant in another.

## 15. Scope boundary

This document is planning documentation only. It does not create application code, database migrations, API endpoints or UI screens. Implementation requires detailed design review and explicit project-owner approval.

## Lease lifecycle permission clarifications (D130–D137)

- Lease-party access is based on an explicit relationship. Legal tenants receive their own lease-party portal scope; guarantors and occupants do not receive tenant portal access by default. Primary-contact designation does not grant broader data or financial permissions.
- Creating, activating, renewing, materially amending, terminating, reopening or discarding a lease are distinct actions. Enforce each action server-side and apply organization-configured approvals where applicable.
- Only authorized users may view or regenerate draft agreements and template versions. Regeneration is an explicit action and must preserve prior generated versions.
- Move-in/out checklist completion permissions are scoped to the assigned step and relevant individual/unit record; completing a checklist does not grant lease lifecycle authority.
- Rent schedule changes and corrections to generated dues require explicit financial permissions, reasons and applicable configured approvals. Schedule editing does not grant payment-record correction/refund rights.
- Lease overlap checks and rent due generation are backend integrity controls, not client permissions; all clients must receive consistent safe conflict/error results.
- Expiry reminders do not grant authority to renew, extend, terminate or close a lease.


## Lease financial decision permissions (D138–D142)

- Only users with lease-term/schedule permissions may create custom schedules or rent-increase versions; require effective date, reason and applicable organization approval. Existing generated dues cannot be silently rewritten.
- Split-rent responsibility changes, credit adjustments and transfers require explicit financial permission, reason and audit history. No cross-tenant credit transfer is automatic.
- Late-fee rules can be configured only by authorized Owner/Admin roles or explicitly delegated roles. Fee waivers/corrections require the relevant financial permission and configured approval.
- Deposit contribution corrections and non-proportional refund/deduction allocations require explicit financial permission, reason/evidence and applicable approval. Tenant users see only their permitted deposit contribution/statement details under the established joint-lease privacy rules.
- Client-side visibility is not authority: enforce all calculations, allocations, approvals and corrections server-side.


## Manual payment capture permissions — confirmed defaults (D143–D157)

- Payment recording is a distinct financial permission; property assignment or general task access alone does not grant it.
- Only Owner/Admin and explicitly delegated finance-capable users may record received payments, subject to organization policy and assigned-property scope. Staff remain denied by default.
- Payment history, receipt download, allocation status and payer/reference fields are independently permission-checked. Tenant access follows D01–D04 and does not expose other split-rent tenants' individual rows or private references.
- Payment correction, reversal, refund, chargeback, cheque-clearance and reconciliation privileges are not granted by payment-recording permission; their authority and approval workflow remain pending product-owner decisions.
- Enforce organization scope, amount/field visibility and actor audit server-side for web, mobile, exports and APIs.


## Rent allocation and statement permissions (D158–D172)
- Payment recording does not itself grant authority to allocate, apply credits, clear cheques, reverse, refund, charge back or reconcile; each action requires its own explicit financial capability and organization/property scope.
- FIFO allocation is a server-side financial rule, not a client-selected override. Any exception/correction requires separately authorized workflow and audit.
- Only authorized finance users may apply unapplied credits, clear cheques, post correction/reversal/refund/chargeback events or mark reconciliation status, subject to D10–D11 approval rules.
- Organization users may view/export statements only within their financial visibility and assigned-property scope. CSV exports are restricted to authorized organization users and audited.
- Tenants may view/download only their permitted lease/party statements. Shared-rent visibility follows D01–D03; split-rent statements exclude other tenants' individual transactions and private references while retaining allowed aggregate lease progress.
- A dispute flag does not grant permission to alter balances or waive obligations. Enforce all financial actions and field-level visibility server-side across clients and exports.
## Rent collection permission addendum — D173–D177

- **Opening balances and imports (D173):** restrict opening-balance entry and historical financial imports to explicitly authorized finance roles. Owner/Admin retain oversight; imported batches require preview and explicit commit. Access to imported rows and evidence follows the same organization/property/lease scope as live financial records.
- **Waivers/write-offs (D174):** require a specific financial-adjustment capability. Approval is governed by D10–D11; requester/approver separation applies whenever the configured policy requires it. Every decision and override is audited.
- **Tenant disputes (D175):** tenants may create and view disputes only for their own visible due/payment records, subject to D01–D04. Only authorized finance users may view/respond to internal case details and record outcomes. Internal notes/evidence restricted to staff must not be exposed to tenants.
- **Statements (D176):** tenants may generate/download only their permitted statements; organization users require the relevant financial-read/export permissions and property/lease scope. CSV/export restrictions from D168 remain.
- **Backdating (D177):** only authorized finance users may use the configured backdating window. Exceptional dates outside the window require Owner/Admin authorization, reason and applicable approval; audit actor, policy and timestamps.

No permission is implied by property assignment alone. Enforce all controls server-side and consistently across UI, APIs, search, notifications and exports.

## Rent reminder and backdating permissions — D178–D181

- Only Owner/Admin can configure organization backdating and reminder policies. Authorized finance users may enter backdated dates within policy; exceptions outside the window require Owner/Admin authorization, reason and applicable approval.
- Tenant reminder recipient resolution follows D01–D04: shared-rent notices are visible to all lease parties; split-rent notices expose only each recipient's own responsibility. No tenant receives another split-rent tenant's details.
- Aggregate overdue notifications and internal follow-up tasks are visible only to finance-authorized organization members within their property/lease scope. Staff receive no financial access merely because a task is assigned.
- Enforce recipient resolution and destination authorization server-side across in-app, email, push, task lists and exports. Internal task notes/details are never tenant-visible.

## Payment notifications and follow-up permissions — D182–D185

- Payment receipt notifications follow D01–D04: shared-rent parties receive shared-lease payment information; split-rent tenants receive only their own payment/receipt information. Receipt access is reauthorized when opened.
- Only authorized finance users may view aggregate payment/overdue information. Pending cheque state must be preserved in all tenant-facing views and messages.
- Overdue tasks are assigned only to an authorized designated property finance/manager user or the authorized organization finance queue. Only users with the appropriate scoped task/finance permission may view or reassign; all changes are audited.
- Dispute status and response details follow tenant visibility rules; internal notes and restricted evidence remain staff-only. Server-side authorization applies to notifications, tasks, receipts, exports and APIs.

### Rent collection permissions (D186–D189)
- D186: Owner/Admin receive the 7-day-overdue escalation; finance users retain existing operational notifications. Apply organization membership and notification authorization checks.
- D187: tenants may upload optional payment evidence only for their own permitted due/payment claim; authorized finance reviewers may inspect it. Upload does not confer payment-recording authority.
- D188: payment confirmation, cheque clearance, credit application, refunds and reversals require explicit scoped finance capability. Tenant roles cannot create or mutate payment, allocation, credit, refund or cheque-clearance ledger records.
- D189: tenants may access/download receipts only within their D01–D04 visibility scope, after authentication and current authorization checks. No public receipt access.

### Payment evidence permissions (D190–D193)
- Tenants may upload evidence only against their own permitted due/payment claim and view their own submission/review history.
- Authorized scoped finance reviewers may inspect evidence and set Accepted, Rejected or More Information Required with a reason. Acceptance is not authority to create a payment unless the user separately has the D188 payment-recording capability.
- Only explicitly authorized roles may access, export or delete retained evidence; apply organization/tenant scope, legal retention and audit requirements.
- Evidence status notifications go only to the submitting tenant, and detailed status/reason/file access requires authenticated, current authorization.

### Financial audit and export permissions (D194–D197)
- D194: only explicitly authorized roles may view financial audit history; ordinary users cannot modify/delete audit events. Access itself should be restricted and auditable.
- D195: CSV payment/allocation exports are finance-capability restricted and must enforce organization, property/assignment, shared/split responsibility and field-level access rules.
- D196: export audit records are available only to authorized audit/administrative roles; exported files are private and do not bypass tenant visibility restrictions.
- D197: failed-operation diagnostics are restricted to authorized operational/security reviewers. They must not expose credentials, secrets, unrelated tenant data or create ledger authority.

## Financial reporting permissions — D198–D201

- D198: Rent collection summaries are available only to roles with the relevant scoped finance/report permission. Tenant views, if provided, are restricted to their D01–D04 permitted lease/responsibility data; no organization-wide aggregate exposure to tenants.
- D199: Property/building/unit reports require access to the relevant property and report capability. Assignment alone does not grant financial access; both property scope and finance/report capability are required.
- D200: Aging details and amounts are finance-restricted and scoped to authorized properties/leases. Tenant-facing views may show only the tenant's own permitted outstanding dues and must not reveal other split-rent tenants.
- D201: PDF/CSV export requires explicit report-export permission in addition to access to the underlying report. Exports must preserve row-, field-, organization-, property- and responsibility-level restrictions and be logged under D196.
- Enforce every rule server-side for dashboards, report APIs, background generation, cached results and file downloads. Export permission must never grant access to otherwise restricted source records.

## Financial report date semantics and drill-down permissions — D202–D205

- D202–D204: Report access does not grant ledger mutation rights. Only authorized finance roles may see collection dates, outstanding/aging details, correction history or report snapshots within their organization/property scope.
- D205: Drill-down access must be at least as restrictive as the originating metric. Recheck organization membership, property assignment, finance/report capability, field permissions and D01–D04 shared/split tenant visibility for every underlying record.
- Tenants may drill down only into their own permitted dues/payments/allocations and shared-lease information allowed by D01–D04; never expose other split-rent tenants' individual data.
- Report snapshot and export retrieval requires authenticated access and the same scope checks; cached aggregates must not bypass current authorization.

## Financial report and snapshot access auditing — D206–D209

- Report and snapshot viewing remains subject to the user's current organization, property assignment, finance/report capability and D01–D04 data visibility. Possession of a report link or snapshot identifier grants no access.
- D209: Record sensitive report/snapshot access for accountability. Only designated Owner/Admin or explicitly authorized audit/finance roles may inspect access-audit history; ordinary report viewers cannot alter or erase it.
- Export permissions and export audit requirements remain separate. Viewing a report does not grant export rights, and export rights do not bypass current report/snapshot authorization.
- D206–D208: Users see only currency-specific totals and the data-completeness state permitted by their scope; unavailable source data must not be shown as zero.

## Saved report views, templates and secure sharing — D210–D213

- D210: A user may create, update and delete their own personal saved report views. Other users cannot view or manage those personal configurations unless a later explicit sharing capability is approved.
- D211: Only authorized organization Owners/Admins may create, edit and publish organization report templates. Members may use published templates only when they independently have permission to access the report and all underlying data.
- Saved views and templates never grant access to a report, financial record, property or tenant. Recheck organization membership, report capability, property assignment and D01–D04 visibility whenever a report is run.
- D212: No public or unauthenticated report/snapshot sharing. Authenticated recipients must pass current access checks; possession of a URL or identifier is insufficient.
- D213: Scheduled reports and automated email delivery are outside MVP. Manual exports remain governed by existing export permissions and audit requirements.

## Saved-view limits, template governance and snapshot retention — D214–D217

- D214: The 20-view limit applies per user per organization. Users may manage only their own personal views; organization administrators cannot use the limit to inspect private saved-view contents unless separately authorized by an explicit support/audit policy.
- D215: Only authorized Owners/Admins may edit, unpublish or retire organization templates. Record actor/time and preserve version history; template administration does not grant report-data access.
- D216: All saved-view filters are revalidated against current permissions. Users must correct unavailable filters before running the view; no role may use a saved configuration to access data outside its current scope.
- D217: Only explicitly authorized Owners/Admins or designated records/audit administrators may configure retention or approve snapshot deletion, subject to legal obligations and holds. Retention changes and deletions must be audited; ordinary report viewers cannot erase snapshots.

## Report field permissions, saved-view ownership and audit protection — D218–D221

- D218: Report visibility is subject to field-level and row-level permissions in addition to organization/property/report access. Aggregates and drill-downs must not disclose restricted tenant details indirectly. UI hiding alone is insufficient; API, export and snapshot paths enforce the same rules.
- D219: Only the creator can view or manage a personal saved report view. Published organization templates are available to authorized organization members, but template access does not grant access to report data.
- D220: Only authorized Owners/Admins may retire organization templates. Preserve referenced template identities and history; retirement prevents future use but does not erase prior reports/snapshots.
- D221: Ordinary organization users cannot edit or delete report-access or export audit events. Audit administrators may inspect them under explicit permission; exceptional corrections are separately authorized and append-only.

## Report filters, exports, accessibility and data minimization — D222–D235

- D222/D223: Date presets and remembered filters are user preferences only. They grant no additional access and are scoped to the user's organization/report.
- D224/D227: Pagination and sorting return only records the user is currently authorized to view; changing page or sort cannot bypass scope checks.
- D226: Each standard report is available only to roles with the relevant report capability and underlying property/financial/operational access. No custom report builder permission is included in MVP.
- D228/D230: PDF/CSV exports require explicit export permission and repeat current field/row-level authorization at generation time. Export content cannot exceed the user's permitted on-screen scope.
- D231: Snapshot retrieval requires current authorization even if the snapshot was generated earlier by a different user.
- D233: CSV safe encoding is applied consistently for every authorized exporter.
- D234: Accessibility features are available without changing access rights; keyboard or assistive-technology use does not bypass authorization.
- D235: Expose only fields required for the report and permitted by the user's role, assignment and D01–D04 visibility.


## Data import authorization — D237 and D246–D247

- Import capability is separate from ordinary create/edit permissions. Organization Owner/Admin may import by default; other roles require an explicit organization-scoped import grant for the relevant entity types and property scope.
- Import authorization is checked when uploading, previewing, committing, checking status and downloading error reports. Recheck current membership, role, property assignment and field-level permissions at commit time.
- A user may update a matched record only if they also have permission to edit that entity and the selected fields. Sensitive lease, financial, identity and verification fields require their normal specialized permissions and approval rules.
- Import history and row-level errors are visible only to the initiating user and authorized organization administrators/import managers; error reports must not reveal restricted fields or records.
- Platform support personnel do not receive routine access to organization import contents; any exceptional support access must be explicitly authorized and audited.
- Tenant users and public visitors cannot initiate or inspect organization imports.


## Bulk operations and export authorization — D250–D264
- Bulk capability is operation-specific and separate from ordinary single-record permissions. Owner/Admin may administer bulk operations within their organization; other roles require explicit scoped grants for the relevant operation and property/record scope.
- Authorization is rechecked for every target at execution time. If one target is inaccessible, skip it with a safe reason; never widen scope or expose restricted record details in previews, progress or error reports.
- Invitation, rent-schedule generation, notification dispatch and document-upload permissions remain distinct. Existing approval policies, tenant responsibility visibility, notification preferences and document privacy apply unchanged.
- Export permission is separate from view permission. Recheck row/field permissions and selected scope at generation and retrieval; tenant users cannot initiate organization-wide exports.
- Only authorized users may inspect job details, item-level outcomes, audit metadata or retrieve generated files. Platform support has no routine access to organization bulk-job contents; exceptional access requires explicit authorization and audit.


## Support ticket permissions — D265–D281
- Ticket visibility is determined by explicit ticket scope, not merely by requester membership. Personal/account tickets: requester and authorized platform support only. Organization-linked tickets: requester, authorized platform support, and permitted members of the explicitly linked organization/property.
- Organization Owner/Admin access is limited to tickets explicitly linked to their organization/property. It does not include personal tickets raised by organization members or tickets linked to another organization.
- Support staff access tickets assigned to them or in queues for which they have explicit support authorization. Platform Super Admin/support leads may manage queues and assignments. Support access does not grant general access to private tenant/property records.
- Requesters may create tickets, view their own tickets, reply and attach files. Organization admins may add customer-visible replies to tickets they are authorized to view. Only support staff control operational priority, assignment and status.
- Internal notes and their attachments are support-only; never expose through customer APIs, notifications, search, exports or organization views. Enforce separation server-side, not only in UI.
- Recheck authorization for ticket list/detail, comments, attachments, notifications and downloads. Audit access to sensitive/private tickets and all privileged changes.


## Help Centre permissions — D282–D297
- Published public Help Centre articles are readable without granting access to any application feature or private organization data. Authenticated/role-specific instructions may require sign-in; all destination features enforce their normal permissions independently.
- Only authorized platform Help Centre administrators/support leads may create, edit, review, publish, unpublish or archive global articles. Organization Owners/Admins cannot publish or modify global Help Centre content in MVP.
- Separate article authoring from publication authority; publishing requires an authorized reviewer/publisher. Maintain actor, language version, version history and publication audit.
- Analytics and search diagnostics are restricted to authorized platform administrators and aggregated/minimized; never expose one organization's usage or searches to another organization.
- Contact Support opens the existing ticket flow and inherits all ticket visibility, attachment and participant permissions. Article context is included only after user confirmation; it does not grant ticket access.


## Privacy and data protection permissions — D298–D316
- Default to no access. Enforce organization, property, record, field and tenant-responsibility scope server-side on all views, search, notifications, exports, attachments, offline payloads and administrative actions.
- Users may access/correct permitted profile information and submit privacy requests about their own data. Identity verification is required before disclosure or fulfillment; a user cannot request access to another tenant's or organization's confidential data.
- Organization Owners/Admins may review organization-controlled data requests only within their legal/operational authority and organization scope. They cannot access personal account tickets, other organizations' data or platform-only security records by virtue of role.
- Designated platform privacy/support administrators manage platform-level requests and cross-system fulfillment with least privilege. Sensitive access, exports, retention changes, deletion/anonymization and legal-hold overrides require explicit capability, reason and audit.
- Financial, lease, tenancy, audit, dispute and legally required records cannot be deleted by ordinary users or through generic account deletion. Preserve required records and anonymize eligible personal identifiers only through authorized workflows.
- Export permission is separate from read permission. Reauthorize at generation and retrieval; exclude third-party, internal-only and security-sensitive fields.
- Restrict processor administration, logs, backups and incident evidence to designated operational/security roles. Audit privileged access; never expose credentials, tokens, OTPs or private note content.


## Backup and Recovery permissions
- Only designated platform operations/security personnel and narrowly scoped service identities may create, inspect, download, expire/delete or restore backup artifacts; ordinary organization roles and tenants have no direct backup access.
- Require least privilege, separate backup credentials/accounts/projects where supported, audited privileged actions and explicit authorization for production restore/cutover.
- Restore validation must re-enforce organization/tenant isolation and D309 privacy deletion/anonymization before user access resumes.


## Offline Mobile permissions
- Offline cache contains only fields and records the server authorized for the signed-in user and assigned scope at the last successful sync; local cache is not an independent grant of access.
- Offline write queue is limited to approved maintenance, inspection and operational task actions. The server rechecks current user, organization, assignment, record access and business rules at sync time.
- Financial mutations, lease lifecycle changes, user/role administration, privacy actions and sensitive exports require online authorization and are never queued.
- If permission is revoked, block sync and clear affected cached records when connectivity returns; preserve a safe blocked-draft status without exposing revoked data.


## Application security and access protection — role implications (D351–D368)

- All roles are deny-by-default; role membership alone never bypasses organization, property assignment, record relationship, field-level or task-capability checks.
- Organization Owners may configure organization MFA requirements for privileged roles and manage only security settings within their existing authority. Admins cannot weaken Owner-controlled or platform-enforced requirements.
- Platform Super Admin/platform administrative accounts must use MFA. Platform privilege is separate from organization membership and is audited.
- High-risk account/security changes and privileged membership/security actions require recent authentication or MFA step-up where configured; existing approval rules (D10–D11) still apply.
- Users may revoke their current session by logout. Password reset or confirmed compromise revokes all active sessions; users cannot use recovery to bypass MFA or role approvals.
- Security/audit logs are restricted to designated platform/security operators and authorized organization roles for their own organization; ordinary users cannot edit or delete them.
- File upload does not grant access to the resulting object. Every preview/download requires current record and field authorization; temporary URLs are short-lived and object-scoped.
- Offline data remains limited by D335–D348. Server revalidates current permissions during sync; local unlock does not grant server access.
- No role may supply an organization/property/tenant identifier to obtain access outside their authenticated scope. All APIs, search, reports, exports, notifications and background tasks enforce the same boundary.

## Monitoring and operational observability — access rules (D369–D386)

- Detailed platform logs, traces, metrics dashboards, exception records, dependency health and alert-management controls are restricted to authorized platform operations/engineering personnel.
- Organization Owners/Admins and property roles do not receive platform-wide telemetry or another organization's operational data. Any future organization-scoped operational status must be explicitly scoped and sanitized.
- Security and privacy audit access remains governed by D313–D316 and D364; observability access does not grant access to underlying tenant, lease, payment, document or support records.
- Operators may acknowledge, assign and resolve alerts according to operational responsibility; alert acknowledgement does not authorize business-record access or financial/tenant actions.
- Access to observability consoles, sensitive diagnostic details, alert configuration and retention changes is itself restricted and auditable.
- Never expose raw credentials, tokens, OTPs, private file contents, full request payloads or unnecessary personal/financial details in logs, dashboards, traces or alerts.

## Deployment and Release Access

- Contributors with repository permissions create feature branches and PRs; protected-base review and required checks apply. No direct base-branch deployment workflow.
- Staging deployment is limited to authorized release operators and uses staging-only credentials/integrations.
- Production deployment requires explicit approval by designated release approvers and execution by a least-privilege deployment identity/operator. Development access grants no production deploy or secret-read permission.
- Secret-store access is environment-scoped and limited to designated operators/services. Build jobs receive only minimum credentials; contributors and client apps never receive production secrets.
- Database migration execution is restricted to authorized deployment operators/service identities. Destructive migration or recovery requires documented review and explicit production authorization; restore/cutover follows D326.
- Mobile signing keys, store credentials and release permissions are restricted to designated mobile release custodians; store access is separate from general repository access.
- Feature-flag administration is restricted, audited and cannot grant data permissions or bypass business approvals.
- Deployment records and sensitive operational details are restricted to authorized engineering/operations roles. Organization users and tenants receive no platform deployment-console access.

## Production Readiness and Launch Governance Access

- Production readiness checklist evidence and exception records are visible only to authorized release/governance owners; each verifier can attest only to checks within their assigned responsibility.
- Product/business owner approves product scope and business acceptance; engineering/operations owner verifies deployment, migration, capacity and recovery evidence; security/privacy owner verifies relevant controls and risk disposition; support owner verifies support routing, training and customer communications.
- Only designated release authority can record final Go/No-Go after required cross-functional sign-offs. No individual technical operator may waive another accountable function's required approval.
- Production credentials, infrastructure consoles, backup artifacts, signing keys and sensitive test evidence remain restricted to least-privilege designated operators/custodians; checklist visibility does not grant operational access.
- Support staff access customer tickets only under D265–D281; launch coordination does not grant general tenant/property/financial record access.
- Pilot cohort enrollment and rollout expansion are controlled by authorized product/release owners; public access or self-registration remains governed by existing product scope and is not implicitly enabled by launch approval.
- Residual-risk exceptions require a named authorized approver, documented rationale, mitigation, expiry and follow-up; critical data isolation, financial integrity, security compromise or recovery blockers cannot be accepted as routine exceptions.
- Launch sign-off, evidence access, exception changes, rollout expansion, stop/rollback decisions and retrospective actions are recorded and auditable.


## MVP Final Review and Traceability

- Apply the approved decision register as the source for product behavior; this matrix remains authoritative for role, organization, property, record and field access constraints.
- A backlog story cannot weaken a permission rule by omission. Any conflict is blocked until reconciled with the approved decision and the more restrictive privacy/authorization boundary.
- Review access implications for every scope change, including list/search, reports, exports, notifications, attachments, offline cache/sync, support and operational evidence.
- Documentation review or launch checklist visibility does not grant production credentials, platform-console access, tenant data access or approval authority.
