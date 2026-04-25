# VseZaimi Telegram Bot — bot-host package

This is a flat, single-folder, ready-to-upload version of your bot. No pnpm,
no monorepo, no workspace dependencies. Works on any Node.js >= 20 host
(bot-hosting.net, sparkedhost, discloud, Pylex, a normal VPS, etc.).

## What's inside

```
bothost-package/
├── index.ts              # entry point (just calls startBot)
├── bot.ts                # full bot logic (4174 lines, identical to your repo)
├── db.ts                 # SQLite + Drizzle setup + auto-creates tables on first run
├── lib/logger.ts         # pino logger
├── assets/welcome.png    # default welcome image
├── package.json          # plain npm package, no workspaces
├── tsconfig.json
├── .env.example          # rename to .env and fill in
└── README.md
```

## How to deploy on a typical bot host

1. **Zip this folder** (or push it to a fresh GitHub repo).
2. **Upload / connect it** on your bot host.
3. In the host's environment / secrets panel, set:
   - `TELEGRAM_BOT_TOKEN` — your bot token from @BotFather (REVOKE the old one
     first, it was shared in plain chat).
   - `BOT_OWNER_ID` — your numeric Telegram user ID (defaults to 7900265965).
   - `OWNER_EMAIL` — optional, used by the contact button.
   - `NODE_ENV=production`
4. **Install command:** `npm install` (the host usually runs this automatically).
5. **Start command:** `npm start`  (this runs `tsx index.ts`).
6. Make sure the host gives you **24/7 always-on hosting**, not a sleeping
   serverless plan. Long-polling Telegram bots must keep the process alive.

That's it. On first start `db.ts` will create `data/bot.db` automatically and
seed it with the default offer links from `bot.ts`.

## Local test

```bash
cp .env.example .env
# put your real token in .env
npm install
npm start
```

You should see:

```
Telegram bot started (long polling)
Bot identity loaded { username: 'VseZaimi_bot' }
Loaded persisted bot state from database { links: 15, users: 0 }
Broadcast scheduler started (poll: 30s)
```

Then message your bot — `/start` should reply with the welcome card.

## Common gotchas

- **`TELEGRAM_BOT_TOKEN environment variable is required`** — you forgot to set
  the token on the host.
- **`Conflict: terminated by other getUpdates request`** — the bot is running
  in two places at once (e.g. on Replit + on the bot host). Stop one of them.
- **`better-sqlite3` build fails** — your host doesn't have build tools for
  native modules. Pick a host that supports native modules (most do), or
  switch to a plain JSON file for storage.
- **Bot starts fine but doesn't reply** — the host might be sleeping the
  process. You need an always-on plan.
