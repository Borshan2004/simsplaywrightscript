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

  test(
    'fills manual faculty evaluation draft without writing to live database',
    { tag: ['@regression', '@others', '@manual-evaluation'] },
    async ({ page, manualEvaluationPage }) => {
      await manualEvaluationPage.goto();
      const semester = await manualEvaluationPage.fillEvaluationDraft('CSE115', '1', 'TBA');

      await expect(page).toHaveURL(/\/settings\/manualevaluation$/);
      await expect(manualEvaluationPage.semesterSelect).toHaveValue(semester);
      await expect(manualEvaluationPage.courseCodeInput).toHaveValue('CSE115');
      await expect(manualEvaluationPage.sectionInput).toHaveValue('1');
      await expect(manualEvaluationPage.facultyInput).toHaveValue('TBA');
      await expect(manualEvaluationPage.option5Checkbox).toBeChecked();
      await expect(manualEvaluationPage.submitButton).toBeVisible();
      await expect(manualEvaluationPage.submitButton).toBeEnabled();
    },
  );
});
