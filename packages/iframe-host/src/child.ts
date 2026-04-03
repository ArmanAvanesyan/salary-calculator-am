import "@salary/web-component";

import type { CalculationResult } from "@salary/core";

import { isAllowedOrigin, MSG_RESULT, MSG_SET_CONFIG, postMessageSafe } from "./post-messaging.js";

export type IframeChildResult =
  | { ok: true; result: CalculationResult }
  | { ok: false; error: string };

function currentWidget(): HTMLElement | null {
  const el = document.querySelector("salary-calculator");
  return el instanceof HTMLElement ? el : null;
}

/**
 * Run inside the iframe document: listen for config messages from the parent and emit calculation results.
 * Parent origin must match `allowedParentOrigins` (from your embed allowlist).
 *
 * If `<salary-calculator>` is not in the DOM yet (e.g. React mounts it after first paint), config is held
 * until the element appears; `salary-calculated` is listened for on `document` (event bubbles).
 */
export function mountIframeChild(options: { allowedParentOrigins: string[] }): void {
  let trustedParentOrigin: string | null = null;
  let pending: { config: unknown; locale?: string } | null = null;

  function reply(payload: IframeChildResult): void {
    if (!trustedParentOrigin) return;
    postMessageSafe(window.parent, { type: MSG_RESULT, ...payload }, trustedParentOrigin);
  }

  function applyConfig(config: unknown, locale?: string): "applied" | "no-widget" | "error" {
    const widget = currentWidget();
    if (!widget) return "no-widget";
    try {
      widget.setAttribute("config", JSON.stringify(config));
      if (locale !== undefined) {
        widget.setAttribute("locale", String(locale));
      }
      return "applied";
    } catch {
      reply({ ok: false, error: "Invalid config payload" });
      return "error";
    }
  }

  function flushPending(): void {
    if (!pending) return;
    const outcome = applyConfig(pending.config, pending.locale);
    if (outcome === "applied" || outcome === "error") {
      pending = null;
    }
  }

  const mo = new MutationObserver(flushPending);
  mo.observe(document.documentElement, { childList: true, subtree: true });

  window.addEventListener("message", (event: MessageEvent) => {
    if (event.source !== window.parent) return;
    if (!isAllowedOrigin(event.origin, options.allowedParentOrigins)) return;

    trustedParentOrigin = event.origin;

    const data = event.data as { type?: string; config?: unknown; locale?: string } | null;
    if (!data || typeof data !== "object" || data.type !== MSG_SET_CONFIG) return;

    pending = { config: data.config, locale: data.locale };
    flushPending();
  });

  document.addEventListener("salary-calculated", (e: Event) => {
    const t = e.target;
    if (!(t instanceof HTMLElement) || t.tagName !== "SALARY-CALCULATOR") return;
    const ce = e as CustomEvent<CalculationResult>;
    reply({ ok: true, result: ce.detail });
  });

  flushPending();
}
