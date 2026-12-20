---
name: playwright-reviewer
description: >-
  Pre-commit code review skill. Use when auditing diffs, POMs, Components, or
  specs for assertion leaks, banned UI selectors, missing tags, hardcoded secrets
  or URLs, and TypeScript any types.
---

# Playwright Reviewer

Audit automation changes against all Playbook architecture and hygiene laws before commit.

## Checklist

1. **Locator Law**: Confirm zero occurrences of `getByText`, `getByRole`, `getByLabel`, `getByPlaceholder`, CSS class selectors, or XPath in `src/` and `tests/`.
2. **3-Zone POM + COM**: Confirm every POM extends `BasePage`, every widget extends `BaseComponent`, locators are grouped in Zone 2, and zero `expect()` calls exist in `src/pages/` or `src/components/`.
3. **Fixtures & Tags**: Confirm specs import `{ test, expect }` from `@fixtures` (never `@playwright/test`) and include `@smoke` / `@regression` / `@critical` tags.
4. **Type Safety & Secrets**: Confirm zero `any`, zero hardcoded URLs or credentials, and `.env` is untracked.
5. **Hygiene & Gates**: Confirm `GEMINI.md` <= 65 lines (identical to `AGENTS.md`), `MEMORY.md` <= 50 lines, and both `npm run typecheck` and `npm run lint` pass cleanly.
