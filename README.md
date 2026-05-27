# Yantra · Private Residential Brokerage

A premium real-estate website built around a "broker experience" — quiet typography,
generous whitespace, brass-on-ink palette, restrained motion. Built for a luxury
brokerage representing distinguished homes, with private exclusives, a members
program, and an advisor-led conversion model.

**Live:** https://yantra-realestate.vercel.app
**Repo:** https://github.com/arpbhusa8/yantra-realestate

---

## Stack

| Layer       | Choice                                                  |
|-------------|---------------------------------------------------------|
| Framework   | Next.js 16.2 (App Router, Turbopack, RSC)               |
| Styling     | Tailwind CSS v4 + design tokens in `globals.css`        |
| Typography  | Fraunces (display) + Inter (body) via `next/font`       |
| Motion      | Motion (Framer Motion successor)                        |
| Auth + DB   | Supabase SSR (`@supabase/ssr`) — *inert until env set*  |
| Validation  | Zod, class-variance-authority, tailwind-merge           |
| Testing     | Playwright (11 smoke tests, all passing)                |
| Deploy      | Vercel                                                  |

## Design system

Tokens live in `src/app/globals.css` under `@theme`. The palette is one direction,
not a kit — see the brand vibe statement at the bottom of `globals.css`.

```
--color-ink           #0E1116   /* midnight */
--color-accent        #A8814B   /* antique brass */
--color-bg            #FAF7F2   /* bone */
--color-surface       #F2EDE4
--color-muted         #6B6962
```

UI primitives:

- `components/ui/Container` — `Container`, `Section`, `Eyebrow`
- `components/ui/Button` — variants: `primary`, `accent`, `outline`, `ghost`, `link`
- `components/ui/ListingCard`
- `components/ui/Reveal` — Motion-powered scroll reveal
- `components/site/SiteHeader` — fixed, scroll-aware nav w/ mobile drawer
- `components/site/SiteFooter` — 4-col + newsletter capture

## Routes

| Route                       | Description                                              |
|-----------------------------|----------------------------------------------------------|
| `/`                         | Hero, search, featured residences, private band, neighborhoods, philosophy, advisors, CTA |
| `/listings`                 | Search + filters (region, type) over seed inventory      |
| `/listings/[slug]`          | Gallery, key facts strip, editorial copy, features, sticky advisor CTA, similar residences |
| `/exclusives`               | Private exclusives gate                                  |
| `/neighborhoods`            | Editorial neighborhood index                             |
| `/agents`                   | Senior advisors directory                                |
| `/membership`               | 3-tier program (List · Private · Private Office) + application form |
| `/about`                    | Story, stats, principles                                 |
| `/contact`                  | Inquiry form + 4 offices                                 |
| `/login`, `/signup`         | Supabase-wired split-screen auth                         |
| `/account`                  | Member dashboard (gated)                                 |
| `/auth/signout`             | POST route handler                                       |

## Run locally

```bash
pnpm install
pnpm dev                       # http://localhost:3000
pnpm build                     # 21 routes prerender clean
pnpm exec playwright install   # one-time
pnpm exec playwright test      # 11 smoke tests
```

## Environment variables

Copy `.env.example` → `.env.local` and fill in:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Until these are set, the login/signup forms render but surface a friendly
"authentication is not yet configured" message on submit.

## Where you left off

Done:

- [x] Next.js scaffolding, Tailwind v4, Fraunces + Inter
- [x] Design tokens + primitives
- [x] All 12 pages built and styled
- [x] Supabase SSR client/server/middleware wired (inert until env set)
- [x] Playwright smoke tests — 11 passing
- [x] Initial Vercel preview deploy

## What's next

1. **Provision Supabase.**
   - Easiest: Vercel dashboard → Integrations → Supabase → install. Env vars auto-propagate.
   - Or: `supabase projects create yantra` + paste keys into `.env.local` and `vercel env add`.

2. **Run the auth + content schema.**
   Below is the migration you'll want to apply (via `supabase migration new` or the SQL editor):

   ```sql
   -- profiles
   create table public.profiles (
     id uuid primary key references auth.users(id) on delete cascade,
     full_name text,
     phone text,
     tier text default 'list' check (tier in ('list','private','private_office')),
     created_at timestamptz default now()
   );
   alter table public.profiles enable row level security;
   create policy "profiles_self_read" on public.profiles
     for select using (auth.uid() = id);
   create policy "profiles_self_write" on public.profiles
     for update using (auth.uid() = id);

   -- listings (replaces the in-memory seed in src/lib/listings.ts)
   create table public.listings (
     slug text primary key,
     title text not null,
     address text, city text, region text,
     price bigint not null,
     beds int, baths int, sqft int, lot_acres numeric,
     year_built int,
     status text check (status in ('new','featured','exclusive','available','sold')),
     type text,
     hero text, gallery text[],
     blurb text, description text, features text[],
     agent_slug text,
     lat numeric, lng numeric,
     is_public boolean default true,
     created_at timestamptz default now()
   );
   alter table public.listings enable row level security;
   create policy "listings_public_read" on public.listings
     for select using (is_public = true);
   create policy "listings_member_exclusive_read" on public.listings
     for select using (
       is_public = false and exists (
         select 1 from public.profiles
         where id = auth.uid() and tier in ('private','private_office')
       )
     );

   -- membership applications
   create table public.membership_applications (
     id uuid primary key default gen_random_uuid(),
     first_name text, last_name text,
     email text not null, phone text,
     tier text, introduced_by text,
     status text default 'received',
     created_at timestamptz default now()
   );

   -- saved listings (member dashboard)
   create table public.saved_listings (
     user_id uuid references auth.users(id) on delete cascade,
     listing_slug text references public.listings(slug) on delete cascade,
     created_at timestamptz default now(),
     primary key (user_id, listing_slug)
   );
   alter table public.saved_listings enable row level security;
   create policy "saved_self" on public.saved_listings
     for all using (auth.uid() = user_id);
   ```

3. **Replace the seed data.** `src/lib/listings.ts` holds 6 hand-written residences,
   6 advisors, and 4 neighborhoods used everywhere. Once Supabase is provisioned,
   create `getListings()`, `getListing(slug)`, `getAdvisors()` server functions that
   read from Supabase and swap the imports in:
   - `src/app/page.tsx`
   - `src/app/listings/page.tsx`
   - `src/app/listings/[slug]/page.tsx`
   - `src/app/exclusives/page.tsx`
   - `src/app/agents/page.tsx`
   - `src/app/neighborhoods/page.tsx`

4. **Wire the forms.** Membership, contact, and PDP "request a viewing" forms
   currently submit nowhere. Add server actions that insert into
   `membership_applications` / `inquiries` and send via Resend or Postmark.

5. **Real imagery.** All photography is Unsplash. Replace with brand photography
   stored in Vercel Blob or Supabase Storage. Update `next.config.ts`
   `images.remotePatterns` accordingly.

6. **Neighborhood + advisor detail pages.** `/neighborhoods/[slug]` and
   `/agents/[slug]` are linked from index pages but the detail routes don't exist
   yet. Sketch the same editorial template as `/listings/[slug]`.

7. **Journal.** `/journal` is linked in the header and footer. Build it as a
   Cache Components-backed CMS page once content exists (Sanity / MDX / Supabase).

8. **Map split-view on /listings.** Top brokerages (Compass, Sotheby's) offer a
   50/50 map + grid toggle. `coordinates` is already in the listing type.

9. **Production polish.**
   - Replace placeholder phone numbers in `src/app/contact/page.tsx`.
   - Add `app/sitemap.ts`, `app/robots.ts`, OpenGraph image template.
   - Swap inline `metadataBase: new URL("https://yantra.estate")` for an env var.

10. **Switch `src/middleware.ts` → `src/proxy.ts`** to clear the Next 16 deprecation warning.

## File map

```
src/
├── app/
│   ├── (auth)/login,signup       # split-screen auth
│   ├── about/                    # firm story + principles
│   ├── account/                  # member dashboard
│   ├── agents/                   # advisor directory
│   ├── auth/signout/route.ts     # POST signout
│   ├── contact/                  # inquiry form + offices
│   ├── exclusives/               # off-market gate
│   ├── listings/                 # grid + filters
│   │   └── [slug]/               # single residence
│   ├── membership/               # 3 tiers + application
│   ├── neighborhoods/            # editorial index
│   ├── globals.css               # design tokens (@theme)
│   ├── layout.tsx                # fonts, header, footer
│   └── page.tsx                  # home
├── components/
│   ├── site/{SiteHeader,SiteFooter}
│   └── ui/{Button,Container,ListingCard,Reveal}
├── lib/
│   ├── listings.ts               # seed data — to be replaced by Supabase
│   ├── supabase/{client,server,middleware}.ts
│   └── utils.ts                  # cn(), formatPrice(), formatNumber()
└── middleware.ts                 # Supabase session refresh
tests/
└── smoke.spec.ts                 # 11 Playwright tests
```

## Brand vibe

> A quiet auction house at dusk — confident typography, brass details,
> generous negative space, and motion that whispers.

## License

Proprietary. © Yantra Residential, Inc.
