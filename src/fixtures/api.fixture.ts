import { test as base } from '@playwright/test';
import { ApiClient } from '@api/ApiClient';
import { AuthApi } from '@api/AuthApi';

export interface ApiFixtures {
  apiClient: ApiClient;
  authApi: AuthApi;
}

export const apiTest = base.extend<ApiFixtures>({
  apiClient: async ({ request }, use) => {
    await use(new ApiClient(request));
  },
  authApi: async ({ apiClient }, use) => {
    await use(new AuthApi(apiClient));
  },
});
