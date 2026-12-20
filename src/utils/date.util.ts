/**
 * Formats a Date instance as an ISO-8601 UTC string (YYYY-MM-DDTHH:mm:ss.sssZ).
 */
export function formatIsoUtc(date: Date = new Date()): string {
  return date.toISOString();
}

/**
 * Formats a Date instance as YYYY-MM-DD in UTC.
 */
export function formatUtcDateOnly(date: Date = new Date()): string {
  return date.toISOString().slice(0, 10);
}
