import type { APIRoute } from 'astro';
import { products } from '../data/products';

const pages = ['/', '/products', ...products.map((p) => `/products/${p.slug}`), '/gallery', '/guides', '/guides/wash-care-label-guide', '/guides/woven-vs-printed-labels', '/guides/latkan-paper-and-finishes', '/about', '/contact'];

export const GET: APIRoute = ({ site }) => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = pages
    .map((p) => `  <url><loc>${new URL(p, site).href.replace(/\/$/, p === '/' ? '/' : '')}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
