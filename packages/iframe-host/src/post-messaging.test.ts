import { describe, expect, it, vi } from "vitest";

import { postMessageSafe } from "./post-messaging.js";

describe("postMessageSafe", () => {
  it("rejects * target origin", () => {
    const postMessage = vi.fn();
    const target = { postMessage } as unknown as Window;
    expect(() => postMessageSafe(target, { x: 1 }, "*")).toThrow();
    expect(postMessage).not.toHaveBeenCalled();
  });

  it("forwards explicit origin", () => {
    const postMessage = vi.fn();
    const target = { postMessage } as unknown as Window;
    postMessageSafe(target, { a: 1 }, "https://example.com");
    expect(postMessage).toHaveBeenCalledWith({ a: 1 }, "https://example.com");
  });
});
