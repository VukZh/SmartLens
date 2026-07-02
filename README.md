# SmartLens

**Crypto analytics platform with RAG-powered AI insights.**

SmartLens is a full-stack crypto screener and research tool. It tracks the top coins, streams live prices and charts, runs an AI analyst grounded in real market data (prices, macro indicators, an economic calendar, and semantically-retrieved news), and pushes price alerts to the web and Telegram.

## Features

- **Screener** — server-side paginated/sorted/filtered table of top coins (market cap, price changes, market-cap change, liquidity/turnover, circulating supply, volatility).
- **Live charts** — OHLCV candlestick charts for watchlisted coins, sourced from Binance Futures, with live polling and click-to-set price alerts.
- **AI analyst** — a Gemini-powered assistant that explains market moves using only provided data (current prices, macro context, economic calendar, and RAG-retrieved news), with a scoped, anti-injection system prompt.
- **Price alerts** — user-defined above/below alerts evaluated in the worker and delivered over a GraphQL WebSocket subscription (in-app toast) and Telegram.
- **Macro panel** — Fear & Greed index, major indices (S&P 500, Nasdaq, Russell, DXY, gold, oil) and upcoming high-impact economic events.

## Monorepo layout

Managed with **npm workspaces** (`packages/*`).

| Package | Name | Role |
|---|---|---|
| `packages/backend` | `@smartlens/backend` | NestJS + GraphQL API (auth, coins, AI analyst, macro, alert subscriptions). Serves `/graphql` on port **3000**. |
| `packages/frontend` | `@smartlens/frontend` | React 19 + Vite + Mantine + Apollo Client SPA on port **5173**. |
| `packages/worker` | `@smartlens/worker` | NestJS application-context worker. Cron + BullMQ jobs: coin sync (CoinGecko), news ingestion (RSS → embeddings), macro sync (Fear & Greed + Yahoo Finance), economic calendar sync, alert evaluation. |
| `packages/notification` | `@smartlens/notification` | NestJS microservice. Consumes a BullMQ queue and sends alerts to Telegram. |
| `packages/shared` | `@smartlens/shared` | Shared library: the generated **Prisma client** and shared calculations (volatility, liquidity). Must be built before the backend/worker can import it. |

## Tech stack

- **Backend:** NestJS 11, GraphQL (code-first, Apollo Server), Prisma 7, `graphql-ws` subscriptions, Passport JWT, argon2.
- **Data:** PostgreSQL + **pgvector** (RAG embeddings), Redis (cache, BullMQ queues, pub/sub).
- **Frontend:** React 19, Vite, Mantine v9, Apollo Client v4, `lightweight-charts`, GraphQL Code Generator.
- **Worker/integrations:** BullMQ, `@nestjs/schedule`, CoinGecko, Binance Futures, Yahoo Finance, RSS feeds, an economic-calendar feed, Google **Gemini** (analysis + embeddings), Telegram Bot API.

## Prerequisites

- **Node.js** 20+ and npm
- **Docker** (for PostgreSQL + Redis)
- API keys: **Google Gemini** (required for AI/embeddings), **Telegram bot token** (optional, for Telegram alerts)

## Getting started

### 1. Install dependencies

From the repo root (installs all workspaces):

```bash
npm install
```

### 2. Start infrastructure (PostgreSQL + Redis)

```bash
docker compose up -d
```

This launches:
- `smartlens-db` — PostgreSQL with the pgvector extension on port **5432** (user `user`, password `password`, db `smartlens`).
- `smartlens-redis` — Redis on port **6379**.

### 3. Configure environment variables

Create a `.env` file in each package. Suggested local values:

**`packages/backend/.env`**
```
DATABASE_URL=postgresql://user:password@localhost:5432/smartlens?schema=public
GEMINI_API_KEY=your_gemini_key
JWT_SECRET=some_long_random_secret
REDIS_HOST=localhost
REDIS_PORT=6379
```

**`packages/worker/.env`**
```
DATABASE_URL=postgresql://user:password@localhost:5432/smartlens?schema=public
GEMINI_API_KEY=your_gemini_key
REDIS_HOST=localhost
REDIS_PORT=6379
COINGECKO_API_URL=https://api.coingecko.com/api/v3
FNG_URL=https://api.alternative.me/fng/
ECONOMIC_CALENDAR_URL=https://nfs.faireconomy.media/ff_calendar_thisweek.json
BINANCE_FUTURES_URL=https://fapi.binance.com
```

**`packages/notification/.env`**
```
REDIS_HOST=localhost
REDIS_PORT=6379
TG_BOT_TOKEN=your_telegram_bot_token
```

**`packages/frontend/.env`**
```
VITE_GQL_URL=http://localhost:3000/graphql
VITE_WS_URL=ws://localhost:3000/graphql
```

### 4. Set up the database (Prisma)

The Prisma schema lives in `packages/backend/prisma/schema.prisma` and **generates its client into `packages/shared`**. Run migrations (this also generates the client):

```bash
cd packages/backend
npx prisma migrate dev      # applies migrations AND generates the client
cd ../..
```

> This creates the tables and the pgvector extension, and writes the generated Prisma client into `packages/shared/src/generated/prisma`.

If you only need to (re)generate the Prisma client without touching the database — e.g. after a fresh clone or `git pull` — run:

```bash
cd packages/backend
npx prisma generate
cd ../..
```

> Always re-run `npm run build -w @smartlens/shared` (step 5) after regenerating the client, since the backend/worker consume it from the compiled `dist`.

### 5. Build the shared package

The backend and worker import `@smartlens/shared` from its compiled `dist`, so build it after generating the Prisma client:

```bash
npm run build -w @smartlens/shared
```

### 6. Run everything

```bash
npm start
```

This uses `concurrently` to start all four services with colored, prefixed logs:

| Prefix | Service | URL |
|---|---|---|
| `API` | backend | http://localhost:3000/graphql |
| `WEB` | frontend | http://localhost:5173 |
| `WORKER` | worker | (background jobs) |
| `NOTIF` | notification | (background consumer) |

Open **http://localhost:5173**, register an account, and the worker will populate coins/news/macro within a minute.

## Running services individually

```bash
npm run dev:backend       # NestJS API (watch mode)
npm run dev:frontend      # Vite dev server
npm run dev:worker        # cron + BullMQ worker
npm run dev:notification  # Telegram notification consumer
```

## GraphQL type generation (frontend)

Typed hooks are generated from the backend schema and committed under `packages/frontend/src/generated`. Regenerate them **only when the GraphQL schema changes**:

```bash
npm run codegen -w @smartlens/frontend
```

> Run codegen with the **backend running** and the **frontend dev server stopped** — running it while Vite or your editor holds the generated files open can corrupt them.

## Production builds

```bash
npm run build -w @smartlens/shared
npm run build -w @smartlens/backend
npm run build -w @smartlens/worker
npm run build -w @smartlens/notification
npm run build -w @smartlens/frontend
```

## Notes & troubleshooting

- **First-run order matters:** Docker up → `prisma migrate dev` → build `@smartlens/shared` → `npm start`. The backend/worker fail to boot if the shared package or Prisma client hasn't been built.
- **Rate limits:** the worker calls public APIs (CoinGecko, faireconomy, Yahoo Finance). Frequent restarts in dev can trigger `429`/throttling — these are transient. Consider a free CoinGecko Demo API key and modest cron intervals if you hit them often.
- **pgvector:** RAG features require the `vector` extension, provided by the `ankane/pgvector` image and created by the Prisma migration.
