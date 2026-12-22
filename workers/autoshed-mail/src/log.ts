/** One structured line per event. Pass only counts, codes, app names and HTTP statuses: never a message's contents. */
export function log(level: "info" | "warn" | "error", event: string, fields: Record<string, string | number> = {}): void {
  console[level]({ event, ...fields });
}

/** An error's class. Never its message, which could quote an address or a URL. */
export function errorName(error: unknown): string {
  return error instanceof Error || error instanceof DOMException ? error.name : typeof error;
}
