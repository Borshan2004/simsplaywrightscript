# Prompt 5 — Targeted 1-2 File Edit / Fix

```text
Update [exact change / renamed test ID] in:
- `src/pages/[Feature]Page.ts`
- `tests/e2e/[area]/[feature-name].spec.ts`
Use `getByTestId` only, keep zero `expect()` in POM, and verify with `npm run typecheck`, `npm run lint`, and `npx playwright test tests/e2e/[area]/[feature-name].spec.ts`.
```
