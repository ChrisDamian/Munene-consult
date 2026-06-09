# MCD Cloud Infrastructure Web Application

Munene Consult has evolved into **MCD Cloud Infrastructure (MCI)**, a premium cloud engineering, security operations, and sovereign cloud architecture practice led by Christopher Damian Munene. 

This repository contains the premium single-page web application representing both Christopher's professional profile/credentials and the MCD Cloud Infrastructure solutions portfolio. It has been redesigned as a static **Vite + React Single Page Application (SPA)** to ensure 100% compatibility with **Cloudflare Pages** and **GitHub Pages**.

---

## 🚀 Key Features & Architecture

- **React & TypeScript:** Built with React 19 and TypeScript for safety, component isolation, and fast performance.
- **Tailwind CSS v4:** Modern styling system utilizing HSL/oklch tailored colors, premium gradients, card glows, and micro-interactions.
- **Client-Side Booking Engine:** Integrates a secure meeting request booking dialog submitting data directly to the Supabase client without requiring a Node.js SSR server.
- **Static Asset Deployment:** Pre-configured with relative base paths (`base: "./"`) to resolve files correctly on any custom domains, subdirectory paths, or hosting services.

---

## 🛠️ Repository & File Structure

```text
munene-cloud/
├── index.html                   # Vite index template & SEO metadata mount
├── package.json                 # Project dependencies & build scripts
├── vite.config.ts               # Vite & Tailwind compilation configuration
├── tsconfig.json                # TypeScript settings
├── .github/workflows/deploy.yml # GitHub Actions automated Pages deployment
└── src/
    ├── main.tsx                 # React mounting entrypoint
    ├── App.tsx                  # Main layout container & landing page sections
    ├── styles.css               # Tailwind CSS v4 directives & theme variables
    ├── components/
    │   └── booking-dialog.tsx   # Interactive Radix booking dialog
    ├── integrations/supabase/
    │   ├── client.ts            # Client-side Supabase client proxy
    │   └── types.ts             # Database schema TS mappings
    ├── lib/
    │   └── utils.ts             # Tailwind class merging utility
    └── assets/
        ├── christopher-portrait.jpg   # Real professional portrait (Provided)
        ├── christopher-presenting.jpg # Real presentation visual (Provided)
        └── images/
            └── logo.svg               # MCD Cloud Brand Logo
```

---

## ⚠️ MANDATORY ACTION REQUIRED: Copy Real Image Assets

The real visual assets provided for the portfolio have been saved in the workspace environment directory. To ensure the application builds and renders successfully, you **must copy** these files into the `src/assets/` directory before building:

1. **Christopher Damian Munene Portrait:**
   - Source: `C:\Users\user\.gemini\antigravity-ide\brain\45ccae35-fcc8-4605-93f8-a07e4d0717d6\media__1781021100493.jpg`
   - Destination: `src/assets/christopher-portrait.jpg`

2. **Capstone Project Presentation:**
   - Source: `C:\Users\user\.gemini\antigravity-ide\brain\45ccae35-fcc8-4605-93f8-a07e4d0717d6\media__1781021100830.jpg`
   - Destination: `src/assets/christopher-presenting.jpg`

---

## 💻 Local Development

### 1. Install Dependencies
Ensure you have Node.js 18+ installed. Run the install script from the project root:
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key
VITE_SUPABASE_PROJECT_ID=your-project-ref
```

### 3. Run Dev Server
Start the development server with hot module reloading:
```bash
npm run dev
```
Navigate to `http://localhost:5173`.

### 4. Build Production Bundle
Compile TypeScript and compile the static bundle:
```bash
npm run build
```
The static build will be output to the `dist/` directory.

---

## 🌍 Deployment Guides

### Cloudflare Pages (Recommended)

1. Go to your [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Pages** → **Create a project** → **Connect to Git**.
2. Select this repository.
3. Configure the build settings:
   - **Framework Preset:** `None` (or `Vite`)
   - **Build Command:** `npm run build`
   - **Build Output Directory:** `dist`
4. Add the following **Environment Variables** in the Pages project settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `VITE_SUPABASE_PROJECT_ID`
5. Click **Save and Deploy**. Cloudflare will host the static assets on their fast edge network.

### GitHub Pages (Static Deployment)

The project includes an automated deployment workflow using GitHub Actions (`.github/workflows/deploy.yml`).

1. Go to your GitHub repository → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**.
2. Add the following secrets:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `VITE_SUPABASE_PROJECT_ID`
3. Go to **Settings** → **Pages**.
4. Under **Build and deployment** → **Source**, select **GitHub Actions**.
5. Push any changes to the `main` branch. GitHub will build the application using Node and automatically publish it.

---

*© 2026 MCD Cloud Infrastructure | Nairobi, Kenya*
