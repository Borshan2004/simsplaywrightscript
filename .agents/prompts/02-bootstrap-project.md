# Prompt 2 — Bootstrap Project Configuration

```text
/grill-me Use `template-bootstrap` to configure this Playwright template for NSU RDS Advising:
- Project Name: NSU RDS Advising
- Base URL: http://10.102.11.101:9999/rds_advising/
- Test ID Attribute: [data-testid OR id]
- Auth Flow: [e.g., student ID/email + password / session modal]
- Roles: [e.g., student, admin]
- Session Mode: [single active session -> WORKERS=1 OR parallel-safe]
Ask quick clarifying questions about login, roles, and initial routes, then update `config/routes.ts`, `.env.example`, `tests/setup/auth.setup.ts`, `src/pages/LoginPage.ts`, `GEMINI.md`, and `MEMORY.md`, and verify with `npm run typecheck` and `npm run lint`.
```
