# Deploying prayanlabels.com

The site is an Astro project. Cloudflare must **build** it before deploying; it no longer serves the repo folder as-is.

## Cloudflare Workers Builds (Git-connected)

In the Cloudflare dashboard → Workers & Pages → `prayanlabels` → Settings → Build:

- **Build command:** `npm run build` (optional: `wrangler.jsonc` also runs it before deploy)
- **Deploy command:** `npx wrangler deploy`
- **Root directory:** `/`

Node 22.12+ is required (Astro 7). Set the `NODE_VERSION` build variable to `22` if the default is older.

## Manual deploy from a laptop

```bash
npm install
npx wrangler login
npm run deploy
```

## After the first deploy

1. Open https://prayanlabels.com/products.html and check it redirects to `/products` (old Google links keep working).
2. Submit a test quote on `/contact` and confirm the email arrives from Formspree.
3. In Google Search Console, resubmit `https://prayanlabels.com/sitemap.xml`.
