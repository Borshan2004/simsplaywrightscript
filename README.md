# sims-e2e

Playwright + TypeScript E2E automation framework for NSU SIMS (`http://10.102.11.101:8080/simsnew/common/login`).

## Setup

1. Copy `.env.example` to `.env` and fill in `USER_EMAIL` and `USER_PASSWORD`.
2. Install dependencies:
   ```bash
   npm install
   ```

## Commands

- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run lint` — Run ESLint
- `npm run test` — Run all Playwright tests
- `npm run test:smoke` — Run `@smoke` tagged tests
- `npm run test:regression` — Run `@regression` tagged tests
- `npm run test:api` — Run API health tests
- `npm run report` — Open the HTML test report
