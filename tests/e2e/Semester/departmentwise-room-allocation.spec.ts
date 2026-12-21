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

  test(
    'opens departmentwise room allocation view for a selected semester',
    { tag: ['@regression', '@semester', '@departmentwise-room-allocation'] },
    async ({ page, departmentwiseRoomAllocationPage }) => {
      await departmentwiseRoomAllocationPage.goto();

      const [openResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/settings/departmentroom') && res.request().method() === 'POST',
        ),
        departmentwiseRoomAllocationPage.openAllocationForFirstSemester(),
      ]);

      expect(openResponse.status()).toBeLessThan(400);
      await expect(page).toHaveURL(/\/settings\/departmentroom\/?$/);
    },
  );
});
