# AGENTS.md

## Project Goal
Build a LINE OA Revenue Assistant for Thai service businesses.
The app helps businesses capture conversations, reduce lost leads, manage bookings, and create AI suggested replies for admins.

## Folder Rule
Application code is in `/app`.
Markdown context files are in `/context-md`.

## Working Rules
- Read `CURRENT_STATE.md` before starting.
- Read only docs relevant to the task.
- Do not scan unrelated files unless needed.
- Make the smallest safe change.
- Do not rewrite large modules without explicit instruction.
- Do not hardcode secrets.
- Keep all data tenant-isolated by `business_id`.
- Add or update tests for critical logic.
- Run relevant checks when possible.
- Summarize changed files and test results.

## Product Rules
- AI must not auto-send messages to customers in MVP.
- AI may only create suggested replies.
- Admin must approve before sending.
- LINE webhook signature must always be verified.
- Webhook handlers must return quickly.
- Long-running AI work should be moved to background processing when introduced.
- MVP does not include RAG. Add structured knowledge base first, then RAG later if needed.

## Context Rules
- Use `PRODUCT_SPEC.md` for product scope.
- Use `docs/architecture.md` only for architecture changes.
- Use `docs/database.md` only for schema/database work.
- Use `docs/security.md` only for auth/security work.
- Use `docs/skills/*` only when the task matches that skill.
- Use `validate/checklist.md` before marking major tasks complete.

## Done Criteria
- Code compiles.
- Tests pass or failures are documented.
- Changed files are summarized.
- `CURRENT_STATE.md` is updated if project state changed.
- `validate/report.md` is updated for major validation tasks.
