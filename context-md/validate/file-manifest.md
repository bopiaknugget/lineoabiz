# File Manifest

## App Files

| File | Purpose | Required |
|---|---|---|
| app/package.json | Node project config | Yes |
| app/.env.example | Environment variable template | Yes |
| app/prisma/schema.prisma | Initial database schema | Yes |
| app/src/app/api/line/webhook/route.ts | LINE webhook endpoint | Yes |
| app/src/lib/line/verifySignature.ts | LINE signature validation helper | Yes |
| app/tests/verifySignature.test.ts | Signature validation tests | Yes |

## Context Files

| File | Purpose | Required |
|---|---|---|
| context-md/root-context/AGENTS.md | Codex/agent rules | Yes |
| context-md/root-context/CURRENT_STATE.md | Current project memory | Yes |
| context-md/root-context/PRODUCT_SPEC.md | MVP product scope | Yes |
| context-md/root-context/REPORT_TEMPLATE.md | Report output format | Yes |

## Docs

| File | Purpose | Required |
|---|---|---|
| context-md/docs/architecture.md | Architecture overview | Yes |
| context-md/docs/database.md | Database design | Yes |
| context-md/docs/security.md | Security rules | Yes |

## Skills

| File | Purpose | Required |
|---|---|---|
| context-md/docs/skills/implement-feature.md | Feature implementation workflow | Yes |
| context-md/docs/skills/fix-bug.md | Bug fixing workflow | Yes |
| context-md/docs/skills/run-test.md | Test workflow | Yes |
| context-md/docs/skills/create-report.md | Report generation workflow | Yes |

## Validation

| File | Purpose | Required |
|---|---|---|
| context-md/validate/checklist.md | Validation checklist | Yes |
| context-md/validate/file-manifest.md | Required file map | Yes |
| context-md/validate/report.md | Latest validation result | Yes |
