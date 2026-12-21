export const TIMEOUTS = {
  short: 5_000,
  action: 15_000,
  navigation: 45_000,
  assertion: 10_000,
  api: 15_000,
  long: 30_000,
  test: 90_000,
} as const;

export type TimeoutKey = keyof typeof TIMEOUTS;
