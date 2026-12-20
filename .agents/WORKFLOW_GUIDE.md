# NSU RDS Advising — Antigravity Operating Manual

Target Application: `http://10.102.11.101:9999/rds_advising/`

## 1. End-to-End 4-Phase Feature Loop

1. **Plan (`playwright-planner`)**: Inspect the live route in read-only mode, catalog existing `data-testid` (or `id`) attributes, flag missing IDs, and write `specs/<feature>.md`.
2. **Generate (`/plan` + `playwright-generator`)**: Build or reuse `src/components/`, 3-Zone `src/pages/<Feature>Page.ts`, `src/fixtures/pages.fixture.ts`, `src/data/factories/`, and `tests/e2e/<area>/<feature>.spec.ts`.
3. **Verify**: Run `npm run typecheck`, `npm run lint`, and targeted `npx playwright test <spec>`. Use `/browser` for live DOM/console/network inspection.
4. **Heal & Review (`playwright-healer` / `playwright-reviewer`)**: Diagnose traces, fix minimally using `getByTestId` only, verify 2x deterministic pass, and audit diffs before commit.

## 2. The 1-File Edit Radius

- Visual/CSS/text change -> **0 files** (`getByTestId` ignores UI styling/text).
- Renamed ID on one screen -> **1 line** in Zone 2 of `src/pages/<Screen>Page.ts`.
- Shared navbar/modal/toast ID change -> **1 line** in `src/components/<Name>Component.ts`.
- Route change -> **1 line** in `config/routes.ts`.
- URL or credentials change -> `.env` only.

## 3. Master Decision Matrix & Slash Commands

- **1-2 file edit**: Name exact file paths directly (no `/plan`).
- **3+ file feature**: Use `/plan` with `playwright-generator` and exact target paths.
- **Unclear requirements**: Use `/grill-me` before `/plan`.
- **Live DOM/console/network check**: Use `/browser` with `http://10.102.11.101:9999/rds_advising/`.
- **Long chat (>15-20 turns)**: Run `/compact` or save `MEMORY.md` and open a fresh chat.

## 4. Seven Permanent Hygiene Laws

1. Keep `GEMINI.md` static & <= 65 lines (enables prompt caching).
2. Keep `MEMORY.md` <= 50 lines (replace finished items; never append a log).
3. Enforce `getByTestId`-only locators (zero UI text/role/CSS/XPath).
4. Always name exact target paths in prompts (`specs/...`, `src/pages/...`, `tests/e2e/...`).
5. Keep modular rules scoped & lean in `.agents/rules/*.md`.
6. Protect boundaries & secrets (never commit `.env`, never use `any`, never put `expect()` in POMs/Components, never bypass `@fixtures`).
7. Verify every edit with `npm run typecheck`, `npm run lint`, and targeted `npx playwright test <spec>`.
