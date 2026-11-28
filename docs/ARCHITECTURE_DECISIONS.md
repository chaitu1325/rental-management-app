# Architecture Decisions

## 1. Application shape
Start with a **modular monolith** and clearly bounded modules. Keep module contracts and infrastructure adapters loose enough to split services or scale workers independently later. Avoid premature microservices.

## 2. Technology baseline
| Layer | Decision |
|---|---|
| Web | React + TypeScript |
| Mobile | React Native + Expo development builds; Android first, iOS compatibility from day one |
| Backend | Node.js + TypeScript + NestJS |
| API | REST, versioned under `/api/v1` |
| Database | MySQL + Prisma ORM |
| API documentation | OpenAPI/Swagger |
| CI | GitHub Actions |
| Local/deploy packaging | Docker where practical |

Use Expo development builds rather than treating Expo Go as the production architecture. Account for iOS permissions, notifications, file handling, camera/media and navigation from the beginning.

## 3. Multi-tenant domain model
- A user identity is global; organization membership and role assignments are separate records.
- Users can belong to multiple organizations, own multiple organizations and have a different role in each.
- Every organization-owned record is scoped to an organization. Enforce tenant scope in service/query boundaries, not only in the UI.
- Organization switching changes the active organization context without requiring logout.
- Property managers/staff may have additional property assignments. Tenant access is limited to their own tenancy and explicitly shared lease information.
- Individual landlords and property management companies use the same organization model with an organization/account type.
- Property hierarchy: Organization → Property → optional Building → Unit.
- Ownership, management responsibility and tenancy are separate relationships. Management agreements describe service scope and effective dates.

## 4. Suggested module boundaries
Identity/authentication; organizations/memberships; authorization; properties/units/ownership; tenants/invitations/verification; leases/templates; rent/deposits; documents; maintenance/vendors; inspections/inventory; utilities/expenses; tasks/calendar; communications/notifications; enquiries/listings/discovery; dashboards/reports/activity; support/help; imports/exports; audit/privacy; platform administration.

Modules should own their domain rules and expose application-level interfaces rather than reaching into other modules’ persistence details.

## 5. API and data conventions
- REST endpoints use `/api/v1`; document contracts through OpenAPI.
- Validate input at API boundaries and apply authorization at every operation.
- Use decimal database types for money; never binary floating-point arithmetic for monetary values.
- Persist timestamps consistently and apply organization timezone for schedules, due dates and reminders.
- Model lifecycle/history explicitly for leases, deposits, memberships, approvals and other auditable records.
- Use migrations as the only schema evolution mechanism; test migrations in CI.
- Use server-side pagination/filtering for potentially large collections.
- Idempotency is required for scheduled generation and retried background jobs to avoid duplicate rent dues, notifications or tasks.

## 6. Infrastructure/provider independence
- Development preference: free tiers where feasible, with backend on Render free tier and MySQL on InfinityFree only if remote connectivity is confirmed.
- **Do not assume InfinityFree permits remote MySQL connections from Render.** Verify network access and connection policy before adopting it. If it cannot connect, select an accessible MySQL development provider.
- Render services may sleep and local filesystem storage is ephemeral. The application must not rely on permanent files stored on the Render instance.
- Keep file storage behind an adapter supporting upload, download, delete and signed URL operations. Use a suitable persistent object-storage provider in production, selected later.
- Keep background jobs behind an interface. A MySQL-backed queue or controlled development trigger may be used for free-tier development; Redis/BullMQ can be introduced later behind the same abstraction.
- Separate background work from request handling. Jobs must tolerate service restarts/sleep and support retries, idempotency, execution history and failure visibility.
- Keep provider-specific credentials/settings in environment configuration. Do not bake hosting assumptions into domain logic.
- Production hosting provider/region, storage provider, queue infrastructure and costs are undecided until production readiness. AWS Mumbai (ap-south-1) is only a provisional candidate, not a final decision.

## 7. Security architecture
- Authentication uses secure access/refresh token handling and configurable email/mobile verification and MFA.
- MFA flags: `MFA_ENABLED` master, `MFA_EMAIL_ENABLED`, `MFA_MOBILE_ENABLED`. Master OFF disables MFA; when master is ON, channel flags independently control available channels.
- Centralize authorization policy and tenant scoping; deny by default.
- Store sensitive documents privately and authorize every view/download.
- Keep audit events append-only from normal application-user perspective.
- Avoid caching sensitive tenant data on mobile; revalidate permissions during sync.
- Protect secrets through environment/secret management, never source control.

## 8. Mobile and offline approach
Support Android and iOS with shared React Native code. Android is the initial test target; iOS compatibility is a day-one design constraint. Offline mode is deliberately limited: recent property/unit information, inspection notes/photos, maintenance request drafts, retryable sync and conflict handling. Never silently discard user data; preserve actor and event timestamps and re-check permissions at sync.

## 9. Quality and delivery
CI should cover formatting/linting, type checks, unit tests, API integration tests, frontend component tests, migration tests, security/tenant-isolation tests and selected end-to-end flows. Add Android/iOS build validation, accessibility checks and performance tests as modules mature. Keep OpenAPI contracts and environment examples current.

## 10. Decisions intentionally postponed
Production hosting/provider/region, production finance and payment integrations, pricing, infrastructure costs, advanced queue/storage services and scaling topology are deferred until production readiness. The initial design must make these replaceable without committing to a vendor now.
