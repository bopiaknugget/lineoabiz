# Database Design

## Core Models
- Business
- LineChannel
- Customer
- Conversation
- Message
- SuggestedReply
- Booking
- WebhookEvent

## Rules
- Every tenant-owned table must include `businessId`.
- Avoid cross-tenant queries.
- Use indexes on `businessId`, `customerId`, and `conversationId`.
- Store raw webhook events for debugging and replay.
- Use event hash/idempotency to avoid duplicate processing.
