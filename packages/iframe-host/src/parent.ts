import type { CalculationRequest, CalculationResult } from "@salary/core";

import { MSG_RESULT, MSG_SET_CONFIG, postMessageSafe } from "./post-messaging.js";

import type { IframeChildResult } from "./child.js";

export type SalaryIframeParentHandle = {
  setConfig(config: CalculationRequest, locale?: string): void;
  subscribe(onResult: (payload: IframeChildResult) => void): () => void;
};

/**
 * Parent-side helper: send config into a same-origin (or trusted) child frame and receive structured results.
 * `childOrigin` must be the origin of the document loaded in the iframe (used to validate inbound messages).
 */
export function createSalaryIframeParent(options: {
  iframe: HTMLIFrameElement;
  childOrigin: string;
}): SalaryIframeParentHandle {
  const { iframe, childOrigin } = options;

  function setConfig(config: CalculationRequest, locale?: string): void {
    const win = iframe.contentWindow;
    if (!win) return;
    postMessageSafe(win, { type: MSG_SET_CONFIG, config, locale }, childOrigin);
  }

  function subscribe(onResult: (payload: IframeChildResult) => void): () => void {
    const handler = (event: MessageEvent) => {
      if (event.source !== iframe.contentWindow) return;
      if (event.origin !== childOrigin) return;
      const data = event.data as {
        type?: string;
        ok?: boolean;
        result?: CalculationResult;
        error?: string;
      } | null;
      if (!data || typeof data !== "object" || data.type !== MSG_RESULT) return;
      if (data.ok === true && data.result !== undefined) {
        onResult({ ok: true, result: data.result });
        return;
      }
      if (data.ok === false && typeof data.error === "string") {
        onResult({ ok: false, error: data.error });
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }

  return { setConfig, subscribe };
}
