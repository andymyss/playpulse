<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project rules (Playpulse)

- Read `docs/architecture.md` before making structural changes; update it in the same PR when a decision changes.
- `src/lib/analysis/` is pure: no I/O, no `Date.now()`, no framework imports. Every function there gets Vitest tests.
- Run `pnpm check` before committing. Commits use Conventional Commits; work on feature branches, never commit straight to `main`.
- Never commit real Spotify exports, tokens, or `.env.local`. Test fixtures are synthetic.
- Spotify API: Development Mode (5 users), no batch `GET /tracks` / `GET /artists`, no audio features. Use `127.0.0.1`, not `localhost`.
