---
trigger: glob
globs: "src/pages/**, src/components/**"
description: "3-Zone POM, Component Object composition, getByTestId-only locators, and zero expect()."
---

# POM & Component Rules

- Every Page Object in `src/pages/` MUST extend `BasePage` and follow the strict 3-Zone layout:
  1. Zone 1: Composed Reusable Components (`src/components/`).
  2. Zone 2: `readonly` `Locator` properties grouped at the top and initialized in `constructor`.
  3. Zone 3: Business Action methods (`async` returning `Promise<void>` or typed values).
- Every shared UI widget in `src/components/` MUST extend `BaseComponent` and scope child locators under `this.root`.
- **Strict Locator Law**: Use ONLY `getByTestId('<stable-id>')` (or `this.root.getByTestId(...)`). Never use `getByText`, `getByRole`, `getByLabel`, `getByPlaceholder`, CSS classes, or XPath.
- **Zero Assertions**: Never call `expect()` inside `src/pages/` or `src/components/`. Assertions belong strictly in `tests/`.
- **Strict Types**: Never use `any`; read routes only from `@config/routes`.
