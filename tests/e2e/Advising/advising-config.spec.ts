import { expect, test } from '@fixtures';

test.describe('Advising Configuration', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Advising Configuration page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@advising-config'] },
    async ({ page, advisingConfigPage }) => {
      await advisingConfigPage.goto();

      await expect(page).toHaveURL(/\/control\/config$/);
      await expect(advisingConfigPage.configForm).toBeVisible();
    },
  );

  test(
    'fills Advising Configuration block fields without writing to live database',
    { tag: ['@regression', '@advising', '@advising-config'] },
    async ({ page, advisingConfigPage }) => {
      const sampleMessage = 'Automated advising configuration validation message';

      await advisingConfigPage.goto();
      await advisingConfigPage.fillBlock1Draft(sampleMessage);

      await expect(page).toHaveURL(/\/control\/config$/);
      await expect(advisingConfigPage.block1StudentAdvisingOnRadio).toBeChecked();
      await expect(advisingConfigPage.block1FacultyAdvisingOnRadio).toBeChecked();
      await expect(advisingConfigPage.block1FinalGradeOffRadio).toBeChecked();
      await expect(advisingConfigPage.block1EvaluationOffRadio).toBeChecked();
      await expect(advisingConfigPage.block1MessageTextarea).toHaveValue(sampleMessage);
      await expect(advisingConfigPage.saveButton).toBeVisible();
      await expect(advisingConfigPage.saveButton).toBeEnabled();
    },
  );
});
