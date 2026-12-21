# Project Rules for AI Agents — Playwright E2E Automation

## Stack & Commands

- Framework: Playwright (`@playwright/test`) + strict TypeScript (`strict: true`, no `any`)
- Target App: `http://10.102.11.101:8080/simsnew/common/login` (via `config/env.ts` & `config/routes.ts`)
- Verify every edit: `npm run typecheck`, `npm run lint`, and targeted `npx playwright test <file>`

## Folder Map

- `config/` — Env validation, routes, timeouts (edit here for project config)
- `src/components/` — Reusable UI Component Objects (Navbar, Modal, Toast, Table)
- `src/pages/` — Page Object classes extending `BasePage` (one file per screen)
- `src/fixtures/` — Custom fixtures (`@fixtures`); auto-injects POMs, auth, and API client
- `src/api/` — Typed `APIRequestContext` clients for fast test-data setup/teardown
- `src/data/factories/` — Dynamic Faker data builders (avoid hardcoded duplicate inputs)
- `src/types/` — Strict TypeScript interfaces (zero `any`)
- `tests/setup/` — Global auth setup (`auth.setup.ts` -> `playwright/.auth/*.json`)
- `tests/e2e/` — Feature specs (kebab-case, tagged with `@smoke` / `@regression`)
- `specs/` — Read-only Planner outputs (numbered Markdown test plans)

## Strict Locator Law (UI-Independent — Zero Exceptions)

- **Prefer `getByTestId('<stable-id>')` ONLY** (mapped via `testIdAttribute` in `playwright.config.ts`).
- **NEVER use UI-coupled locators:** `getByText`, `getByRole`, `getByLabel`, `getByPlaceholder`, CSS classes, or XPath. UI text, styling, and layout changes must NEVER break tests.
- If an element lacks a `data-testid` (or configured ID):
  1. Flag the missing ID in `specs/<feature>.md` or a `// TODO(test-id): ...` comment so it can be added to the app.
  2. Use a scoped structural non-UI attribute fallback (`[name="..."]`, `input[type="submit"]`, `form[action*="..."]`, `[onclick*="..."]`) marked `// TODO(test-id): ...`.
  3. For uneditable third-party iframes/widgets, use a scoped fallback marked `// TODO(test-id): third-party widget`.

## Coding & Architecture Rules

- Always import `{ test, expect }` from `@fixtures`, NEVER directly from `@playwright/test`.
- Never put `expect()` inside `src/pages/` or `src/components/` — assertions belong ONLY in `tests/`.
- Every Page Object must follow the 3-Zone layout: (1) Components, (2) `readonly` locators at top, (3) Action methods.
- Web-first assertions only (`await expect(locator).toBeVisible()`). NEVER use `waitForTimeout()` or `waitForSelector()`.
- Never hardcode URLs or credentials — always read from `@config/env` and `@config/routes`.
