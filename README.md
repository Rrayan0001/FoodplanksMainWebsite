# Food Planks — a little escape in Yelahanka

A responsive restaurant portfolio built with Next.js App Router, React, TypeScript, and custom CSS. Forest green, ivory, and warm peach; Cormorant Garamond and DM Sans; editorial layouts and image-led storytelling.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Node.js 20.9+ is required. If Node isn't on this VM's PATH, run `export PATH="$HOME/.local/node/bin:$PATH"` first.

## Project structure

```
src/                 Next.js app, components and content data
public/images/       Optimised images served by the site
assets/              Raw source material (not served directly)
  brand/             Logos and wordmarks
  hero/              Hero section renders
  renders/           Full-size design renders
  photos/            Original photography and reels
docs/                Product and menu notes
```

## Formatting

```bash
npm run format        # format the codebase with Prettier
npm run format:check  # verify formatting without writing changes
```

## Production

```bash
npm run lint
npm run build
npm start
```

Deploy as a standard Next.js project (Vercel, or a Node server with `npm start`). Assets are local and optimized by Next.js; Google Fonts are downloaded and self-hosted at build time. No API keys or database are required.

Set `NEXT_PUBLIC_SITE_URL` to the deployed website origin for absolute social-sharing image URLs. On Vercel the preview URL is detected automatically.

## Features

- Multi-page site: cinematic slideshow hero, about, menu, banquet menus, and media (reels + photo gallery), with a shared sticky header, mobile drawer navigation, and footer.
- Accessible dialogs throughout (enquiry form, gallery and reel lightboxes, banquet summaries) with Escape-to-close and focus handling; keyboard-operable gallery, seating tabs, and banquet filters.
- Scroll reveals, hover effects, reduced-motion support, and progressive enhancement for content visibility.
- Real menu link to Food Planks’ published Zomato listing and phone/WhatsApp enquiries.
- Google Maps directions using the listed restaurant coordinates.
- SEO metadata, sitemap and robots generated from the site URL, social sharing images, custom icons, and a custom 404 page.
- A premium welcome intro on the home page: the emblem's wavy bands stroke-draw in from the outside in (gold, cream and orange, traced from the logo artwork), the centre mound pops, the Food Planks lockup rises, a "Setting your table" loader fills, then the veil lifts. Shows once per tab session, with Skip intro and Escape, background locking + inert content, and full bypass for reduced-motion preferences. Open `/?welcome=stay` to preview it deterministically.

No animation library is required.

## Site structure

- The multi-page site lives at the root: `/`, `/about`, `/menu`, `/banquet`, and `/media`. Old `/v2/...` URLs redirect permanently to the matching root page.
- "Find your table" / "Call us" use the restaurant phone number. The "Reserve a table" header button opens the WhatsApp enquiry form; it is the only enquiry entry point on the subpages.
- The hero slideshow can be paused with its pause/play control; reduced-motion preferences stop rotation entirely.

## Content and images

Edit restaurant information in `src/lib/restaurant.ts`, page copy in `src/app/page.tsx`, site copy in `src/lib/content.ts`, and theme tokens in `src/app/globals.css` / `src/app/v2.css`. Replace images in `public/images/` to update photography.

See `/credits` for sources. Photography is owner-supplied Food Planks imagery; food cards are cuisine inspiration rather than an asserted menu. Reservations complete externally by phone. Verify operational details before an official launch.

## Browser checks

```bash
npm run test:e2e
```

Playwright checks desktop/mobile rendering of the home page (gallery lightbox keyboard controls, seating tabs, FAQ, enquiry dialog), banquet showcase filtering and dialogs, WCAG AA accessibility on every page, and the welcome intro (preview mode, auto-exit, session behaviour, reduced-motion skip). It starts a production server on port 3100; build first. Uses the existing VM Chromium binary when available; otherwise run `npx playwright install chromium`.

### Reproducible mobile loading sample

With the production server running:

```bash
node scripts/performance.mjs
# Optional: PERF_URL=http://127.0.0.1:3100 node scripts/performance.mjs
```

This runs three cold-browser-cache samples at 390×844, DPR 3, 1.6 Mbps, 150ms latency, and 4× CPU slowdown. It reports median LCP, layout shift, and initial resource transfer. Local lab measurements are not real-user field results or an INP assessment.

Safari/WebKit validation on this VM is blocked by missing system libraries (`libevent`, GStreamer bad plugins, `libflite`, and `libavif`). Chromium tests cover the current verification; native iOS validation remains a deployment follow-up.
