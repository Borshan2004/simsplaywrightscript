# Prompt 4 — Generate Component + 3-Zone POM + Factory + Spec (/plan)

```text
/plan Use `playwright-generator` to implement `specs/[feature-name].md`:
- Reuse/create shared components in `src/components/`
- Create 3-zone Page Object `src/pages/[Feature]Page.ts` using `getByTestId` ONLY (zero `expect()`)
- Register it in `src/fixtures/pages.fixture.ts`
- Add data factory in `src/data/factories/[feature].factory.ts` (if inputs needed)
- Create spec `tests/e2e/[area]/[feature-name].spec.ts` importing from `@fixtures` with tags `[@smoke, @regression]`
Verify with `npm run typecheck`, `npm run lint`, and `npx playwright test tests/e2e/[area]/[feature-name].spec.ts`.
```
