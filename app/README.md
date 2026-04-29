# App Folder

This folder contains only the application code for the LINE OA Revenue Assistant MVP.

## Start

```bash
npm install
cp .env.example .env
npm run dev
```

## LINE Webhook URL for Local Test

If local app runs on port 3000:

```bash
ngrok http 3000
```

Set this in LINE Developers Console:

```text
https://YOUR_NGROK_DOMAIN/api/line/webhook
```

## Context Docs

Markdown context files are intentionally separated in:

```text
../context-md/
```

Do not mix raw notes into this app folder unless Codex needs them for the current task.
