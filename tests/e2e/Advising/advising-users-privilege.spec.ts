import { expect, test } from '@fixtures';

test.describe('Advising Users Privilege', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Advising Users Privilege page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@advising-users-privilege'] },
    async ({ page, advisingUsersPrivilegePage }) => {
      await advisingUsersPrivilegePage.goto();

      await expect(page).toHaveURL(/\/common\/advisinguserchange$/);
      await expect(advisingUsersPrivilegePage.userForm).toBeVisible();
      await expect(advisingUsersPrivilegePage.userTypeSelect).toBeVisible();
      await expect(advisingUsersPrivilegePage.maxCourseInput).toBeVisible();
      await expect(advisingUsersPrivilegePage.maxCreditInput).toBeVisible();
      await expect(advisingUsersPrivilegePage.submitButton).toBeVisible();
    },
  );

  test(
    'configures advising user privilege fields without writing to live database',
    { tag: ['@regression', '@advising', '@advising-users-privilege'] },
    async ({ page, advisingUsersPrivilegePage }) => {
      await advisingUsersPrivilegePage.goto();
      const { userType, department } = await advisingUsersPrivilegePage.fillPrivilegeDraft(
        '5',
        '15',
      );

      await expect(page).toHaveURL(/\/common\/advisinguserchange$/);
      await expect(advisingUsersPrivilegePage.userTypeSelect).toHaveValue(userType);
      await expect(advisingUsersPrivilegePage.departmentSelect).toHaveValue(department);
      await expect(advisingUsersPrivilegePage.userStatusActiveRadio).toBeChecked();
      await expect(advisingUsersPrivilegePage.canAdviseYesRadio).toBeChecked();
      await expect(advisingUsersPrivilegePage.canAdviseProbationNoRadio).toBeChecked();
      await expect(advisingUsersPrivilegePage.adviseWithoutPreReqNoRadio).toBeChecked();
      await expect(advisingUsersPrivilegePage.maxCourseInput).toHaveValue('5');
      await expect(advisingUsersPrivilegePage.maxCreditInput).toHaveValue('15');
      await expect(advisingUsersPrivilegePage.submitButton).toBeVisible();
    },
  );
});
