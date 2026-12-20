import js from '@eslint/js';
import playwright from 'eslint-plugin-playwright';
import tseslint from 'typescript-eslint';

const bannedUiLocatorSelectors = [
  {
    selector:
      'CallExpression[callee.property.name=/^(getByText|getByRole|getByLabel|getByPlaceholder|getByTitle|getByAltText)$/]',
    message:
      'Playbook Pillar A: Use getByTestId() ONLY. UI text, role, label, placeholder, title, and alt-text locators are banned.',
  },
];

export default tseslint.config(
  {
    ignores: ['node_modules/**', 'playwright-report/**', 'test-results/**', 'playwright/.auth/**'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
  {
    files: ['src/fixtures/**/*.ts'],
    rules: {
      'no-empty-pattern': 'off',
    },
  },
  {
    files: ['src/pages/**/*.ts', 'src/components/**/*.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        ...bannedUiLocatorSelectors,
        {
          selector: "CallExpression[callee.name='expect']",
          message:
            'Playbook Pillar B: Never put expect() assertions inside POMs or Components. Move assertions to tests/.',
        },
        {
          selector: "CallExpression[callee.object.name='expect']",
          message:
            'Playbook Pillar B: Never put expect() assertions inside POMs or Components. Move assertions to tests/.',
        },
      ],
    },
  },
  {
    files: ['tests/**/*.ts'],
    plugins: {
      playwright,
    },
    rules: {
      'playwright/no-wait-for-timeout': 'error',
      'playwright/no-wait-for-selector': 'error',
      'playwright/missing-playwright-await': 'error',
      'playwright/no-force-option': 'warn',
      'no-restricted-syntax': ['error', ...bannedUiLocatorSelectors],
    },
  },
  {
    files: ['tests/e2e/**/*.spec.ts', 'tests/api/**/*.api.spec.ts'],
    plugins: {
      playwright,
    },
    rules: {
      'playwright/expect-expect': 'error',
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@playwright/test',
              message: 'Import { test, expect } from @fixtures instead of @playwright/test.',
            },
          ],
        },
      ],
    },
  },
);
