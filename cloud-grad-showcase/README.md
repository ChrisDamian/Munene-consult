# Christopher Munene — Cloud Solutions Portfolio

A full-stack personal portfolio and client booking app built with **TanStack Start**, **React**, **Tailwind CSS**, and **Supabase**.

## Features

- Personal marketing page showcasing cloud & security expertise
- Client booking form with Supabase persistence
- Google Calendar fallback for direct meeting scheduling
- Responsive, animated UI with dark theme

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start v1 (React 19 + SSR) |
| Styling | Tailwind CSS v4 |
| UI | shadcn/ui + Radix |
| Backend | Supabase (Postgres + Auth + RLS) |
| Icons | Lucide React |
| Validation | Zod |

## Environment Variables

Copy `.env.example` to `.env` and fill in your Supabase credentials:

```bash
cp .env.example .env
```

> **Never commit `.env` to Git.** It contains secrets. `.env.example` is the safe template to share.

## Local Development

```bash
# Install dependencies
bun install

# Start dev server
bun dev
```

Open http://localhost:3000

## Database Schema

The app uses a `bookings` table for client meeting requests. See `supabase/migrations/` for the full schema.

To set up the database in a new Supabase project:

1. Create a project at [supabase.com](https://supabase.com)
2. Go to SQL Editor → New query
3. Paste the contents of `supabase/migrations/20260609123906_837a7f4e-6756-4083-966e-1403551c28a8.sql`
4. Run the query

## Deployment

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for detailed instructions on deploying to Vercel, Netlify, Cloudflare Pages, and other platforms.

## Project Structure

```
src/
  components/          # Reusable UI components
  integrations/supabase/
    client.ts          # Browser Supabase client
    client.server.ts   # Server/admin Supabase client
    auth-middleware.ts # Auth middleware for server functions
    auth-attacher.ts   # Attaches auth token to server functions
    types.ts           # Generated DB types
  lib/                 # Utilities, helpers
  routes/              # TanStack file-based routes
  styles.css           # Global styles + design tokens
supabase/
  migrations/          # Database migration files
```

## Moving to GitHub / Self-Hosting

This repo is ready to clone and run anywhere. The only external dependency is your **Supabase project** — it provides the database, auth, and API. The frontend can be deployed to any host that supports Node.js or static exports.

### What you need to bring

1. A Supabase project (free tier works)
2. The environment variables from `.env.example`
3. A Google Calendar booking link (optional — replace `CALENDAR_BOOKING_URL` in the booking component)

### What's already portable

- All source code in `src/`
- Database migrations in `supabase/migrations/`
- No vendor-locked build steps

## License

MIT
