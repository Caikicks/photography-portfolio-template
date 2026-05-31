# NOIR ATELIER Photography Portfolio

A premium monochrome photography portfolio template built with Next.js and TailwindCSS.

## What's Included

- Fullscreen editorial home page
- Responsive portfolio grid
- About section with studio positioning and stats
- Contact section with email, phone, and address links
- Centralized editable content
- SEO, Open Graph, and Twitter card metadata

## Edit Content

All replaceable studio text, navigation labels, portfolio items, contact details, and image URLs are in:

```txt
data/site.ts
```

Update `siteContent.seo` before publishing so previews and search metadata match the final client.

## Replace Images

To use local images, place them in `public/images` and replace an image URL with a path such as:

```ts
image: "/images/project-01.jpg"
```

Recommended image sizes:

- Hero image: at least 2200px wide
- Portfolio images: at least 1800px wide
- About image: at least 1600px wide

The demo uses remote Unsplash URLs. Replace them before selling or publishing a final client version.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

## Delivery Checklist

- Replace studio name, tagline, about copy, and contact details in `data/site.ts`
- Replace every demo image with licensed client or template assets
- Update `siteContent.seo.url` to the production domain
- Run `npm run lint`
- Run `npm run build`
