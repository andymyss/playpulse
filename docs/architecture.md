# Architecture and decisions

The decisions below were agreed during planning on 2026-11-25 and 2026-11-26. Change them deliberately: update this file in the same PR.

## Constraints from Spotify (checked Nov 2026)

- **Development Mode:** at most **5 users** per app, and the app owner needs **Premium** (since Feb/Mar 2026). Extended Quota is only for established businesses.
- **Removed endpoints:** audio features, audio analysis, recommendations and related artists (Nov 2024). Batch `GET /tracks` and `GET /artists` were removed in Feb 2026, so lookups are one request per item.
- **Removed fields:** `popularity` on tracks and artists. Whether `genres` still comes back is unconfirmed; see `pnpm spike:genres`.
- **Still available:** `/me/top/{type}` (3 time ranges), `/me/player/recently-played` (last 50 plays), `/me/tracks` and `/me/playlists`.
- **Redirect URIs:** `localhost` is not allowed. Use `http://127.0.0.1:3000`.

## Product scope (v1)

1. Top tracks, artists and genres across the 3 time ranges
2. When I listen: hour × weekday heatmaps
3. Long-term trends: monthly listening, artist discovery, dropped artists

Not in v1: mood/energy analysis, friend comparison (stretch goal), Docker, public sign-ups.

## Data

- **Sources:** Extended streaming history export (upload) first, then hourly polling of recently played. Plays are de-duplicated on `playKey(timestamp in seconds, trackUri)`.
- **Play rule:** `ms_played >= 30s` is a stream and shorter plays are skips (`STREAM_THRESHOLD_MS`). Podcasts and audiobooks are excluded.
- **Timezone:** one per user, defaulting to the browser's and changeable in settings.
- **Genres:** look up the top ~200 artists by play count through a queue, cached in a shared artist table. This depends on the genre test.

## Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 16 (App Router), TypeScript strict |
| Hosting | Vercel (free tier) |
| Database | Neon Postgres + Drizzle ORM (migrations committed) |
| Auth | Better Auth, Spotify provider, OAuth tokens encrypted at rest |
| UI | Tailwind CSS + shadcn/ui, desktop first and responsive |
| Charts | Observable Plot |
| Polling | GitHub Actions cron (hourly) calls a protected `/api/cron/poll`; running it twice is harmless |
| Tests | Vitest (unit), Playwright (end-to-end, added with the first user flow) |
| Lint/format | Biome |

## Code layout rules

- `src/lib/analysis/`: **pure functions only** (no I/O, clock or framework imports). The same code runs in a Web Worker for guest mode and on the server for signed-in mode, which is why it's the most heavily tested part.
- Test data is made up and lives next to the tests. Never commit real exports.

## Privacy

- Request only the permissions we need: `user-top-read`, `user-read-recently-played`, `user-library-read`.
- Encrypt refresh tokens.
- Provide a "delete all my data" button.
- Show a short privacy note in the app.
