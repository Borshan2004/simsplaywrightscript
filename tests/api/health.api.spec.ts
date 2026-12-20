import { expect, test } from '@fixtures';

test.describe('RDS Advising Portal Health API', () => {
  test(
    'portal base URL responds cleanly',
    { tag: ['@smoke', '@api'] },
    async ({ authApi }) => {
      const response = await authApi.checkPortalReachable();

      expect(response.ok).toBe(true);
      expect(response.status).toBeLessThan(400);
    },
  );
});
