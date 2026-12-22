/** What Resend's error answers mean. Checked against https://resend.com/docs/api-reference/errors on 2026-12-21. */

export interface ResendError {
  name?: string;
  message?: string;
}

/** Reads an error answer's body; an unreadable one is an empty error. */
export async function readError(response: Response): Promise<ResendError> {
  const body: unknown = await response.json().catch(() => undefined);
  if (typeof body !== "object" || body === null) return {};
  const { name, message } = body as Record<string, unknown>;
  return {
    name: typeof name === "string" ? name : undefined,
    message: typeof message === "string" ? message : undefined,
  };
}

/**
 * True when Resend says it won't take this key at all. Resend uses the same `name` for other errors, so the message
 * decides:
 * - an unknown or deleted key: `validation_error` "API key is invalid", 401 when sending and 400 elsewhere;
 * - an inactive one: 403 `restricted_api_key` "API key is not active";
 * - a suspended one: 403 `suspended_api_key`; an empty one: 401 `missing_api_key`.
 */
export function isKeyRefused(status: number, error: ResendError): boolean {
  if (![400, 401, 403].includes(status)) return false;
  if (error.name === "missing_api_key" || error.name === "suspended_api_key") return true;
  return /\bapi key is (invalid|not active|suspended)\b/i.test(error.message ?? "");
}

/** True for the answer a good sending-only key gets on any endpoint but sending: 401 "restricted to only send emails". */
export function isSendingOnlyKey(status: number, error: ResendError): boolean {
  return status === 401 && error.name === "restricted_api_key" && /only send emails/i.test(error.message ?? "");
}
