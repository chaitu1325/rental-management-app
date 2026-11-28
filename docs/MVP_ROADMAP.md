# MVP Scope and Delivery Roadmap

## Delivery principles
The agreed MVP is broad. “Core” and “Extended” are priority bands, not permission to silently remove approved capabilities. Before implementation, break each module into stories, acceptance criteria, dependencies, estimates and release slices. Build vertical, testable increments and preserve the agreed post-MVP boundaries.

## Phase 1 — MVP Core (essential foundation)
1. **Project foundation:** React/TypeScript web app, React Native/Expo mobile app, NestJS/TypeScript API, MySQL/Prisma, versioned REST API, environment configuration, OpenAPI and CI.
2. **Identity and authentication:** email/mobile login, registration and verification, password recovery, secure access/refresh tokens, MFA configuration and session/device security.
3. **Multi-tenancy and organizations:** user identity, organization membership, multiple organizations per user, organization switching, self-service/admin-assisted registration and organization settings.
4. **Roles and permissions:** Platform Super Admin, Owner, Admin, Property Manager, Staff and Tenant; property-scoped access and tenant isolation.
5. **Property foundation:** organization/property/optional building/unit hierarchy, residential/commercial details, ownership and management arrangements, unit status and address.
6. **Tenant management:** tenant records, invitation-only onboarding, account linking, joint tenants, tenant portal and manual verification.
7. **Lease management:** single/joint leases, lease lifecycle, templates and draft generation, renewals/termination, move-in/out and history.
8. **Rent and deposits:** configurable rent schedules, due records, partial/full payment recording, balances, late rules, scheduled increases and separate deposit transactions/refunds/deductions.
9. **Document management:** secure uploads, access control, metadata, association to records and downloadable lease/document files.
10. **Security and audit:** organization isolation, authorization, session/MFA controls, audit history, privacy workflows and secure recovery.

## Phase 2 — MVP Extended (important agreed capabilities)
Deliver as sequenced increments after core foundations:
- **Property operations:** availability, maintenance, vendor records, amenities/inventory, inspections, utilities, basic expenses, tasks and shared calendar.
- **Communication:** announcements, tenant-manager conversations, maintenance threads and notifications.
- **Leasing funnel:** enquiries, listing management, public rental discovery and listing moderation.
- **Automation:** rent due generation/reminders, lease and document reminders, recurring tasks, inspections and meter-reading reminders.
- **Visibility:** role dashboards, activity feed and basic operational reports/exports.
- **Support:** ticket management and bilingual Help Centre.
- **Data operations:** CSV/Excel import, validation, export and bulk operations.
- **Privacy/continuity:** data export/deletion requests, retention, backup/recovery workflows.
- **Mobile readiness:** limited offline drafts/capture/sync for agreed workflows.
- **Quality/accessibility:** WCAG 2.2 AA target, localization in English/Telugu, Android/iOS compatibility and comprehensive CI testing.

## Phase 3 — Post-MVP
- Interactive map-based property discovery and map/radius search.
- Digital agreement review/approval/signing with versioned approvals, reminders and complete history.
- Advanced e-signature and identity verification.
- External listing portal integrations (MagicBricks, 99acres, Housing.com).
- Automated tenant identity/background checks.
- AI support assistant and video tutorials.

## Phase 4 — Future expansion
- Payment gateway and automatic rent collection.
- Full accounting, bookkeeping and tax automation.
- Vendor portal.

## Suggested implementation sequence
1. Repository standards, CI, application skeleton, configuration, API contract and database migration strategy.
2. Authentication, user identity, organization membership, organization switching and tenant isolation.
3. Role/permission model and property/building/unit hierarchy.
4. Tenant invitations, tenant portal foundation and document access.
5. Lease lifecycle, templates, rent schedules, payment records and deposits.
6. Move-in/out, inspections, inventory, maintenance and unit availability.
7. Vendors, utilities, expenses, tasks and calendar.
8. Notifications, communication and automation.
9. Enquiries, listings, public discovery and moderation.
10. Dashboards, reports, activity feed, imports/exports, support and help.
11. Offline mobile workflows, accessibility/performance hardening, security review and release readiness.

This is a dependency-oriented suggestion, not a commitment to deliver every Extended feature in a single release. Detailed release slices must be agreed before coding.

## MVP exclusions and guardrails
- No payment gateway, automatic rent charging or full accounting/tax automation.
- No digital agreement approval/signing or advanced e-signature in MVP; draft generation and download remain in scope.
- No map provider or interactive map features in MVP; keep address/location data map-ready.
- No external rental portal integration, vendor portal, automated background checks, AI support assistant or video tutorial system in MVP.
- Do not make production infrastructure, provider or cost commitments prematurely.
