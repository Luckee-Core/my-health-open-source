# Changelog

## Unreleased — 2026-12-03

- Dashboard shows today's speech exercises and tube feed (read-only) from the Speech Therapy Tracker via `GET /api/data/speech/today`; cards link out with `NEXT_PUBLIC_SPEECH_WEB_URL`.
- Docs: three-repo setup (storage owns Postgres; the API has no database).

## 0.1.0 — 2026-06-05

Initial open-source release.

- Next.js dashboard for hospitals, specialties, doctors, appointments, focus areas, daily entries
- OSS landing page with repo links and setup guidance
- Redux store with manual thunks and Express API clients
- MIT license, CONTRIBUTING, SECURITY, and CI workflow
