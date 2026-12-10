# tantricmassage.pro

Static Astro site migrated from WordPress, served by Cloudflare Workers static assets.

```bash
npm install
npm run dev        # local dev server
npm run build      # build to ./dist
npx wrangler deploy
```

## Where things live

| What | Where |
| --- | --- |
| Pages (same URLs as WordPress) | `src/pages/*.astro`, content in `src/data/pages/*.json` |
| Homepage | `src/pages/index.astro` (copy from `src/data/pages/home.json`) |
| Package detail sheets (old popups) | `src/data/popups.json` |
| Blog posts (served at `/<slug>/`) | `src/content/blog/*.md` (`slug` in frontmatter = exact WordPress slug) |
| Images (WebP) | `src/assets/uploads/<year>/<month>/` |
| Meta descriptions for pages | `src/data/seo.ts` |
| Business details, WhatsApp/Telegram links, nav | `src/config.ts` |
| 301 redirects / headers | `public/_redirects`, `public/_headers` |

## Booking

There is no form service. The booking form (`src/components/BookingForm.astro`) opens
WhatsApp (`wa.me/60164649008`) with the chosen package, place, date and time pre-filled.
