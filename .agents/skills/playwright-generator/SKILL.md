---
name: playwright-generator
description: >-
  Phase 2 code generation skill. Use when converting specs/*.md into reusable
  Component Objects, 3-Zone Page Objects, Faker data factories, page fixtures,
  and tagged Playwright specs.
---

# Playwright Generator

Transform an approved `specs/<feature>.md` plan into modular, lint-clean automation code.

## Steps

1. **Components (`src/components/`)**: Reuse `NavbarComponent`, `ModalComponent`, `ToastComponent`, `TableComponent`, or create a new `BaseComponent` subclass using `this.root.getByTestId(...)`.
2. **Page Object (`src/pages/<Feature>Page.ts`)**: Extend `BasePage` using the strict 3-Zone layout:
   - Zone 1: Composed Components
   - Zone 2: `readonly` `Locator` properties (`page.getByTestId(...)` ONLY)
   - Zone 3: Business Actions (ZERO `expect()` assertions)
3. **Register Fixture**: Add the new Page Object to `src/fixtures/pages.fixture.ts`.
4. **Data Factory (`src/data/factories/`)**: Build dynamic test data with `@faker-js/faker` when inputs are needed.
5. **Spec (`tests/e2e/<area>/<feature>.spec.ts`)**: Import `{ test, expect }` from `@fixtures`, apply `{ tag: ['@smoke', ...] }`, and use web-first assertions only.
6. **Verify**: Run `npm run typecheck`, `npm run lint`, and `npx playwright test <spec>`.
