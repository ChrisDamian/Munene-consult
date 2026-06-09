# Deployment Guide

This document covers how to deploy the Christopher Munene portfolio app to various hosting platforms.

## Table of Contents

- [Quick Overview](#quick-overview)
- [Understanding the Architecture](#understanding-the-architecture)
- [Environment Variables](#environment-variables)
- [Platform-Specific Guides](#platform-specific-guides)
  - [Vercel (Recommended)](#vercel-recommended)
  - [Netlify](#netlify)
  - [Cloudflare Pages](#cloudflare-pages)
  - [GitHub Pages (Static Export)](#github-pages-static-export)
  - [GitLab Pages](#gitlab-pages)
  - [Self-Hosted (Node.js)](#self-hosted-nodejs)
  - [Docker](#docker)
- [Database Setup for New Environments](#database-setup-for-new-environments)
- [Post-Deployment Checklist](#post-deployment-checklist)
- [Troubleshooting](#troubleshooting)

---

## Quick Overview

| Platform | Difficulty | Server Functions | Best For |
|----------|-----------|------------------|----------|
| **Vercel** | Easy | Yes | Full-stack, fast global CDN |
| **Netlify** | Easy | Yes | Full-stack, great DX |
| **Cloudflare Pages** | Easy | Yes | Edge deployment, fast |
| **GitHub Pages** | Medium | No | Free static hosting only |
| **GitLab Pages** | Medium | No | Free static hosting only |
| **Node.js Server** | Harder | Yes | Full control, VPS/dedicated |
| **Docker** | Harder | Yes | Kubernetes, swarm, cloud VMs |

> **Important:** This app is built with **TanStack Start**, a full-stack React framework. It uses **server functions** (API routes that run on the server). Platforms marked "No" for server functions require a **static export**, which disables server-side features.

---

## Understanding the Architecture

This app has two parts:

### 1. Frontend (TanStack Start + React)
- Renders pages with SSR (Server-Side Rendering)
- Handles navigation, animations, forms
- Calls Supabase directly from the browser for bookings
- Built output: `dist/` or `.output/`

### 2. Backend (Supabase — already hosted)
- **Database**: Postgres with RLS policies
- **Auth**: Managed by Supabase Auth
- **API**: Auto-generated REST/GraphQL via PostgREST
- **Storage**: File uploads (if enabled)

> Your Supabase project is **already deployed** in the cloud. You do NOT need to deploy the database. You only need to deploy the frontend code.

---

## Environment Variables

Every deployment platform needs these environment variables:

| Variable | Value Source | Client? | Server? |
|----------|-------------|---------|---------|
| `VITE_SUPABASE_URL` | Supabase Dashboard → API → URL | Yes | Yes |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase Dashboard → API → `anon` key | Yes | Yes |
| `VITE_SUPABASE_PROJECT_ID` | Supabase Dashboard → Project ID | Yes | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard → API → `service_role` key | No | Yes |

### How to find your values

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Go to **Project Settings** → **API**
4. Copy:
   - **URL** → `VITE_SUPABASE_URL` and `SUPABASE_URL`
   - **anon public** key → `VITE_SUPABASE_PUBLISHABLE_KEY` and `SUPABASE_PUBLISHABLE_KEY`
   - **Project ID** (in the URL or settings) → `VITE_SUPABASE_PROJECT_ID`
   - **service_role** key (keep secret!) → `SUPABASE_SERVICE_ROLE_KEY`

---

## Platform-Specific Guides

### Vercel (Recommended)

Vercel has first-class support for TanStack Start / Nitro-based apps.

#### Step 1: Connect Repository

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **Add New** → **Project**
3. Import your GitHub/GitLab repository
4. Select the project

#### Step 2: Configure Build Settings

| Setting | Value |
|---------|-------|
| Framework Preset | **Other** (TanStack Start is not in presets) |
| Build Command | `vite build` |
| Output Directory | `.output/public` |
| Install Command | `bun install` |

#### Step 3: Add Environment Variables

In Vercel Dashboard → Project Settings → Environment Variables, add:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key
VITE_SUPABASE_PROJECT_ID=your-project-id
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_PUBLISHABLE_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

#### Step 4: Deploy

Click **Deploy**. Vercel will build and deploy automatically.

> **Note:** If you see build errors about `bun`, change the install command to `npm install` and ensure Node.js 18+ is selected.

---

### Netlify

#### Step 1: Connect Repository

1. Go to [netlify.com](https://netlify.com) and sign in
2. Click **Add new site** → **Import an existing project**
3. Connect to GitHub/GitLab and select your repo

#### Step 2: Configure Build Settings

| Setting | Value |
|---------|-------|
| Build Command | `vite build` |
| Publish Directory | `.output/public` |

#### Step 3: Add Environment Variables

Go to **Site configuration** → **Environment variables**, add the same variables as Vercel above.

#### Step 4: Deploy

Netlify will auto-deploy on every git push.

---

### Cloudflare Pages

Cloudflare Pages supports TanStack Start via the Nitro Cloudflare preset (already configured in this project).

#### Step 1: Connect Repository

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → **Pages**
2. Click **Create a project** → **Connect to Git**
3. Select your repository

#### Step 2: Configure Build Settings

| Setting | Value |
|---------|-------|
| Build Command | `vite build` |
| Build Output Directory | `.output/public` |

#### Step 3: Add Environment Variables

In Pages Dashboard → Settings → Environment variables, add:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key
VITE_SUPABASE_PROJECT_ID=your-project-id
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_PUBLISHABLE_KEY=your-anon-key
```

> **Note:** Cloudflare Workers do not support `SUPABASE_SERVICE_ROLE_KEY` in the same way. If you need admin operations, use a separate Edge Function or keep service-role operations on Vercel/Netlify.

#### Step 4: Deploy

Cloudflare builds and deploys to their global edge network.

---

### GitHub Pages (Static Export)

> **Limitation:** GitHub Pages only serves **static files** (HTML, CSS, JS). Server functions will NOT work. The booking form will still work because it uses Supabase directly from the browser, but any SSR/server features are disabled.

#### Step 1: Enable Static Export

You need to configure TanStack Start for static export. Add to `vite.config.ts`:

```ts
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  // Add this for static export:
  vite: {
    build: {
      outDir: "dist",
    },
  },
});
```

Then create a GitHub Actions workflow `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Bun
        uses: oven-sh/setup-bun@v1
        with:
          bun-version: latest

      - name: Install dependencies
        run: bun install

      - name: Build
        run: bun run build
        env:
          VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
          VITE_SUPABASE_PUBLISHABLE_KEY: ${{ secrets.VITE_SUPABASE_PUBLISHABLE_KEY }}
          VITE_SUPABASE_PROJECT_ID: ${{ secrets.VITE_SUPABASE_PROJECT_ID }}

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

#### Step 2: Add Secrets to GitHub

Go to your GitHub repo → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_PROJECT_ID`

#### Step 3: Enable GitHub Pages

Go to **Settings** → **Pages** → Source: **GitHub Actions**

#### Step 4: Push

Push the workflow file to `main`. GitHub Actions will build and deploy.

---

### GitLab Pages

> **Same limitation as GitHub Pages:** static hosting only.

Create `.gitlab-ci.yml`:

```yaml
image: oven/bun:latest

pages:
  script:
    - bun install
    - bun run build
  artifacts:
    paths:
      - dist
  only:
    - main
```

Add **CI/CD Variables** in GitLab → Settings → CI/CD → Variables:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_PROJECT_ID`

Your site will be available at `https://yourusername.gitlab.io/your-repo-name`.

---

### Self-Hosted (Node.js)

Deploy on any VPS, dedicated server, or VM with Node.js 18+.

#### Step 1: Build on Server

```bash
# Clone the repo
git clone https://github.com/yourusername/your-repo.git
cd your-repo

# Install dependencies
bun install
# or: npm install

# Build the app
bun run build
# or: npm run build
```

#### Step 2: Set Environment Variables

Create a `.env` file on the server with all required variables:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key
VITE_SUPABASE_PROJECT_ID=your-project-id
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_PUBLISHABLE_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NODE_ENV=production
```

#### Step 3: Start the Server

```bash
# Preview mode (not for production)
bun run preview

# For production, use a process manager like PM2
npm install -g pm2
pm2 start .output/server/index.mjs --name "portfolio"
```

Or use **Nginx** as a reverse proxy to the Node.js server.

---

### Docker

Create a `Dockerfile`:

```dockerfile
# Build stage
FROM oven/bun:latest AS builder
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install
COPY . .
RUN bun run build

# Production stage
FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/.output ./.output
ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
```

Build and run:

```bash
docker build -t portfolio-app .
docker run -p 3000:3000 \
  -e VITE_SUPABASE_URL=https://your-project.supabase.co \
  -e VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key \
  -e VITE_SUPABASE_PROJECT_ID=your-project-id \
  portfolio-app
```

---

## Database Setup for New Environments

If someone forks this project and wants to use their own Supabase backend:

### Option A: Run the Migration SQL

1. Create a new Supabase project
2. Go to **SQL Editor** → **New query**
3. Copy the contents of `supabase/migrations/20260609123906_837a7f4e-6756-4083-966e-1403551c28a8.sql`
4. Run the query

### Option B: Use Supabase CLI

```bash
# Install Supabase CLI
npm install -g supabase

# Login
supabase login

# Link to your project
supabase link --project-ref your-project-ref

# Push migrations
supabase db push
```

---

## Post-Deployment Checklist

After deploying, verify these work:

- [ ] Homepage loads without errors
- [ ] All images load correctly
- [ ] "Hire me" / booking form opens
- [ ] Booking form submits successfully (check Supabase table)
- [ ] Google Calendar link works (if configured)
- [ ] Mobile responsive design looks correct
- [ ] Console has no 404 errors for assets

---

## Troubleshooting

### Build fails with "Missing Supabase environment variable"

**Cause:** Environment variables are not set during build.

**Fix:** Add all `VITE_` prefixed variables to your deployment platform's environment variables.

### Booking form fails with "Unauthorized" or 401

**Cause:** Supabase RLS policy is blocking the insert.

**Fix:** Verify the `bookings` table has the insert policy and GRANTs. See the migration file.

### Images don't load after deployment

**Cause:** Image paths are relative and break on subpath deployments.

**Fix:** Ensure images are in `public/` folder or use absolute paths. Check that `base` URL is set in Vite config if deploying to a subdirectory.

### "Server function not found" on static hosts

**Cause:** GitHub Pages / GitLab Pages don't support server functions.

**Fix:** Use Vercel, Netlify, or Cloudflare Pages for full-stack deployment. Or remove server-function usage from the app.

### CORS errors when calling Supabase

**Cause:** Supabase project doesn't allow requests from your deployed domain.

**Fix:** In Supabase Dashboard → Authentication → URL Configuration, add your production URL to **Site URL** and **Redirect URLs**.

---

## Moving from Lovable to Your Own Hosting

If you started this project on Lovable and want to host it independently:

1. **Export code**: Download or push to GitHub from Lovable
2. **Get Supabase credentials**: From Lovable Cloud dashboard or Supabase dashboard
3. **Deploy frontend**: Use any platform above
4. **Database**: Already hosted on Supabase — no migration needed
5. **Update env vars**: Use your own Supabase project credentials

The Supabase project created by Lovable remains active even if you stop using Lovable's editor. You can manage it directly from the Supabase dashboard.
