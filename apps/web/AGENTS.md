# AGENTS.md

## Scope

This file contains frontend-specific guidance for the React + Vite app in this workspace. Use it together with the repo-level guidance in [../../AGENTS.md](../../AGENTS.md).

## Architecture

- Keep UI code inside [src](src) and preserve the current Vite + React app structure.
- Prefer component-local logic over broadly shared state unless the state is truly shared across multiple screens.
- Follow atomic design principles: organize atoms, molecules, organisms, templates, and pages in a clear hierarchy.
- Keep styling and component definitions together in the feature or component they belong to.
- Use Tailwind CSS as the default styling approach for layout, spacing, colors, and responsiveness.
- Keep custom CSS only for exceptional cases, not as the main styling model.

## Component and test conventions

- The app entrypoint is [src/main.jsx](src/main.jsx), and the main screen lives in [src/App.jsx](src/App.jsx).
- Keep React components focused and readable; avoid mixing unrelated UI concerns in a single component.
- Use small, composable UI pieces when adding a screen or section instead of building a large monolithic component.
- Every component should have a focused test covering its essential behavior and user-facing usage.
- Prefer testing real user behavior with the component in its rendered state rather than testing implementation details or internal state transitions.
- If a component is reusable, test the primary interaction and the default state it exposes to consumers.

## Validation workflow

- Run the smallest relevant frontend check after changes:
  - `npm run build:web` for a production build check
  - `npm run lint:web` for lint validation
  - `npm run dev:web` when manually validating UI behavior during development
- Prefer build validation for feature work and use linting to catch issues in touched files.
- If a change affects the app shell or layout, confirm the UI still renders correctly in the Vite dev environment.
- Before considering a component complete, ensure a test exists for the behavior that makes it useful.

## Git and commit conventions

- Use Conventional Commits for every change, following the format `type(scope): subject`.
- Recommended types for frontend work: `feat`, `fix`, `refactor`, `test`, `docs`, `style`, `chore`.
- Examples: `feat(web): add user profile card`, `test(web): add form validation coverage`, `style(web): refine tailwind spacing tokens`.

## Practical guidance for agents

- Do not significantly restructure the app or replace the Vite setup without a strong reason.
- Keep changes local to the relevant component or feature area.
- Preserve existing naming conventions and avoid introducing new dependencies unless the task clearly requires them.
- When adding UI behavior, validate the interaction in the browser or with the relevant build/lint checks.
- Treat component testing as part of the implementation, not as a later follow-up.

## Related docs

- [README.md](README.md)
- [../../AGENTS.md](../../AGENTS.md)
- [src/main.jsx](src/main.jsx)
- [src/App.jsx](src/App.jsx)
- [vite.config.js](vite.config.js)
