# Rental Management App

A multi-tenant rental management platform for individual landlords and property management companies, supporting residential and commercial properties.

## Documentation

- [Product scope](docs/PRODUCT_SCOPE.md) — agreed product capabilities, workflows and scope boundaries.
- [MVP scope and roadmap](docs/MVP_ROADMAP.md) — prioritized MVP, post-MVP and future phases.
- [MVP implementation backlog](docs/IMPLEMENTATION_BACKLOG.md) — epics, user stories, acceptance criteria, dependencies and release slices.
- [Role and permission matrix](docs/ROLE_PERMISSION_MATRIX.md) — proposed role/action permissions, organization and property scope, sensitive-data controls and approval boundaries.
- [Database design](docs/DATABASE_DESIGN.md) — logical entities, relationships, tenant isolation, financial records, constraints and open schema decisions.
- [UI/UX design](docs/UI_UX_DESIGN.md) — role-based journeys, navigation, screen inventory, design system, responsive behavior, accessibility and localization.
- [Core screen wireframes](docs/CORE_SCREEN_WIREFRAMES.md) — low-fidelity Owner/Admin and tenant dashboard, property, tenant, lease and rent workflows.
- [Operational screen wireframes](docs/OPERATIONAL_SCREEN_WIREFRAMES.md) — maintenance, inspections, tasks, calendar, expenses, utilities, vendors, enquiries, listings and public discovery.
- [UI design review and decision register](docs/UI_DESIGN_REVIEW_AND_DECISIONS.md) — consolidated cross-screen review, open product decisions, high-fidelity design deliverables and implementation readiness gate.
- [Architecture decisions](docs/ARCHITECTURE_DECISIONS.md) — technology baseline, module boundaries and provider-independent design.
- [Security and operations](docs/SECURITY_AND_OPERATIONS.md) — tenant isolation, access control, privacy, audit, backups and delivery standards.

## Current direction

- Web: React + TypeScript
- Mobile: React Native + Expo development builds (Android first; iOS considered from day one)
- Backend: Node.js + TypeScript + NestJS
- API: versioned REST under /api/v1
- Database: MySQL + Prisma
- Initial architecture: modular monolith with provider-independent storage and background-job adapters

## Project status

The repository currently captures product scope and architecture decisions. Application implementation has not been started. Production hosting, provider and cost decisions remain deferred until production readiness.

## Contribution workflow

See the [Contributing guide](CONTRIBUTING.md) for branch, pull-request, quality-check and review requirements.

<!-- Existing contribution workflow summary -->
## Contribution workflow

Use a feature branch for all changes and open a pull request to main. Do not commit directly to main. Run CI and resolve failures before requesting review. Application code changes require explicit project approval.
