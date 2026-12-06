# Prayan Labels & Craft website

Marketing site for prayanlabels.com, built with [Astro](https://astro.build) and served as static assets on Cloudflare Workers.

## Work on it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs ./dist
npm run preview   # serve the built site
```

## Where things live

| What | File |
| --- | --- |
| Phone, WhatsApp, email, address, hours, headline stats | `src/data/site.ts` |
| Products (names, copy, specs, MOQ, SEO titles) | `src/data/products.ts` |
| Product illustrations (until real photos arrive) | `src/components/ProductArt.astro` |
| Quote form (Formspree endpoint is in `site.ts`) | `src/components/QuoteForm.astro` |
| Colours, fonts, buttons | `src/styles/global.css` |
| Pages | `src/pages/` |

Adding a product to `products.ts` creates its page at `/products/<slug>`, adds it to the menu, footer, catalogue, quote form and sitemap.

## Deploy

`wrangler.jsonc` runs `npm run build` and uploads `./dist` only. See `DEPLOY.md`.
