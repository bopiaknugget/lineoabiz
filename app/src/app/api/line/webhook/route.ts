import { NextRequest, NextResponse } from "next/server";
import { verifyLineSignature } from "@/lib/line/verifySignature";
import { env } from "@/lib/env";
import { logger } from "@/lib/logger";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("x-line-signature");

  const isValid = verifyLineSignature({
    body,
    channelSecret: env.LINE_CHANNEL_SECRET,
    signature
  });

  if (!isValid) {
    logger.warn("Invalid LINE webhook signature");
    return new NextResponse("Invalid signature", { status: 401 });
  }

  const payload = JSON.parse(body);

  // MVP rule:
  // Save raw event first, return quickly, process AI asynchronously later.
  // Database persistence is intentionally left as the next Codex task.
  logger.info({ events: payload.events?.length ?? 0 }, "LINE webhook received");

  return NextResponse.json({ ok: true });
}
