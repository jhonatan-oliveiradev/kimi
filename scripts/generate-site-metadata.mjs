import { mkdir, writeFile } from "node:fs/promises";
import { getSiteOrigin } from "../lib/site-origin.mjs";

const origin = getSiteOrigin(process.env.NEXT_PUBLIC_SITE_URL);
await mkdir("public", { recursive: true });
await writeFile("public/robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + origin + "/sitemap.xml\n");
await writeFile(
  "public/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>' + origin + '/</loc>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n',
);
console.log("Generated robots.txt and sitemap.xml for the selected public origin");
