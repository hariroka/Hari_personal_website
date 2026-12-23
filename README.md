# Hari Bahadur Roka — Personal Portfolio Website

A modern, responsive personal portfolio website for **Hari Bahadur Roka**, QA Test Lead & Senior Quality Engineering Specialist, built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Features

- Sticky navigation with active section highlighting, mobile drawer menu, and dark/light theme toggle
- Split-layout hero with replaceable profile photo placeholder and animated experience counter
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
- `npm run build` — Create a production build
- `npm run start` — Serve the production build locally

## Replacing the Profile Image

1. Add your professional portrait image (recommended: square or 4:5 portrait, e.g., `800×900` JPG/WebP/PNG) to `public/profile.jpg`.
2. Update `profileImage` in [`src/data/portfolio.ts`](src/data/portfolio.ts):

```ts
profileImage: "/profile.jpg",
```

3. Remove `public/profile-placeholder.svg` if no longer needed.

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

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com](https://vercel.com) and click **Add New → Project**.
3. Import your repository (Vercel automatically detects Next.js).
4. Under **Environment Variables**, optionally add:
   - `NEXT_PUBLIC_CONTACT_ENDPOINT` — your form submission endpoint URL
   - `NEXT_PUBLIC_SITE_URL` — your production domain (for Open Graph, `sitemap.xml`, and `robots.txt`)
5. Click **Deploy**.
6. Every subsequent push to your main branch will automatically rebuild and redeploy.
