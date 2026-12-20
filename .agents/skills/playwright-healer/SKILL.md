---
name: playwright-healer
description: >-
  Phase 3 failure debugging skill. Use when diagnosing a failing Playwright spec
  from trace/output, classifying App Bug vs Renamed/Missing ID vs Timing/Session
  flake, applying a minimal getByTestId-only fix, and proving stability 2x.
---

# Playwright Healer

Diagnose test failures from traces and error logs without weakening assertions or breaking locator laws.

## Steps

1. Inspect the failing test output, screenshot, and Playwright trace (`trace: 'retain-on-failure'`).
2. Classify the root cause strictly into one of:
   - **App Bug**: Application behavior regressed; report exact evidence and do not weaken test assertions.
   - **Renamed / Missing Test ID**: Update 1 line in Zone 2 of `src/pages/<Page>.ts` or `src/components/<Component>.ts` (or flag missing ID if removed from DOM). Never fall back to UI text/CSS/XPath.
   - **Session / Timing Flake**: Fix `auth.setup.ts` probe, `waitForReady()`, or web-first assertions. Never add `waitForTimeout()` or `waitForSelector()`.
3. Verify the minimal fix:
   - `npm run typecheck`
   - `npm run lint`
   - Run the targeted spec **twice** (`npx playwright test <spec>`) to prove deterministic stability.
