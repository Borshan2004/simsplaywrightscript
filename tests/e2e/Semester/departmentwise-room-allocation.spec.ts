import { expect, test } from '@fixtures';

test.describe('Departmentwise Room Allocation', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Departmentwise Room Allocation page with cached authenticated session',
    { tag: ['@smoke', '@semester', '@departmentwise-room-allocation'] },
    async ({ page, departmentwiseRoomAllocationPage }) => {
      await departmentwiseRoomAllocationPage.goto();

      await expect(page).toHaveURL(/\/settings\/departmentroomlanding$/);
      await expect(departmentwiseRoomAllocationPage.mainContainer).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on allocation controls (see specs/09-semester-menu.md).
  test.fixme(
    'allocates rooms by department',
    { tag: ['@regression', '@semester', '@departmentwise-room-allocation'] },
    async ({ page, departmentwiseRoomAllocationPage }) => {
      await departmentwiseRoomAllocationPage.goto();
      await expect(page).toHaveURL(/\/settings\/departmentroomlanding$/);
      await expect(departmentwiseRoomAllocationPage.mainContainer).toBeVisible();
    },
  );
});
