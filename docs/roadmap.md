# v1 roadmap

A few hours per week. Each item becomes a GitHub issue under its week's milestone.

## Week 1: Foundations
- [x] Scaffold Next.js, TypeScript strict, Tailwind, Biome
- [x] Vitest and first pure analysis module (`plays.ts`)
- [x] CI: lint, type check, test, build, secret scan
- [x] Docs: README, architecture, Spotify setup
- [ ] Create GitHub repo, protect `main` (CI required), Projects board and milestones
- [ ] Create the Spotify app ([docs/spotify-setup.md](spotify-setup.md))
- [ ] Genre test: run `pnpm spike:genres` and record the result

## Week 2: Guest mode
- [ ] Add a made-up export test file and the export JSON parser (handles multiple files and zip)
- [ ] Parse in a Web Worker, with a progress indicator
- [ ] Analysis functions for insights 1–3, from history only
- [ ] Charts: top lists, hour × weekday heatmap, monthly trend (Observable Plot)
- [ ] Playwright set up, plus an end-to-end test of guest upload

## Week 3: Accounts and database
- [ ] Neon and Drizzle set up, first migrations (users, plays, artists)
- [ ] Better Auth with Spotify (minimum permissions, encrypted tokens)
- [ ] Save an uploaded export to the signed-in account (de-duplicated)

## Week 4: Live data and genres
- [ ] Top tracks/artists views (3 time ranges)
- [ ] Genre lookup queue for the top 200 artists, with a shared cache (if the genre test passed)

## Week 5: Polling
- [ ] Protected `/api/cron/poll` route; running it twice is harmless
- [ ] GitHub Actions hourly schedule
- [ ] Merge polled plays into the history

## Week 6: Ship
- [ ] Deploy to Vercel (production and PR previews)
- [ ] Settings: timezone, delete all my data
- [ ] Privacy note
- [ ] Invite friends
