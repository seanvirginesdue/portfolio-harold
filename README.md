# Developer portfolio

A statically generated portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Motion. It runs on Vercel's free Hobby plan with no database, backend, or required environment variables.

## Install and run

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |

## Customize your information

All content lives in **`src/data/portfolio.ts`**. Search for `REPLACE` to find every placeholder: name, email, social links, location, experience, education, certifications, and project roles.

Replace `public/resume.pdf` with your own resume, keeping the same file name. The included file is only a placeholder.

Colors, radii, shadows, and type sizes are defined at the top of `src/styles/globals.css`.

### Replace the profile image

1. Put a portrait photo (4:5, at least 1000 × 1250 px) in `public/images/`.
2. Set `profile.image` in the data file:

```ts
image: { src: "/images/profile.jpg", alt: "Portrait of Your Name" },
```

It is used in both the hero and About sections, and Next.js optimizes it automatically.

### Update projects

Edit the `projects` array. Each entry creates a home page card and a page at `/projects/<slug>`.

- `links`: add a URL, or leave `null` to show "coming soon".
- `layout`: `split` and `cinematic` are full width; `portrait` and `panel` are half width, so use them in pairs.
- `theme`: `mist`, `sky`, `white`, or `night`.
- `visual`: use a built-in mockup, or your own screenshot (16:10):

```ts
visual: { type: "image", src: "/images/my-project.png", alt: "Dashboard showing ..." },
```

## Connect GitHub

Set `github.username`, then set `github.liveRepositories` to `true`. The four most recently updated public repositories are fetched without a token and refreshed daily. If GitHub is unavailable, the curated list is shown.

The contribution grid is intentionally empty. Contribution data needs GitHub's GraphQL API and a token; `src/lib/github.ts` notes where to add it.

## Contact form

Without setup, the form validates the message and opens it in the visitor's email app. It never reports that a message was delivered.

To send directly from the page with the free Web3Forms service:

1. Request an access key at https://web3forms.com.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WEB3FORMS_KEY`.
3. Add the same variable in Vercel under **Settings > Environment Variables**, then redeploy.

This key is designed to be public. Check Web3Forms for its current free limits.

## Deploy to Vercel

1. Create an empty GitHub repository, then push:

```bash
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/your-username/your-repository.git
git push -u origin main
```

2. In Vercel, choose **Add New > Project** and import the repository.
3. Keep the detected Next.js settings and select **Deploy**.

Every push to `main` deploys automatically.

## Custom domain

1. In the Vercel project, open **Settings > Domains** and add your domain.
2. Create the DNS records Vercel shows at your domain registrar.
3. Wait for verification. HTTPS is set up automatically.
4. Redeploy so canonical URLs, the sitemap, and social previews use the new domain.

If you host elsewhere, set `NEXT_PUBLIC_SITE_URL`.

## Structure

```text
src/
  app/          Routes, metadata, sitemap, robots, generated images
  components/   layout, sections, projects, mockups, contact, motion, ui
  data/         portfolio.ts, all editable content
  hooks/        Active section tracking
  lib/          GitHub, contact, site URL, helpers
  styles/       Design tokens and global styles
  types/        Content types
public/         Resume and images
```
