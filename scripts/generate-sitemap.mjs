import { readFile, writeFile } from "node:fs/promises";

const rawSiteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "");
const siteUrl = rawSiteUrl.replace(/\/$/, "");

if (!siteUrl) {
  console.log(
    "SITE_URL / VERCEL_PROJECT_PRODUCTION_URL is not set; skipping sitemap & canonical URL rewrite."
  );
  process.exit(0);
}

const routes = [
  "/",
  "/resume",
  "/projects/telco-churn",
  "/projects/mobile-games-ab",
  "/projects/lavanya-memories",
  "/projects/travis"
];

const urls = routes.map((route) => `  <url><loc>${siteUrl}${route}</loc></url>`).join("\n");
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
await writeFile("dist/sitemap.xml", xml);

const robotsPath = "dist/robots.txt";
const robots = await readFile(robotsPath, "utf8").catch(() => "User-agent: *\nAllow: /\n");
const cleanedRobots = robots
  .split("\n")
  .filter((line) => !line.toLowerCase().startsWith("sitemap:"))
  .join("\n")
  .trimEnd();
await writeFile(robotsPath, `${cleanedRobots}\nSitemap: ${siteUrl}/sitemap.xml\n`);

const htmlPath = "dist/index.html";
let html = await readFile(htmlPath, "utf8");
html = html.replace(
  /content="\/images\/gargantua-inspired\.jpg"/g,
  `content="${siteUrl}/images/gargantua-inspired.jpg"`
);
if (!html.includes('rel="canonical"')) {
  html = html.replace(
    "</head>",
    `  <link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />\n  </head>`
  );
}
await writeFile(htmlPath, html);

console.log(`Generated sitemap, robots.txt, and absolute metadata for ${siteUrl}`);
