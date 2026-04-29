# CURRENT_STATE.md

## Current Focus
Build MVP for LINE OA Revenue Assistant.

## Current Milestone
MVP v0.1

## Completed
- Separated starter structure created.
- `/app` contains actual project code.
- `/context-md` contains project markdown context.
- Initial LINE webhook route placeholder exists.
- Initial Prisma schema exists.
- Dependencies installed in `/app` with `package-lock.json`.
- Prisma client initialization exists at `/app/src/lib/prisma.ts`.
- Local `/app/.env` and `/app/.env.example` exist for database, LINE, and nrok settings.
- Basic LINE webhook signature tests pass.
- Validation files exist.

## In Progress
- LINE webhook ingestion.
- Database persistence for raw webhook events.
- Conversation storage.

## Known Issues
- Webhook route currently verifies and logs only.
- Webhook events are not yet saved to database.
- `LINE_CHANNEL_ACCESS_TOKEN` is a placeholder in `/app/.env` because no access token was provided.
- Database schema is valid, but no migration has been created or applied yet.
- No dashboard yet.
- No AI suggested reply yet.
- No background queue yet.

## Next Tasks
1. Provide real `LINE_CHANNEL_ACCESS_TOKEN` in `/app/.env`.
2. Create and apply initial Prisma migration.
3. Save raw webhook events into `WebhookEvent`.
4. Add event hash idempotency.
5. Upsert customer from LINE userId.
6. Save text messages into conversation.
7. Add dashboard shell.

## Important Decisions
- AI must not auto-send replies in MVP.
- AI only creates suggested replies.
- Admin must approve before sending.
- PostgreSQL is the primary database.
- Prisma is used as ORM.
- Next.js is used for MVP fullstack implementation.
- MVP does not include RAG.
- Markdown context is separated from application code.
