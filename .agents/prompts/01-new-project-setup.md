# Prompt 1 — Build the Master Template Repo from Scratch

```text
/plan Build an industry-grade, reusable Playwright + TypeScript E2E automation template repository in this workspace with:
1. Config & Guardrails: `tsconfig.json` (`strict: true`, path aliases `@config/*`, `@components/*`, `@pages/*`, `@fixtures`, `@api/*`, `@data/*`, `@types/*`, `@utils/*`); `config/env.ts` (Zod-validated `.env` with `BASE_URL`, `TEST_ID_ATTRIBUTE` defaulting to `data-testid`, `USER_EMAIL`, `USER_PASSWORD`, `WORKERS`, `PARALLEL_EXECUTION`); `.env.example`, `config/routes.ts`, `config/timeouts.ts`; `playwright.config.ts` (`testIdAttribute: env.TEST_ID_ATTRIBUTE`, `setup` -> `e2e`, `api`, trace/screenshot/video on fail, HTML + JUnit); `eslint.config.mjs` (`eslint-plugin-playwright` + `typescript-eslint`).
2. Framework Layers: `src/components/BaseComponent.ts` + `NavbarComponent.ts`, `ModalComponent.ts`, `ToastComponent.ts`, `TableComponent.ts`; `src/pages/BasePage.ts` + 3-zone `LoginPage.ts` & `DashboardPage.ts` (`getByTestId` ONLY, zero `expect()`); `src/api/ApiClient.ts` & `AuthApi.ts`; `src/data/factories/user.factory.ts`; `src/fixtures/{auth,pages,api,index}.ts`; `tests/setup/auth.setup.ts`; tagged `tests/e2e/auth/login.spec.ts` (`@smoke`, `@auth`).
3. Low-Token AI Setup: Root `GEMINI.md` & identical `AGENTS.md` (<= 65 lines, static, `getByTestId`-only law); `MEMORY.md` (<= 50 lines); `.agents/rules/` (`pom_and_components.md`, `test_specs.md`, `auth_and_api.md`, `ci_and_config.md`); `.agents/skills/` (`template-bootstrap`, `playwright-planner`, `playwright-generator`, `playwright-healer`, `playwright-reviewer`); `.agents/prompts/` & `.agents/mcp_config.json`.
Verify with `npm run typecheck` and `npm run lint`.
```
