import { env } from './env';

export const ROUTES = {
  home: './',
  login: './',
  dashboard: 'dashboard',
  advising: 'advising',
} as const;

export type RouteKey = keyof typeof ROUTES;

/**
 * Resolves a relative route path against the subpath-safe BASE_URL.
 */
export function resolveRoute(route: string): string {
  const normalized = route.startsWith('/') ? route.slice(1) : route;
  return new URL(normalized, env.BASE_URL).toString();
}
