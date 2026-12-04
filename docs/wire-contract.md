# My Health — web wire contract

Cross-repo contract for **my-health-open-source** (Next.js) and **my-health-open-source-express-server** (Express).

Express canonical contract: [my-health-open-source-express-server/docs/oss/wire-contract.md](https://github.com/Luckee-Core/my-health-open-source-express-server/blob/main/docs/oss/wire-contract.md)

## Ports and env

| Layer | Default port | Primary env |
| --- | --- | --- |
| Web | 3000 | — |
| Express | 3009 | `STORAGE_URL` + `STORAGE_SECRET` (direct) or main gateway vars |
| Storage | 3080 | `DATABASE_URL` (Postgres `my_health`) |
| Web → Express | — | `NEXT_PUBLIC_API_URL` (default `http://localhost:3009`) |

## Web fetch paths

| Consumer | Method | Path | Notes |
| --- | --- | --- | --- |
| Dashboard thunks | REST | `/api/data/*` | Via `getApiClient()` per ADR 004 |
| `loadSpeechTodayThunk` | GET | `/api/data/speech/today?date=` | Read-only speech + tube feed; `unavailable: true` when speech is down |
| Docs layout + `/docs/api` | GET | `/api-docs.json` | Via `getApiDocsCatalogCached()` — no Redux, no BFF |

## Documentation site

- Routes: `/docs`, `/docs/getting-started`, `/docs/api`
- Layout loads catalog once; sidebar API section mirrors Express `groups[]`
- Unavailable state when Express is down (prose pages still render)

## Verification

```bash
# Express
curl http://localhost:3009/api/health
curl -s http://localhost:3009/api-docs.json | jq '.data.groups | length'  # expect 10+ (Overview, Health, 9 entities)

# Web (Express must be running for API page)
open http://localhost:3000/docs/api
```

See ADR [009 – Documentation site](../.cursor/architecture/009-api-docs-page.md).
