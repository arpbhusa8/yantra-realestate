# Project State · Yantra

Last updated: 2026-05-27

## Status

**Shipped.** Site renders end-to-end. All 11 Playwright smoke tests pass.
Production build clean (`pnpm build` → 21 routes).

## Stack pinned at

- next 16.2.6
- react 19.2.4
- tailwindcss 4.3.0
- motion 12.40.0
- @supabase/ssr 0.10.3
- @supabase/supabase-js 2.106.2
- @playwright/test 1.60.0
- pnpm 10.13.1, node 24.5.0

## Inert dependencies

`src/middleware.ts` and `src/lib/supabase/*` are written defensively — if
`NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` are missing they
short-circuit instead of throwing. So the site renders without Supabase, and
the login/signup forms surface a friendly error on submit.

## Seed data

All content lives in `src/lib/listings.ts`:

- 6 residences (Tribeca, La Jolla, Knightsbridge, Aspen, Star Island, Malibu)
- 6 advisors
- 4 neighborhoods
- 6 press logos

Replace once Supabase is online — see README §"What's next" step 3.

## Known gaps (intentional, picked up by README §What's next)

1. Supabase not provisioned — user chose "skip" at scaffold time.
2. `/neighborhoods/[slug]`, `/agents/[slug]`, `/journal`, `/sell`, `/valuation`,
   `/developments`, `/offices/*`, `/privacy`, `/terms`, `/fair-housing` are
   linked but not implemented.
3. Forms submit nowhere (no server actions yet).
4. Images point at images.unsplash.com — fine for staging, replace before launch.
5. Next 16 deprecation warning: `src/middleware.ts` → `src/proxy.ts`.

## Verifying after a fresh clone

```bash
pnpm install
pnpm exec playwright install chromium
pnpm dev                       # http://localhost:3000
pnpm exec playwright test      # 11 passing
pnpm build
```

## Deploy notes

Connected to Vercel: see `.vercel/` (untracked).
Production env vars to set: `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`.
