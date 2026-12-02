# Security, Privacy, Operations and Quality Requirements

## Organization and record isolation
- Every organization-owned entity must be scoped to its organization.
- Validate active organization membership and permissions on every API request; do not trust client-supplied organization identifiers alone.
- Users may have different roles in different organizations. Switching organization must update context safely without leaking previous-organization data.
- Property assignment further restricts Property Manager and Staff access.
- Tenants can access only their own account and tenancy plus records explicitly shared with their lease.
- Platform Super Admin access to private tenant documents or sensitive organization data is not automatic. Exceptional access requires explicit authorization and an audit record.

## Authentication and account security
- Support email/mobile login, account verification, secure password recovery and access/refresh token lifecycle.
- Provide active session/device visibility, individual/all-session logout, revocation after password change or suspected compromise, login history, suspicious-login alerts and temporary failed-login protection.
- MFA configuration:
  - `MFA_ENABLED`: master switch.
  - `MFA_EMAIL_ENABLED`: email OTP channel.
  - `MFA_MOBILE_ENABLED`: mobile OTP channel.
  - Master OFF disables all MFA. Master ON enables each channel according to its own flag. Both channel flags OFF means MFA is not used.
- Security-critical account notifications cannot be disabled by user preferences.

## Authorization and audit
- Apply least privilege and deny-by-default access.
- Record actor, organization, target record, action, timestamp and relevant before/after values for security-sensitive and business-critical changes; include source/IP where appropriate.
- Audit login/security, property/unit/tenant, lease, rent/deposit, maintenance, document, membership and role changes.
- Normal users must not edit or delete audit history. Restrict viewing to authorized roles.
- Approval workflows must record requester, approver, status, comments/reasons and timestamps. Any permitted Owner/Admin bypass must be auditable.

## Privacy and retention
- Support user/tenant data export, account deactivation and deletion requests, organization export, configurable retention, masking and consent/policy acceptance records.
- Deleting an account must not erase legally necessary lease/payment history. Retain required records and minimize/anonymize personal data where lawful.
- Restrict sensitive identity/address documents to authorized reviewers and parties.
- Public listings must not reveal tenant or owner personal data. Public address visibility is configurable.
- Enquiry visibility and retention must respect the responsible organization, role permissions and property management agreement.
- Public enquiry visitors may submit a separate personal-data deletion request through the verified secure request link. The responsible organization reviews identity, scope and applicable retention obligations; eligible personal data is deleted or anonymized while required records and minimal audit evidence are retained. Submission is not automatic deletion and is distinct from enquiry withdrawal. Route requests involving multiple controllers/processors appropriately and communicate scope; do not assume statutory deadlines before legal policy is established.
- Each visitor deletion request is scoped to one specific enquiry. Other enquiries linked to the same email/mobile are outside its scope and require separate verified requests; do not disclose or delete unrelated enquiries based solely on a shared contact identifier.

## Documents and backups
- Store documents using a provider-independent storage adapter. Do not depend on Render local disk for persistent uploads.
- Keep private documents private; authorize every download and use time-limited access links where appropriate.
- Backups should support configurable schedule, frequency and retention, file backups, provider-supported point-in-time recovery, organization export, restore testing, logs and failure alerts.
- Restore procedures must be tested, not merely documented. Actual production provider and cost decisions remain deferred.

## Notifications and background jobs
- Channels: email, in-app, mobile push and SMS; support configurable providers/templates/preferences, delivery tracking, retry and failure status.
- Jobs include rent due generation, due/overdue reminders, lease expiry/renewal, maintenance/inspection, recurring tasks, document expiry and utility meter reminders.
- Jobs must be idempotent, timezone-aware, retryable and auditable. Expose execution history and failures to authorized operators.
- Do not implement payment charging as part of these automations.

## Reliability, performance and accessibility
- Use server-side pagination, appropriate database indexes, efficient APIs, compression and optimized static assets.
- Move imports, exports, notifications and report generation to background processing when appropriate.
- Monitor application health, scheduled jobs and operational failures.
- Design for organizations managing thousands of units without cross-tenant query leakage.
- Target WCAG 2.2 AA: keyboard navigation, screen-reader semantics, contrast, accessible validation/controls and text zoom. Test web and mobile workflows.
- Localization MVP: English and Telugu. Use organization timezone for schedules and locale-aware formatting. Default currency INR and timezone Asia/Kolkata; allow organization configuration. Store money as decimal values.

## Mobile offline safeguards
- Offline scope is limited to recent property/unit viewing and draft capture for inspection notes/photos and maintenance requests.
- Show sync state and retry failures; prevent duplicate submissions and provide conflict resolution.
- Preserve actor attribution and timestamps. Revalidate permissions when syncing.
- Avoid unnecessary sensitive local caching and never silently discard drafts.

## Support operations
- Support tickets include category, priority, status, attachments, assignment, customer comments and response history.
- Internal support notes are hidden from customers.
- Users see their tickets; organization admins see relevant organization tickets; support staff see assigned/authorized tickets.
- Platform Super Admin can manage organization lifecycle, support intervention, platform audit, system health/jobs and global settings, subject to access logging and privacy boundaries.

## Engineering workflow and release controls
- Use feature branches for all work; never commit directly to `main` or another base branch.
- Inspect open PRs before starting, reuse a relevant existing PR branch where appropriate, and sync with base before implementation.
- Run CI and resolve failures before requesting review/marking ready.
- The user manually approves and merges PRs.
- Do not make application code changes without explicit user approval.
- CI should include lint/format, type checking, unit tests, API integration, frontend tests, migration validation, end-to-end owner/manager/tenant flows, authorization and tenant-isolation tests, security checks, accessibility and appropriate performance checks.


### Visitor deletion-request status access and notifications (D29)
- Visitors may track deletion-request status through the existing verified secure request page and receive status-change notifications through enabled existing channels/preferences.
- Expose only visitor-safe status, outcome/explanation and timestamps; never expose internal review notes, reviewer-only details or unrelated enquiries.
- Deduplicate status notifications, exclude sensitive details from message previews, link to the secure page and require renewed verification where appropriate.


### Deletion requests for enquiries converted into tenancies (D30)
- A visitor deletion request submitted from a converted enquiry is scoped to the original enquiry data only.
- Review eligible enquiry personal data for deletion/anonymization subject to applicable legal and operational retention obligations.
- Do not automatically delete or deactivate the tenant account, tenancy, lease or legally required rent/payment and tenancy records.
- Tenant-account or tenancy-related privacy requests must follow a separate authenticated process and review; preserve the audit trail for both workflows.


### Visitor deletion-request clarification security (D31)

- Only authorized organization reviewers may request clarification; record reviewer identity, question and timestamp.
- Set the request to Pending Information and notify through existing enabled channels, linking to the secure visitor request page.
- Require verification of the submitted email/mobile before the visitor can view the clarification or respond.
- Record visitor response and timestamp in the same request history; return the request to Pending Review for renewed organization review.
- Do not expose internal notes or unrelated enquiries, and do not expand the original enquiry-only deletion scope.


### Unanswered deletion-request clarification reminders (D32)
- Configure response deadlines and reminder timing for Pending Information requests.
- If the visitor does not respond by the deadline, retain Pending Information; do not automatically approve, reject or close the request.
- Send reminders through the visitor's enabled existing notification channels, linking to the verified secure request page.
- Record reminder attempts and delivery outcomes; deduplicate reminders and keep sensitive details out of notification previews.
- An authorized reviewer decides the next step; keep the request limited to its original enquiry.


### Authorization and audit for deletion clarification settings (D33)

- Restrict organization-wide clarification response deadlines and reminder schedule configuration to Organization Owner and Organization Admin.
- Individual reviewers cannot override these settings per request.
- Validate authorization server-side for every settings read/write; do not rely on hidden UI controls.
- Audit each change with organization, actor, changed values and timestamp.
- Apply the configured policy consistently across the organization's deletion requests.


### Reminder frequency controls and abuse prevention (D34)

- Permit only Organization Owner/Admin to configure organization-wide reminder intervals and maximum reminder count.
- Enforce server-side platform-defined lower/upper bounds for intervals and reminder count; reject unbounded or excessive schedules.
- Prevent duplicate reminder dispatch for the same scheduled occurrence and record attempts, timestamps and delivery outcomes.
- Respect visitor notification preferences; do not use disabled channels.
- Individual reviewers cannot override the organization-wide policy. Audit all configuration changes with actor, organization, changed values and timestamp.


### Safe application of reminder-setting changes (D35)

- Apply authorized organization reminder-setting changes to existing Pending Information requests and future requests.
- Preserve immutable records of reminders already sent; never replay sent reminders because configuration changed.
- Recalculate only future eligible reminder events under the new settings and enforce idempotency/deduplication.
- Do not silently alter an existing request's response deadline; deadline-policy changes must be explicit and audited.
- Record organization, actor, changed values and effective timestamp; ensure background jobs use the latest authorized configuration consistently.


### Authorization for final visitor deletion-request decisions (D36)

- Enforce server-side that only the Organization Owner or Organization Admin can approve or reject visitor deletion requests.
- Other authorized reviewers may investigate and recommend but cannot execute final status transitions.
- Validate current organization membership and role at decision time; do not rely on cached UI permissions.
- Audit the final approver identity, organization, outcome, rationale and timestamp.
- Preserve request scope and applicable retention controls regardless of approver.


### Safe explanations for deletion-request outcomes (D37)

- Enforce a non-empty visitor-safe explanation server-side before final rejection or partial-fulfillment transitions.
- For partial fulfillment, capture fulfilled and unfulfilled scope and the reason for the unfulfilled portion.
- Prevent internal notes, security-sensitive details and third-party personal data from appearing in visitor-facing explanations or notification previews.
- Expose the explanation only through the visitor's verified request flow; notifications link to that flow and avoid sensitive details.
- Preserve the final explanation, decision-maker, outcome and timestamp in protected audit history.


### One-time appeal security and audit for visitor deletion decisions (D38)

- Permit at most one appeal per deletion request, and only for a rejected or partially fulfilled outcome.
- Require renewed verification of the visitor's submitted email/mobile and a non-empty appeal reason before accepting the appeal.
- Enforce server-side uniqueness/idempotency so concurrent submissions cannot create multiple appeals.
- Restrict final appeal decisions to the Organization Owner or Organization Admin; validate current membership and role at decision time.
- Preserve the original decision, explanation and audit history; append appeal events rather than overwriting prior records.
- Keep the appeal within the original enquiry-only scope and retain applicable legal/operational retention controls.
- Audit appeal requester, submission time, reviewer/decision-maker, decision, rationale and timestamps; notify through enabled existing channels without exposing sensitive details.


### Automatic approval after a successful visitor deletion-request appeal (D39)

- When an authorized Organization Owner/Admin upholds the single appeal, transition the original deletion request to Approved through a server-side, atomic and idempotent operation.
- Apply approval only to the original enquiry scope; include previously rejected/unfulfilled portions without expanding to other enquiries or tenant-account/tenancy records.
- Trigger or schedule deletion/anonymization of eligible data while enforcing legal and operational retention obligations; record retained data categories and reasons.
- Preserve original decision, appeal outcome, resulting approval and fulfillment events as linked append-only audit history; never overwrite the original decision.
- Prevent duplicate approval/fulfillment jobs and audit actor, timestamps, scope and execution outcome.
- Update visitor-safe status and notify through enabled existing channels without disclosing internal notes or sensitive data.
