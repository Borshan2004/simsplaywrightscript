---
name: template-bootstrap
description: >-
  Use this skill when bootstrapping or reconfiguring this Playwright enterprise
  template for a project environment, routes, test ID attribute, auth flow, or
  session concurrency policy.
---

# Template Bootstrap

Configure the Playwright framework cleanly in 5 quick questions without breaking
low-token rules or subpath routing.

## Steps

1. Confirm the 5 project inputs:
   - App name and Base URL (`http://10.102.11.101:9999/rds_advising/`)
   - Test ID attribute (`data-testid` or `id`)
   - Auth flow (credentials, 2-step, or SSO) and session-takeover modal behavior
   - User roles (e.g., student, admin)
   - Session concurrency (`WORKERS=1`, `PARALLEL_EXECUTION=false` vs parallel-safe)
2. Update `.env.example` (never commit `.env`), `config/routes.ts` (relative subpath-safe routes),
   `tests/setup/auth.setup.ts`, `src/pages/LoginPage.ts`, `GEMINI.md` (mirror to `AGENTS.md`),
   and `MEMORY.md` (<= 50 lines).
3. Verify baseline health:
   - `npm run typecheck`
   - `npm run lint`
