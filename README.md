# LINE OA Revenue Assistant

Developer starter for a LINE Official Account revenue assistant MVP. The project is organized so application code stays in `app/`, while product notes, architecture notes, validation reports, and Codex context stay in `context-md/`.

The current implementation is intentionally small: it exposes a LINE webhook endpoint, verifies the LINE request signature, logs accepted events, and defines the database schema for the next persistence layer.

## Repository Layout

```text
line-oa-separated-starter/
├── app/                  # Next.js application code
├── context-md/           # Project context, architecture docs, skills, reports
├── CONTEXT.md            # How to use this separated starter
├── start-task.md         # Task kickoff notes
└── README.md             # Developer documentation
```

Use `app/` as the actual coding project. Use `context-md/` only as supporting documentation and planning context.

## Technology Stack

- Next.js App Router for the web application and API routes.
- TypeScript with strict compiler settings.
- LINE Messaging API SDK dependency for future LINE API calls.
- Prisma ORM with PostgreSQL as the database.
- Zod for environment variable validation.
- Pino for structured server logs.
- Vitest for unit tests.

## Local Setup

Run all application commands from the `app/` folder:

```bash
cd app
npm install
copy .env.example .env
npm run dev
```

On macOS or Linux, use:

```bash
cp .env.example .env
```

Then edit `app/.env` with real values:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/line_oa_app"
LINE_CHANNEL_ID=""
LINE_CHANNEL_SECRET=""
LINE_CHANNEL_ACCESS_TOKEN=""
LINE_OA_ACCOUNT=""
NROK_URL=""
AI_PROVIDER="thai_llm"
AI_API_KEY=""
```

The webhook route requires `LINE_CHANNEL_SECRET` because every incoming webhook request is validated with LINE's `x-line-signature` header.

## Useful Commands

```bash
cd app
npm run dev         # Start local Next.js dev server
npm run build       # Build the application
npm run start       # Start production build
npm run typecheck   # Run TypeScript type checking
npm run test        # Run Vitest tests
npm run test:watch  # Run Vitest in watch mode
```

The `lint` script is defined as `next lint`, but recent Next.js versions may require an updated lint command depending on the installed Next.js release.

## LINE Webhook Testing

Start the app:

```bash
cd app
npm run dev
```

Expose local port `3000` with ngrok:

```bash
ngrok http 3000
```

Set the LINE Developers Console webhook URL to:

```text
https://YOUR_NGROK_DOMAIN/api/line/webhook
```

When LINE sends a webhook request, the app receives it at `app/src/app/api/line/webhook/route.ts`.

## Request Flow

```text
LINE user
-> LINE Official Account
-> LINE Platform webhook
-> POST /api/line/webhook
-> read raw request body
-> verify x-line-signature
-> reject invalid requests with 401
-> parse JSON payload
-> log event count
-> return { ok: true }
```

The current route does not write webhook data to the database yet. The intended next step is to persist raw events in `WebhookEvent`, then create or update customers, conversations, and messages.

## Code Walkthrough

### `app/src/app/api/line/webhook/route.ts`

This file defines the LINE webhook API route.

```ts
export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("x-line-signature");
```

The route reads the raw body as text instead of calling `req.json()` first. This is important because LINE signatures are calculated from the exact raw request body. If the body is parsed and re-serialized before verification, the signature check can fail.

```ts
const isValid = verifyLineSignature({
  body,
  channelSecret: env.LINE_CHANNEL_SECRET,
  signature
});
```

The route delegates signature verification to `verifyLineSignature`. The channel secret comes from the validated environment object in `env.ts`.

```ts
if (!isValid) {
  logger.warn("Invalid LINE webhook signature");
  return new NextResponse("Invalid signature", { status: 401 });
}
```

Invalid webhook requests are rejected before parsing or processing the payload. This protects the route from fake LINE requests.

```ts
const payload = JSON.parse(body);
logger.info({ events: payload.events?.length ?? 0 }, "LINE webhook received");
return NextResponse.json({ ok: true });
```

After verification, the route parses the JSON payload, logs the number of events, and returns quickly. The current MVP placeholder does not yet persist events or process AI responses.

### `app/src/lib/line/verifySignature.ts`

This file contains the LINE signature verification helper.

```ts
const expected = crypto
  .createHmac("SHA256", params.channelSecret)
  .update(params.body)
  .digest("base64");
```

LINE signs webhook requests with HMAC-SHA256 using the channel secret. The helper recreates the expected signature from the raw body and configured secret.

```ts
if (expectedBuffer.length !== signatureBuffer.length) {
  return false;
}

return crypto.timingSafeEqual(expectedBuffer, signatureBuffer);
```

The length check prevents `timingSafeEqual` from throwing when buffers differ in size. `timingSafeEqual` avoids leaking comparison timing details that could be used to guess a valid signature.

### `app/src/lib/env.ts`

This file validates required environment variables at runtime with Zod.

Required variables:

- `DATABASE_URL`
- `LINE_CHANNEL_SECRET`
- `LINE_CHANNEL_ACCESS_TOKEN`

Optional variables:

- `LINE_CHANNEL_ID`
- `LINE_OA_ACCOUNT`
- `NROK_URL`
- `AI_PROVIDER`
- `AI_API_KEY`

`AI_PROVIDER` defaults to `thai_llm`. If a required value is missing, `envSchema.parse(...)` throws during server startup or route execution, making configuration errors visible early.

Note: the variable is currently named `NROK_URL` in code and `.env.example`. If the intended spelling is `NGROK_URL`, update both files together.

### `app/src/lib/logger.ts`

This file creates a shared Pino logger:

```ts
export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info"
});
```

Use this logger for server-side events instead of `console.log`. The log level can be changed with `LOG_LEVEL`, for example `debug`, `info`, `warn`, or `error`.

### `app/src/lib/prisma.ts`

This file creates the Prisma client.

```ts
const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};
```

In development, Next.js hot reload can re-run modules many times. Creating a new Prisma client on every reload can exhaust database connections. This module stores the client on `globalThis` outside production so the same client can be reused.

```ts
log:
  process.env.NODE_ENV === "development"
    ? ["query", "error", "warn"]
    : ["error"]
```

Development logs include queries, errors, and warnings. Production logs only include errors.

### `app/tests/verifySignature.test.ts`

This file verifies the signature helper behavior:

- valid signatures return `true`
- invalid signatures return `false`
- missing signatures return `false`

These tests protect the most security-sensitive part of the current webhook implementation.

## Database Schema

The Prisma schema is in `app/prisma/schema.prisma`.

### `Business`

Represents one tenant or customer business using the assistant. Most business-owned data links back to this model with `businessId`.

Relations:

- `LineChannel[]`
- `Customer[]`
- `Conversation[]`
- `Booking[]`

### `LineChannel`

Stores LINE channel configuration for a business.

Important fields:

- `channelId`
- `channelName`
- `channelSecret`
- `channelAccessToken`

In production, channel secrets and access tokens should be encrypted instead of stored as plain text.

### `Customer`

Represents a LINE user connected to a business.

Important fields:

- `businessId`
- `lineUserId`
- `displayName`
- `pictureUrl`

The schema uses `@@unique([businessId, lineUserId])` so the same LINE user can exist under different businesses without cross-tenant conflict.

### `Conversation`

Groups messages for one customer and business.

Important fields:

- `status`
- `lastMessageAt`
- `aiSummary`

This model is intended to power the admin inbox, conversation history, and AI summary features.

### `Message`

Stores individual inbound or outbound messages.

Important fields:

- `direction`
- `messageType`
- `text`
- `rawPayload`
- `lineMessageId`

`rawPayload` keeps the original LINE event details for debugging and replay.

### `SuggestedReply`

Stores AI-generated reply drafts.

Important fields:

- `content`
- `confidence`
- `status`

The MVP rule is that AI must not auto-send replies. Suggested replies should stay as drafts until an admin approves them.

### `Booking`

Stores appointments or bookings created from conversations.

Important fields:

- `title`
- `startTime`
- `endTime`
- `status`
- `note`

### `WebhookEvent`

Stores raw webhook events before deeper processing.

Important fields:

- `eventHash`
- `source`
- `rawPayload`
- `processedAt`

`eventHash` is unique and should be used for idempotency so duplicate LINE events are not processed twice.

## Current Implementation Status

Implemented:

- App and context folders are separated.
- LINE webhook route exists.
- LINE webhook signature verification exists.
- Environment validation exists.
- Shared Prisma client exists.
- Initial Prisma schema exists.
- Signature verification tests exist.

Not implemented yet:

- Prisma migration files.
- Saving raw webhook events to `WebhookEvent`.
- Event hash/idempotency logic.
- Customer upsert from LINE source user ID.
- Conversation and message persistence.
- Dashboard UI.
- AI summaries.
- AI suggested replies.
- Admin approval flow.
- Background queue for longer processing.

## Recommended Next Development Steps

1. Create and apply the initial Prisma migration.
2. Update the webhook route to save raw LINE events in `WebhookEvent`.
3. Add event hashing so webhook processing is idempotent.
4. Upsert `Customer` records from LINE user IDs.
5. Create or update `Conversation` records.
6. Save text messages to `Message`.
7. Add tests for webhook persistence and duplicate event handling.
8. Build the admin dashboard shell.

## Security Notes

- Always verify `x-line-signature` before parsing or processing LINE webhook payloads.
- Never log `LINE_CHANNEL_SECRET` or `LINE_CHANNEL_ACCESS_TOKEN`.
- Use `businessId` filters on tenant-owned queries.
- Do not auto-send AI replies in the MVP.
- Store AI output as `SuggestedReply` and require admin approval before sending.
- Encrypt channel secrets and access tokens before production multi-tenant use.

## Context Files

Project context lives under `context-md/`.

Important files:

- `context-md/root-context/PRODUCT_SPEC.md`
- `context-md/root-context/CURRENT_STATE.md`
- `context-md/docs/architecture.md`
- `context-md/docs/database.md`
- `context-md/docs/security.md`

These files explain the intended product and future implementation direction. They are not runtime application code.
