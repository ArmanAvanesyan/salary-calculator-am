export const MSG_SET_CONFIG = "salary-calculator/v1/set-config" as const;
export const MSG_RESULT = "salary-calculator/v1/result" as const;

export function isAllowedOrigin(origin: string, allowlist: string[]): boolean {
  return allowlist.length > 0 && allowlist.includes(origin);
}

/** Never pass targetOrigin "*"; callers must supply an explicit origin. */
export function postMessageSafe(target: Window, message: unknown, targetOrigin: string): void {
  if (targetOrigin === "*") {
    throw new Error("postMessageSafe: target origin must not be *");
  }
  target.postMessage(message, targetOrigin);
}
