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

## Writing blog posts (Pages CMS)

Posts can be written in the browser with [Pages CMS](https://app.pagescms.org): sign in with GitHub,
open `Sanju005/tantricmassage`, then **Blog posts → Add an entry**. The editor is configured in
[`.pages.yml`](.pages.yml). Saving commits to GitHub; Cloudflare then rebuilds and publishes the site.

- **URL slug** becomes the address: `https://tantricmassage.pro/<slug>/` (lowercase words with hyphens; don't change it after publishing).
- **Featured image** is used on blog cards and social shares; insert it in the post text as well to show it at the top.
- Uploaded images go to `src/assets/uploads/` and are converted to WebP automatically.
