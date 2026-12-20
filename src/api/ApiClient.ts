import { APIRequestContext, APIResponse as PlaywrightApiResponse } from '@playwright/test';
import { resolveRoute } from '@config/routes';
import { TIMEOUTS } from '@config/timeouts';
import type { ApiResponse } from '../types/user.types';

export class ApiClient {
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async get<T>(route: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    const response = await this.request.get(resolveRoute(route), {
      headers,
      timeout: TIMEOUTS.api,
    });
    return this.toTypedResponse<T>(response);
  }

  async post<T, B extends Record<string, unknown>>(
    route: string,
    data: B,
    headers?: Record<string, string>,
  ): Promise<ApiResponse<T>> {
    const response = await this.request.post(resolveRoute(route), {
      data,
      headers,
      timeout: TIMEOUTS.api,
    });
    return this.toTypedResponse<T>(response);
  }

  async put<T, B extends Record<string, unknown>>(
    route: string,
    data: B,
    headers?: Record<string, string>,
  ): Promise<ApiResponse<T>> {
    const response = await this.request.put(resolveRoute(route), {
      data,
      headers,
      timeout: TIMEOUTS.api,
    });
    return this.toTypedResponse<T>(response);
  }

  async delete<T>(route: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    const response = await this.request.delete(resolveRoute(route), {
      headers,
      timeout: TIMEOUTS.api,
    });
    return this.toTypedResponse<T>(response);
  }

  private async toTypedResponse<T>(response: PlaywrightApiResponse): Promise<ApiResponse<T>> {
    const contentType = response.headers()['content-type'] ?? '';
    let data: T;
    if (contentType.includes('application/json')) {
      data = (await response.json()) as T;
    } else {
      data = (await response.text()) as unknown as T;
    }
    return {
      status: response.status(),
      ok: response.ok(),
      url: response.url(),
      data,
    };
  }
}
