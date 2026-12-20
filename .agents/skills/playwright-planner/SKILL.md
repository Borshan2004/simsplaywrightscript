---
name: playwright-planner
description: >-
  Phase 1 read-only exploration skill. Use when inspecting a live screen on
  http://10.102.11.101:9999/rds_advising/, auditing existing data-testid or id
  attributes, flagging missing IDs, and writing numbered test blueprints to specs/.
---

# Playwright Planner (Read-Only)

Explore the target feature route in read-only mode before writing any POM or spec code.

## Rules

- Do NOT modify `src/` or `tests/` during planning.
- Inspect the live DOM via Playwright MCP or `/browser` against `http://10.102.11.101:9999/rds_advising/`.
- Record every interactive element and its exact `data-testid` (or `id` if configured).
- **Missing Test-ID Protocol**:
  1. Never invent UI text, role, placeholder, CSS, or XPath selectors.
  2. Explicitly flag every element missing a stable ID in `specs/<feature>.md`.
  3. Only mark third-party uneditable widgets with `// TODO(test-id): third-party widget`.

## Output

Write `specs/<feature-name>.md` containing:

1. Target route key from `config/routes.ts` and target POM/spec paths.
2. Audited Test-ID table (Element, POM/Component, Attribute Value, Status).
3. Missing Test-IDs flagged for frontend addition.
4. Numbered E2E and API test scenarios with `@smoke` / `@regression` tags.
