# AGENTS.md

## Scope

This file contains backend-specific guidance for the NestJS app in this workspace. Use it together with the repo-level guidance in [../../AGENTS.md](../../AGENTS.md).

## Architecture

- Keep the application organized by feature and NestJS boundary: modules, controllers, services, and DTOs live under [src](src).
- Prefer a controller/service split: controllers handle HTTP concerns, while business logic lives in services.
- Use constructor injection and keep dependencies explicit. Avoid instantiating collaborators inside a class.
- Add new behavior to the appropriate module instead of scattering logic across unrelated files.
- Preserve the generated NestJS structure unless a task clearly requires a broader refactor.

## REST principles

- Design endpoints around resources, not actions: use nouns such as `/users`, `/orders`, `/products`, not verbs like `/getUser`.
- Use HTTP methods according to REST semantics: `GET` for reads, `POST` for create, `PUT` or `PATCH` for updates, `DELETE` for removal.
- Keep endpoints stateless and cacheable when appropriate.
- Return consistent status codes: `200`/`201` for success, `400` for invalid input, `404` for missing resource, `409` for conflicts, `500` only for unexpected failures.
- Prefer consistent JSON payloads and error responses across endpoints.
- Keep URL structure predictable and hierarchical, with resource identifiers in path params and filters in query params.
- Use versioning only when the API contract needs it; otherwise, keep the route surface stable and intentional.

## Module and file conventions

- Use the existing NestJS pattern: the root module is [src/app.module.ts](src/app.module.ts), controllers live in [src](src), and feature logic belongs alongside the relevant module.
- For new features, prefer a focused module plus the matching controller and service files rather than putting everything in a single controller.
- Keep validation, DTOs, and feature-specific logic close to the feature they serve.
- Validate request payloads with DTOs and Nest validation pipes when the endpoint accepts input.

## Testing conventions

- Write unit tests next to the implementation using the `.spec.ts` pattern already used in [src/app.controller.spec.ts](src/app.controller.spec.ts).
- For controller and service tests, build a Nest `TestingModule` and inject only the dependencies needed for the behavior under test.
- Prefer testing real behavior and outputs instead of verifying mock-only implementation details.
- Use the existing Nest testing utilities, especially `Test.createTestingModule`, instead of bypassing the framework.
- For HTTP-level behavior, keep end-to-end tests under [test](test), following the pattern in [test/app.e2e-spec.ts](test/app.e2e-spec.ts).
- For each REST endpoint, cover the successful path and the key error path (validation, not found, conflict, or unauthorized if applicable).

## Validation workflow

- Run the smallest relevant backend check after changes:
  - `npm run test:api` for unit tests
  - `npm run api:test:e2e` for end-to-end coverage when the change affects HTTP behavior
  - `npm run build:api` to confirm the app still compiles
  - `npm run lint:api` when linting is needed for touched files
- When implementing feature work, validate it with the closest existing test and add or update coverage for the modified behavior.

## Git and commit conventions

- Use Conventional Commits for every change, following the format `type(scope): subject`.
- Recommended types for backend work: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`, `perf`.
- Examples: `feat(api): add user list endpoint`, `fix(api): return 404 for missing resource`, `test(api): cover invalid payload errors`.

## Practical guidance for agents

- Do not rename core app files or rewrite the NestJS structure without a clear reason.
- Keep changes locally scoped to the module or feature being modified.
- Preserve the naming and framework conventions already used by the generated app.
- If you add a new endpoint, add or update a corresponding test to cover the expected status code and response.
- If you add a new service dependency, inject it through the module and keep the test setup explicit.
- Review each route against REST semantics before finalizing work: resource naming, HTTP method, status codes, and consistent payloads.

## Related docs

- [README.md](../README.md)
- [../../AGENTS.md](../../AGENTS.md)
- [src/app.module.ts](src/app.module.ts)
- [src/app.controller.spec.ts](src/app.controller.spec.ts)
- [test/app.e2e-spec.ts](test/app.e2e-spec.ts)
