# Application workspaces

This repository uses npm workspaces:

- `web` — React + TypeScript + Vite browser shell.
- `mobile` — React Native + Expo development-build shell for Android and iOS.
- `api` — NestJS + TypeScript REST API shell.

Each workspace can be started independently. The API currently exposes only a health endpoint; product features, authentication, database connectivity and provider integrations are intentionally outside E00-S02.
