Read AGENTS.md, CURRENT_STATE.md, PRODUCT_SPEC.md, and docs/skills/implement-feature.md only.

Goal:
Bootstrap the MVP project foundation.

Tasks:
1. Create or verify Next.js TypeScript app structure
2. Install required dependencies if missing
3. Add Prisma setup
4. Create initial database schema
5. Add LINE webhook route placeholder
6. Add .env
7. Add basic tests if possible
8. Update CURRENT_STATE.md

Strict constraints:
- Do not implement AI auto-reply
- Do not implement RAG
- Do not implement payment
- Do not scan unrelated files
- Make small safe changes
- Stop and report if a command requires external credentials
- This project use nrok as gateway 
- use command 'nrok 3000' for testing project

Remark : credential in env file
NROK_URL = https://46fb-2405-9800-b530-f17d-31a1-6878-1387-26cd.ngrok-free.app
LINE_OA_ACCOUNT = @671chqpg
LINE_CHANNEL_ID = 2009930056
LINE_CHANNEL_SECRET = ff47c4f341e48900e667025d637c393f