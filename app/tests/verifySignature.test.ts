import crypto from "node:crypto";
import { describe, expect, it } from "vitest";
import { verifyLineSignature } from "../src/lib/line/verifySignature";

describe("verifyLineSignature", () => {
  it("returns true for valid signature", () => {
    const body = JSON.stringify({ events: [] });
    const channelSecret = "secret";
    const signature = crypto
      .createHmac("SHA256", channelSecret)
      .update(body)
      .digest("base64");

    expect(verifyLineSignature({ body, channelSecret, signature })).toBe(true);
  });

  it("returns false for invalid signature", () => {
    const body = JSON.stringify({ events: [] });

    expect(
      verifyLineSignature({
        body,
        channelSecret: "secret",
        signature: "invalid"
      })
    ).toBe(false);
  });

  it("returns false for missing signature", () => {
    const body = JSON.stringify({ events: [] });

    expect(
      verifyLineSignature({
        body,
        channelSecret: "secret",
        signature: null
      })
    ).toBe(false);
  });
});
