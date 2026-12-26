# GMA Consulting — website and admin panel (Next.js)

Bilingual (FR/EN) website and the `/admin` panel. Content comes from the Laravel API
([gma-consulting-backend](https://github.com/alihumdard/gma-consulting-backend)).

## Local setup

```bash
npm install
cp .env.example .env.local   # set REVALIDATE_SECRET to the same value as in api/.env
npm run dev                  # http://localhost:3020  ( / redirects to /fr )
```

The API must be running at `API_URL` (default `http://localhost:8020/api/v1`).

## Structure

| Path | What it is |
| --- | --- |
| `src/app/[lang]/` | Public pages, one URL per language (`/fr`, `/en`) |
| `src/app/admin/` | Admin panel (own root layout, English) |
| `src/app/api/revalidate/` | Called by Laravel after an admin save to refresh cached pages |
| `src/proxy.ts` | Redirects URLs without a language to `/fr` |
| `src/lib/api.ts` | Cached API client (5 min, plus on-demand tags) |
| `messages/fr.json`, `messages/en.json` | Static interface text |

Note: this is Next.js 16 with Cache Components. Read `node_modules/next/dist/docs/` before
using an API you know from older versions (for example, middleware is now `proxy.ts`).
