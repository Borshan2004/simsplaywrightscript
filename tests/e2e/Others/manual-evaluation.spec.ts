import { expect, test } from '@fixtures';

test.describe('Manual Evaluation', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Manual Evaluation page with cached authenticated session',
    { tag: ['@smoke', '@others', '@manual-evaluation'] },
    async ({ page, manualEvaluationPage }) => {
      await manualEvaluationPage.goto();

      await expect(page).toHaveURL(/\/settings\/manualevaluation$/);
      await expect(manualEvaluationPage.option5Checkbox).toBeVisible();
      await expect(manualEvaluationPage.option1Checkbox).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on semester, courseCode, section, faculty, and evaluation radio controls (see specs/12-others-menu.md).
  test.fixme(
    'submits manual faculty evaluation',
    { tag: ['@regression', '@others', '@manual-evaluation'] },
    async ({ page, manualEvaluationPage }) => {
      await manualEvaluationPage.goto();
      await expect(page).toHaveURL(/\/settings\/manualevaluation$/);
      await expect(manualEvaluationPage.option5Checkbox).toBeVisible();
    },
  );
});
