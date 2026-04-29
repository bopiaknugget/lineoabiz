# Security Rules

## LINE Webhook
- Always verify `x-line-signature`.
- Use timing-safe comparison for signatures.
- Return 401 for invalid signatures.
- Do not log secrets.

## Secrets
- Never hardcode channel secret or access token.
- Use `.env` locally.
- Use encrypted storage for multi-tenant channel tokens in production.

## AI
- AI must not auto-send replies in MVP.
- AI-generated text must be saved as suggested reply.
- Admin must approve before sending.

## Tenant Isolation
- Always filter by `businessId`.
- Add tests for cross-tenant access before production.
