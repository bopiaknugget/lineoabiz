# Validation Checklist

## Required Top-Level Folders
- [ ] app/
- [ ] context-md/

## Required App Files
- [ ] app/package.json
- [ ] app/.env.example
- [ ] app/next.config.ts
- [ ] app/tsconfig.json
- [ ] app/prisma/schema.prisma
- [ ] app/src/app/api/line/webhook/route.ts
- [ ] app/src/lib/line/verifySignature.ts
- [ ] app/tests/verifySignature.test.ts

## Required Context Files
- [ ] context-md/root-context/AGENTS.md
- [ ] context-md/root-context/CURRENT_STATE.md
- [ ] context-md/root-context/PRODUCT_SPEC.md
- [ ] context-md/root-context/REPORT_TEMPLATE.md

## Required Docs
- [ ] context-md/docs/architecture.md
- [ ] context-md/docs/database.md
- [ ] context-md/docs/security.md

## Required Skills
- [ ] context-md/docs/skills/implement-feature.md
- [ ] context-md/docs/skills/fix-bug.md
- [ ] context-md/docs/skills/run-test.md
- [ ] context-md/docs/skills/create-report.md

## Required Validation Files
- [ ] context-md/validate/checklist.md
- [ ] context-md/validate/file-manifest.md
- [ ] context-md/validate/report.md

## Code Validation
- [ ] Project installs
- [ ] Typecheck passes
- [ ] Tests pass or failures documented
- [ ] No hardcoded secrets
- [ ] `.env.example` exists
- [ ] LINE webhook signature validation exists
- [ ] MVP does not auto-send AI replies

## Context-Saving Validation
- [ ] Markdown context is separated from `/app`
- [ ] AGENTS.md is short enough to read frequently
- [ ] CURRENT_STATE.md is updated
- [ ] Skills are limited to essential workflows
