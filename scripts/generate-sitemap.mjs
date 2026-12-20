import { readFile, writeFile } from "node:fs/promises";

const DEFAULT_SITE_URL = "https://hitenghoghari.vercel.app";
const rawSiteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : DEFAULT_SITE_URL);
const siteUrl = rawSiteUrl.replace(/\/$/, "");

const today = new Date().toISOString().slice(0, 10);
const routes = [
  { path: "/", priority: "1.0" },
  { path: "/resume", priority: "0.9" },
  { path: "/projects/telco-churn", priority: "0.9" },
  { path: "/projects/mobile-games-ab", priority: "0.9" },
  { path: "/projects/lavanya-memories", priority: "0.8" },
  { path: "/projects/travis", priority: "0.8" },
  { path: "/llms.txt", priority: "0.5" },
];

const urls = routes
  .map(
    ({ path, priority }) =>
      `  <url>\n    <loc>${siteUrl}${path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`
  )
  .join("\n");
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
await writeFile("dist/sitemap.xml", xml);

const robotsPath = "dist/robots.txt";
const robots = await readFile(robotsPath, "utf8").catch(() => "User-agent: *\nAllow: /\n");
const cleanedRobots = robots
  .split("\n")
  .filter((line) => !line.toLowerCase().startsWith("sitemap:"))
  .join("\n")
  .trimEnd();
await writeFile(robotsPath, `${cleanedRobots}\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

if (siteUrl !== DEFAULT_SITE_URL) {
  const llmsPath = "dist/llms.txt";
  const llms = await readFile(llmsPath, "utf8").catch(() => null);
  if (llms) {
    await writeFile(llmsPath, llms.replaceAll(DEFAULT_SITE_URL, siteUrl));
  }

  const htmlPath = "dist/index.html";
  const html = await readFile(htmlPath, "utf8");
  await writeFile(htmlPath, html.replaceAll(DEFAULT_SITE_URL, siteUrl));
}

console.log(`Generated sitemap, robots.txt, and metadata for ${siteUrl}`);
