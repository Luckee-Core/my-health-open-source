# AGENTS.md

Agent coding rules for this repo live in `.cursor/rules/AGENTS.md` (Next.js/Redux patterns) and `.cursor/architecture/` ADRs. Read those before changing feature code.

## Cursor Cloud specific instructions

This repo is the **Next.js web app** half of the "My Health" product (self-hosted health dashboard, default port **3000**). It has no database access: it calls the companion **Express API** (`my-health-open-source-express-server`, port **3009**) via `NEXT_PUBLIC_API_URL`. Start the API (and its Postgres) first — the UI has nothing useful to show until then.

Standard commands are in `README.md` and `package.json` scripts — don't duplicate them. Notes below are the non-obvious, cloud-specific bits.

### Services / ports
- Web app: `npm run dev` (Next.js + Turbopack) on port **3000**. Landing at `/`, dashboard at `/dashboard`, plus per-entity routes (e.g. `/hospitals`, `/doctors`, `/appointments`).
- Backend dependency: the Express API on port 3009 must be running, and it needs `my-health-storage-express-server` (port 3080, owns Postgres `my_health`) running in turn. Start Postgres, then storage, then the API (see the Express README).
- Speech cards: the API's `GET /api/data/speech/today` needs `SPEECH_API_URL` or the gateway; without it the cards show "Speech data unavailable" (expected).
- Next dev blocks its dev assets for the `127.0.0.1` origin; open the app at `http://localhost:<port>` (or the page never hydrates).

### Env file (git-ignored, recreate if missing)
- `.env.local` is git-ignored and lives only in the working tree / snapshot. If missing, recreate from `.env.example`; the only required value is:
  - `NEXT_PUBLIC_API_URL=http://localhost:3009`

### Lint / build
- `npm run lint` (ESLint) and `npm run build` (Next production build) work. Note: `npm run lint` currently reports a pre-existing error (`Date.now` purity in `src/packages/dashboard/upcoming-visits/index.tsx`) and an unused-import warning — these exist in the committed code and are unrelated to environment setup.

### Node
- Node 22 is present and satisfies the repo's `>=20` engine requirement (`.nvmrc` pins 20; no need to switch).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
