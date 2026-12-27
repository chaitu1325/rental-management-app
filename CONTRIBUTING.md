# Contributing

## Scope and approval

- Work only on an explicitly approved issue, story or task. Approval for one backlog story does not authorize adjacent stories.
- Keep pull requests focused and describe the scope, validation performed, known limitations and any follow-up work.
- Do not introduce production-provider choices, paid services or infrastructure commitments without a separate decision.
- Never commit secrets, credentials, private keys, real customer data or production environment files.

## Branch and pull-request workflow

1. Start from the latest `main`.
2. Create a descriptive branch for the approved task (for example, `feat/e01-s01-user-registration`).
3. Commit changes to that branch only. Direct commits and pushes to `main` are not permitted.
4. Open a pull request targeting `main`.
5. Ensure required CI checks pass and resolve review feedback before requesting final review.
6. A maintainer reviews and merges the pull request. Automation and contributors must not merge without explicit maintainer authorization.

Keep documentation changes with the implementation they describe when practical. Update the decision register when a change alters an approved product, architecture, security or operational decision.

## Workspace boundaries

| Location | Responsibility | Ownership boundary |
| --- | --- | --- |
| `apps/web` | React + TypeScript browser application | Web presentation and client-side interaction; calls the versioned API |
| `apps/mobile` | React Native + Expo application | Mobile presentation and device capabilities; calls the versioned API |
| `apps/api` | NestJS + TypeScript backend | Authentication, authorization, domain workflows, validation and API contracts |
| `packages/shared` | Deliberately selected cross-client contracts and pure utilities | Introduce only when a real shared contract exists; no UI framework, database client, provider SDK or secrets |
| `packages/config` | Shared tooling configuration where reuse is justified | Formatting, linting and TypeScript configuration only |

The API is the authority for authorization, tenant isolation and business rules. Web and mobile clients must not be treated as security boundaries. Database access and provider-specific infrastructure remain behind backend modules/adapters; clients must never connect directly to the database or storage credentials.

Do not create a shared package merely to avoid a small amount of duplication. Keep platform-specific code in its owning app, and keep domain behavior on the server.

## Local development

- Use the Node.js version pinned in `.nvmrc`.
- Run `npm install` from the repository root to install all npm workspaces.
- Start the API with `npm run dev:api`.
- Start the web app with `npm run dev:web`.
- Start the Expo development-client bundler with `npm run dev:mobile`.
- Build/run the Android development client with `npm run android`; local iOS native builds require macOS and Xcode via `npm run ios`.
- The API health endpoint is `GET /api/v1/health`.

See the root README for complete setup details.

## Quality checks

Run `npm run check` before requesting review. CI runs the same root checks:

| Check | Command | Purpose |
| --- | --- | --- |
| Formatting | `npm run format:check` | Prettier formatting check for application files and root configuration |
| Lint | `npm run lint` | ESLint on TypeScript/TSX workspaces |
| Type checking | `npm run typecheck` | TypeScript checks for web, mobile and API |
| Tests | `npm test` | Workspace smoke/unit tests |
| Build | `npm run build` | Web bundle, API build and Android/iOS JavaScript exports |

Markdown lint and Git whitespace checks are also run by the repository workflow. A command must not be represented as passing until CI executes it successfully. Add integration, migration, authorization, tenant-isolation and end-to-end checks as their respective implementation stories introduce those capabilities.

## Formatting and code conventions

- Use UTF-8 text and LF line endings.
- Use two spaces for indentation; do not use tabs in source files.
- Keep files focused and use descriptive names.
- Prefer explicit types at public boundaries; avoid unsafe type assertions and untyped escape hatches.
- Validate untrusted input at API boundaries.
- Keep secrets and environment-specific values outside source control.
- Add or update tests for behavior changes in the same pull request.
- Document non-obvious security, data-integrity and compatibility decisions.

## Environment configuration

- Commit only safe example files such as `.env.example` with descriptive placeholder values.
- Never commit real `.env` files or secret values.
- Validate required configuration at application startup once the relevant application exists.
- Keep provider-specific configuration out of domain logic.
- Do not assume a development database provider supports remote connections; verify connectivity before adopting it.
- Do not store persistent user uploads on ephemeral application filesystems.
- The current API skeleton does not require database or provider credentials.

## Review checklist

Before requesting review, confirm:

- [ ] The change stays within its approved scope.
- [ ] The branch is based on the latest `main`; no direct `main` commits were made.
- [ ] No secrets, real credentials or customer data are included.
- [ ] Documentation and tests are updated where applicable.
- [ ] Relevant CI checks pass, or any unavailable checks are clearly identified.
- [ ] Security, tenant-isolation, privacy and data-integrity implications are explained.
- [ ] The pull request lists known limitations and deferred work.
