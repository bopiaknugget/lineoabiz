# LINE OA Revenue Assistant — Separated Starter

This starter separates application code from project context files.

## Folder Layout

```text
line-oa-separated-starter/
├── app/                  # Actual application project code
└── context-md/           # Markdown docs, Codex rules, skills, validation, Obsidian templates
```

## Recommended Usage

1. Open `app/` as the coding project.
2. Keep `context-md/` as the context/documentation area.
3. When using Codex, copy or reference only the specific markdown files needed from `context-md/root-context` and `context-md/docs/skills`.
4. Do not ask Codex to read the entire `context-md/` folder by default.

## Context-Saving Rule

Codex should normally read only:

```text
context-md/root-context/AGENTS.md
context-md/root-context/CURRENT_STATE.md
one relevant skill file from context-md/docs/skills/
specific app files required by the task
```
