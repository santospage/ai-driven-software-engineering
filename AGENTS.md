# AGENTS.md

## Project overview

This is a small full-stack monorepo with:

- a React + Vite frontend in [apps/web](apps/web)
- a NestJS backend in [apps/api](apps/api)
- root-level npm workspace scripts that coordinate both apps

Use the app-specific instructions in [apps/api/AGENTS.md](apps/api/AGENTS.md) and [apps/web/AGENTS.md](apps/web/AGENTS.md) for deeper guidance. Related setup docs are in [apps/api/README.md](apps/api/README.md) and [apps/web/README.md](apps/web/README.md).

## Working conventions

- Keep changes scoped to the affected app unless the task clearly requires a workspace-level change.
- Preserve the separation of responsibilities: UI belongs in [apps/web/src](apps/web/src), server logic belongs in [apps/api/src](apps/api/src).
- Follow the framework conventions already in use instead of introducing new patterns, package managers, or architectural churn.
- For backend work, stay aligned with NestJS module, controller, and service patterns.
- For frontend work, keep the Vite + React structure intact and avoid unnecessary refactors.
- Frontend components should follow atomic design principles: atoms, molecules, organisms, and feature/page-level composition.
- Frontend styling must use Tailwind utilities first; keep custom CSS as a fallback only for truly exceptional cases.
- Every reusable frontend component should have a test that covers its essential user-facing behavior.
- Backend routes must follow REST-first design: resource-oriented URIs, HTTP method semantics, clear status codes, and predictable payloads.

## Git and commit conventions

- This repository requires Conventional Commits for all changes.
- Use the format: `type(scope): subject`
- Preferred types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `style`, `perf`, `ci`.
- Examples:
  - `feat(api): add user creation endpoint`
  - `fix(web): correct empty state handling`
  - `test(web): add button interaction coverage`
  - `docs(api): update REST contract notes`
- Keep commit subjects imperative and specific, and avoid vague messages such as `update stuff`.

## Common commands

From the repository root:

- Install dependencies: `npm install`
- Start frontend: `npm run dev:web` or `npm run web:dev`
- Build frontend: `npm run build:web` or `npm run web:build`
- Lint frontend: `npm run lint:web`
- Start backend in watch mode: `npm run dev:api` or `npm run api:dev`
- Build backend: `npm run build:api` or `npm run api:build`
- Start backend: `npm run start:api` or `npm run api:start`
- Run backend unit tests: `npm run test:api`
- Run backend end-to-end tests: `npm run api:test:e2e`

## Validation expectations

- Validate the smallest relevant flow for the change being made.
- Prefer backend tests for NestJS changes and frontend build/lint checks for React changes.
- If a change spans both apps, validate each side independently before considering the work complete.
- Keep tests close to the behavior they validate and avoid broad, unrelated cleanup.
- For frontend, prefer component tests that validate real user behavior rather than implementation details.
- For backend, validate that routes, status codes, payloads, and error handling remain REST-consistent.

## Notes

- This workspace uses npm workspaces even though a pnpm lockfile is also present.
- Favor the existing generated app structure and keep edits consistent with it.
