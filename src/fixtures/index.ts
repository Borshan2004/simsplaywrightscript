import { mergeTests } from '@playwright/test';
import { apiTest } from './api.fixture';
import { authTest } from './auth.fixture';
import { pagesTest } from './pages.fixture';

export const test = mergeTests(authTest, pagesTest, apiTest);
export { expect } from '@playwright/test';
