# Hari Bahadur Roka — Personal Portfolio Website

A modern, responsive personal portfolio website for **Hari Bahadur Roka**, QA Test Lead & Senior Quality Engineering Specialist, built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Features

- Sticky navigation with active section highlighting, mobile drawer menu, and dark/light theme toggle
- Split-layout hero with a professional profile photo and animated experience counter
- About Me, interactive Technical Expertise (5 categories including AI-Assisted QA as an ongoing development focus), vertical Career Timeline, filterable Project Portfolio, QA Leadership pillars, Education & verified Certifications, Personal Working Philosophy, and Contact section
- Truthful contact form with validation and optional backend/email endpoint integration (`NEXT_PUBLIC_CONTACT_ENDPOINT`) plus pre-filled email draft fallback
- Working resume PDF download from `public/Hari-Bahadur-Roka-Resume.pdf`
- Custom `HR` SVG favicon (`src/app/icon.svg`), SEO metadata, Open Graph tags, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, and custom 404 page
- Reduced-motion support (`prefers-reduced-motion`) and accessible semantic HTML

## Setup & Installation

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Available scripts:

- `npm run dev` — Start the local development server
- `npm run typecheck` — Run TypeScript type checks
- `npm run build` — Generate the static export in `out/`
- `npm run start` — Serve the Next.js build locally (for non-static checks)
- `npm run cf:preview` — Build and preview locally with Wrangler
- `npm run cf:deploy` — Build and deploy to Cloudflare Workers

## Updating the Profile Image

The current portrait is `public/profile-photo.png`. Replace it with your preferred portrait (recommended: square or 4:5 portrait) and update `profileImage` in [`src/data/portfolio.ts`](src/data/portfolio.ts) if you use a different filename:

```ts
profileImage: "/profile-photo.png",
```

The unused `public/profile-placeholder.svg` can be removed if no longer needed.

## Updating the Resume PDF

The existing resume from `MyResume/Hari Bahadur Roka- Resume.pdf` has been copied to:

```text
public/Hari-Bahadur-Roka-Resume.pdf
```

To update it later:

1. Replace `public/Hari-Bahadur-Roka-Resume.pdf` with your latest PDF (keeping the same filename), **or**
2. Upload a differently named PDF into `public/` and update `resumePath` and `resumeFileName` in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Configuring the Contact Form

By default, the contact form does **not** fake submissions. Without an endpoint configured, submitting validates the form and offers a pre-filled `mailto:` draft.

To enable live form submissions (e.g., via Formspree, Web3Forms, or your own API endpoint):

1. Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

2. Set your endpoint URL:

```env
NEXT_PUBLIC_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

3. Restart the dev server or redeploy.

## Deploying to Cloudflare

This site is configured for static export (`output: "export"` in [`next.config.ts`](next.config.ts)) and **Cloudflare Workers Static Assets** via [`wrangler.jsonc`](wrangler.jsonc), serving the generated `out/` directory with custom security and caching headers from [`public/_headers`](public/_headers).

### Option A: Git-Connected Deploy (Cloudflare Workers Builds)

1. Push this repository to GitHub (or GitLab).
2. Open the **Cloudflare Dashboard → Workers & Pages → Create → Import a repository**.
3. Select this repository and configure:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
4. Under **Build variables / Environment variables**, optionally add (these are embedded at build time because the site is statically exported):
   - `NEXT_PUBLIC_SITE_URL` — set this to your production domain (e.g., `https://hariroka.com`) before building so `sitemap.xml`, `robots.txt`, and Open Graph metadata use the correct URL. When unset, no sitemap is published.
   - `NEXT_PUBLIC_CONTACT_ENDPOINT` — your form submission endpoint URL
5. Click **Save and Deploy**. Every push to `main` will automatically rebuild and deploy.
6. Attach your custom domain under **Settings → Domains & Routes**.

### Option B: CLI Deploy with Wrangler

```bash
npx wrangler login
npm run cf:deploy
```

To preview the static bundle locally via Wrangler before deploying:

```bash
npm run cf:preview
```

> **Note:** If you prefer **Cloudflare Pages** instead of Workers, use build command `npm run build` and build output directory `out`. `public/_headers` is applied automatically on both platforms.
