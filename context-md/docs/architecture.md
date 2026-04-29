# Architecture

## MVP Flow

```text
LINE User
→ LINE OA
→ LINE Platform Webhook
→ /app/src/app/api/line/webhook/route.ts
→ verify signature
→ save raw webhook event
→ upsert customer
→ save message
→ dashboard
→ AI suggested reply
→ admin approval
→ reply/send
```

## Main Components

- Next.js App Router
- LINE Messaging API
- PostgreSQL
- Prisma
- AI provider for summary and suggested reply
- Future queue for long-running tasks

## Context Separation

- `/app` = source code
- `/context-md` = markdown context docs, skills, validation, Obsidian templates
