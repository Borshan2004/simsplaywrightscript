# Prompt 6 — Heal Failing Test (playwright-healer)

```text
Use `playwright-healer` on `tests/e2e/[area]/[feature-name].spec.ts`.
Inspect the failure output and trace. Classify App Bug vs. Missing/Renamed ID vs. Session/Timing Flake.
Apply minimal `getByTestId`-only fix (never weaken assertions), run `npm run typecheck` + `npm run lint`, and run the spec twice to prove stability.
```
