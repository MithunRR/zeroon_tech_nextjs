# 1TechSpace.in

Marketing website for 1TechSpace — built with **Next.js (App Router)** and **Tailwind CSS**.

This is a conversion of the original static HTML/Bootstrap site (preserved in [`legacy/`](./legacy)) to a modern React/Next.js stack. All content, images, links, and the contact form were carried over unchanged.

## Tech stack

- [Next.js 15](https://nextjs.org/) — App Router
- [Tailwind CSS 3](https://tailwindcss.com/) — styling (replaces Bootstrap)
- [Embla Carousel](https://www.embla-carousel.com/) — hero / portfolio / reviews sliders (replaces jQuery + Owl Carousel)
- [Boxicons](https://boxicons.com/) — icons (loaded via CDN)
- Barlow font via `next/font`
- Contact form posts to [Formspree](https://formspree.io/) (same endpoint as before)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.jsx        # <html>, fonts, Boxicons, metadata
  page.jsx          # assembles all sections
  globals.css       # Tailwind + a few base/component styles
components/         # one file per section (Navbar, HeroSlider, About, ...)
lib/siteData.js     # all site copy/links/images in one place — edit content here
public/img/         # all images
legacy/             # the original static site, untouched, for reference
```

## Editing content

Site copy, links, services, projects, reviews, etc. live in [`lib/siteData.js`](./lib/siteData.js).
Edit there and every section updates automatically.

## Deployment (Vercel)

1. Push this branch to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new) — Vercel auto-detects Next.js.
3. Add the custom domain `1techspace.in` under **Project → Settings → Domains** and update your DNS records as Vercel instructs.

> Note: the `CNAME` file was only needed for GitHub Pages. On Vercel, the domain is configured in the dashboard instead.
