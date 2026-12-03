# Pavithra K — Embedded Software Developer Portfolio

A modern, responsive Next.js portfolio built with the App Router, React, TypeScript and custom CSS.

## Refinements in this version
- Fonts loaded with `next/font` (faster, no render-blocking CSS import)
- Readable type sizes (small labels raised from 7–9px to 10.5–12px)
- Active-section highlighting in the nav, scroll progress bar, skip-to-content link and visible keyboard focus
- Fixed: project cards stayed invisible after switching filters
- Removed arrow icons that made non-clickable cards and certificates look like links
- Image optimization enabled, richer metadata, theme colour, favicon and Person structured data
- Set `NEXT_PUBLIC_SITE_URL` (e.g. in Vercel) to your live domain for correct social-preview links

## Included
- Dual-tone theme: deep teal and warm cream bands with a coral accent (colours are CSS variables at the top of `app/globals.css`; cream bands use the `tone-light` class)
- Your uploaded portrait in the About section
- CSS microcontroller-chip illustration in the hero (no development-board imagery)
- Resume PDF linked from the hero and contact section
- Skills, experience, projects, education, certifications and contact sections
- Responsive mobile navigation
- Project category filters
- Scroll reveal animations and reduced-motion support
- Metadata and Open Graph basics

## Run locally

1. Install Node.js LTS from https://nodejs.org/ if it is not already installed.
2. Extract this ZIP.
3. Open the `pavithra-nextjs-portfolio` folder in VS Code.
4. In VS Code, open Terminal → New Terminal.
5. Run:

   ```bash
   npm install
   npm run dev
   ```

6. Open http://localhost:3000 in your browser.

To create a production build:

```bash
npm run build
npm start
```

## Files to know
- `app/page.tsx` — page content and interactions
- `app/globals.css` — all styling and responsive design
- `app/layout.tsx` — page metadata and root layout
- `public/images/pavithra-profile.webp` — uploaded profile photo
- `public/Pavithra-K-Resume.pdf` — uploaded resume

## Personal details
Your email, phone, LinkedIn and GitHub links have been added from the resume you supplied. Review them before publishing publicly. Project and experience summaries are based on your resume; edit any wording to reflect your exact contribution and preferred level of detail.

## Publish
Push the project to GitHub, then import the repository into Vercel. Vercel detects Next.js automatically. Use the default build command and output settings.
