import crypto from "node:crypto";

export function verifyLineSignature(params: {
  body: string;
  channelSecret: string;
  signature: string | null;
}): boolean {
  if (!params.signature) return false;

  const expected = crypto
    .createHmac("SHA256", params.channelSecret)
    .update(params.body)
    .digest("base64");

  const expectedBuffer = Buffer.from(expected);
  const signatureBuffer = Buffer.from(params.signature);

  if (expectedBuffer.length !== signatureBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(
    expectedBuffer,
    signatureBuffer
  );
}
