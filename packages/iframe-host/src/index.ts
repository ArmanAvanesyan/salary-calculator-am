export type { CalculationResult } from "@salary/core";

export { mountIframeChild, type IframeChildResult } from "./child.js";
export { createSalaryIframeParent, type SalaryIframeParentHandle } from "./parent.js";
export {
  isAllowedOrigin,
  MSG_RESULT,
  MSG_SET_CONFIG,
  postMessageSafe
} from "./post-messaging.js";

export const iframeHostStatus = {
  implemented: true,
  note: "Iframe child + parent helpers with explicit postMessage origins."
};
