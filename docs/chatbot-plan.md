# Future feature: "Ask about me" chatbot

> **Status: planned, not implemented.** This document records the intended
> architecture so today's choices don't block it.

## Goal

Visitors (recruiters, mostly) can ask a chat widget questions such as "What has Reino built
with Python?" or "Does he have work experience?" and get answers grounded in the site's own
content.

## Constraints

- The site is **static** (GitHub Pages): no server code runs there.
- An **LLM API key must never reach the browser**, so the key lives in a separate serverless
  backend and the frontend only talks to that backend.
- Everything must stay free (or free-tier) and cheap to abuse-proof.

## Architecture

```
┌──────────────────────┐   POST /chat {messages}    ┌─────────────────────────┐
│ GitHub Pages (static)│ ─────────────────────────▶ │ Serverless function     │
│  Astro site          │                            │ (Cloudflare Worker /    │
│  <ChatWidget/> island│ ◀───────────────────────── │  Vercel function)       │
└──────────────────────┘    streamed answer         │  • holds LLM API key    │
          ▲                                         │  • system prompt + KB   │
          │ build step                              │  • rate limit, CORS     │
┌──────────────────────┐                            └───────────┬─────────────┘
│ knowledge.md / .json │ ── deployed with the function ──▶      │ LLM API call
│ (generated from      │                                        ▼
│  content collections)│                                   LLM provider
└──────────────────────┘
```

### 1. Knowledge base (build step)

All "about me" facts already live in Astro content collections (`src/content/*`) and
`src/config/site.ts`. A small build script (or an Astro endpoint such as
`src/pages/knowledge.json.ts`) will flatten them into a single `knowledge.md`/`.json`:
projects (with Markdown bodies), experience, education, military service, certificates,
sports, and the bio. Entries marked `placeholder: true` are **excluded**.

The whole file is small (a few thousand tokens), so the backend can put it directly in the
system prompt. No vector database or embeddings are needed at this scale.

### 2. Backend (separate repo or `/worker` folder)

- **Cloudflare Workers** (free tier) or a Vercel function, whichever is simpler at the time.
- Holds `LLM_API_KEY` as a platform **secret** (never in git, never in frontend code).
- Receives the visitor's messages, prepends a system prompt: "Answer only from the
  knowledge below. If it isn't there, say you don't know and suggest contacting Reino."
- Calls the LLM and streams the answer back.
- Protections: CORS locked to `https://reinoanipuro.github.io`, per-IP rate limiting,
  max message length and history length, a hard monthly spend cap at the provider.

### 3. Frontend widget

- A floating button + chat panel implemented as an **Astro island**
  (`<ChatWidget client:idle />`, using a lightweight framework or plain Web Components) so
  it adds no JavaScript cost until the browser is idle.
- Mounted in the reserved `#chat-widget-root` element at the end of `<body>` in
  `src/layouts/Layout.astro`.
- The backend URL is a public build-time config value (e.g. `PUBLIC_CHAT_API_URL`); it is
  not a secret.
- Accessibility: focus trap in the open panel, `Esc` to close, `aria-live` for new
  messages, respects `prefers-reduced-motion` and the site's light/dark theme tokens.

## What is already done for this

- Content is structured and centralized (Zod-validated collections + `site.ts`).
- A `placeholder` flag on every collection makes it easy to exclude unfinished content.
- The layout has a reserved, empty mount point for the widget.
- Nothing in the current setup (static output, no server adapter, no secrets) blocks adding it.

## Open decisions (for later)

- Cloudflare Worker vs. Vercel function.
- Which LLM and model (cost vs. quality; a small, cheap model is enough here).
- Whether to log questions (privacy notice needed if so; default: don't).
