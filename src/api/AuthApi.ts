import { ROUTES } from '@config/routes';
import type { ApiResponse } from '../types/user.types';
import { ApiClient } from './ApiClient';

export class AuthApi {
  private readonly client: ApiClient;

  constructor(client: ApiClient) {
    this.client = client;
  }

  async checkPortalReachable(): Promise<ApiResponse<string>> {
    return this.client.get<string>(ROUTES.home);
  }

  async isSessionValid(): Promise<boolean> {
    const response = await this.client.get<string>(ROUTES.dashboard);
    return response.ok && !response.url.endsWith('/rds_advising/');
  }
}
