# Playpulse

Analyse your Spotify listening behaviour: top tracks, artists and genres, **when** you listen, and how your taste changes over the years.

> Status: early development (week 1 of the v1 roadmap). See [docs/roadmap.md](docs/roadmap.md).

## How it works

- **Guest mode:** drop in your Spotify *Extended streaming history* export. It's analysed entirely in your browser, and nothing is uploaded.
- **Signed-in mode** (for a small allow-listed group): sign in with Spotify. Your history is saved and kept up to date by hourly polling.

Architecture and the reasons behind each choice: [docs/architecture.md](docs/architecture.md).

## Getting started

Requirements: Node 26 (see `.nvmrc`) and pnpm.

```bash
pnpm install
cp .env.example .env.local   # fill in Spotify credentials; see docs/spotify-setup.md
pnpm dev                     # http://127.0.0.1:3000
```

| Script | What it does |
|---|---|
| `pnpm dev` | Start the dev server |
| `pnpm check` | Lint, type check and unit tests (the same checks CI runs, except the build) |
| `pnpm lint:fix` | Auto-fix lint and formatting with Biome |
| `pnpm test:watch` | Vitest in watch mode |
| `pnpm build` | Production build |
| `pnpm spike:genres` | Week 1 test: does the Spotify API still return artist genres? |

## Contributing workflow

- Branch from `main` (`feat/…`, `fix/…`, `chore/…`), then open a PR. CI must pass before merging.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/).
- Every task is a GitHub issue under a weekly milestone. A PR closes its issue with `Closes #N`.

## Privacy

Test data is always made up. Never commit a real Spotify export or a `.env.local` file.
