---
trigger: glob
globs: 'tests/**'
description: 'Test spec rules: @fixtures import, Playwright tags, Faker factories, and web-first assertions.'
---

# Test Spec Rules

- Always import `{ test, expect }` from `@fixtures` (never directly from `@playwright/test`).
- Every test in `tests/e2e/` and `tests/api/` MUST include native Playwright tags (`{ tag: ['@smoke', '@auth'] }` or `@regression` / `@critical`).
- Use dynamic data builders from `@data/factories/` (`@faker-js/faker`) for synthetic inputs; never hardcode duplicate emails, IDs, or credentials.
- Use web-first assertions only (`await expect(locator).toBeVisible()`). Never use `waitForTimeout()` or `waitForSelector()`.
- Read URLs/credentials strictly from `@config/env` and `@config/routes`.
- Keep all locators inside POMs/Components; if referencing a page element, access its Zone 2 `readonly` locator or Zone 1 component locator.
