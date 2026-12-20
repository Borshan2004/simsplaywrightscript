export const TIMEOUTS = {
  short: 5_000,
  action: 10_000,
  navigation: 20_000,
  assertion: 10_000,
  api: 15_000,
  long: 30_000,
} as const;

export type TimeoutKey = keyof typeof TIMEOUTS;
