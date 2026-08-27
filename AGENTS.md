# Base44 Dev Environment

## Stack
Next.js 14.2.5 (App Router) + Tailwind CSS + TypeScript + lucide-react. Single-page client-side app (`app/page.tsx`), no backend, no database, no external API calls, no secrets required.

## Run
```bash
docker compose -f docker-compose.base44.yml up -d
```
- Web entry point on host port 3000 via `next dev`.
- Source bind-mounted; `npm install` runs at container start; live reload active.
- No migrations/seeds needed.

## Verify
```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/   # 200
```
Next.js 14.2.5 does NOT support `allowedDevOrigins` (Next 15+ only); the 14 dev server accepts arbitrary Host headers, so no host allowlist config is needed for the preview proxy.
