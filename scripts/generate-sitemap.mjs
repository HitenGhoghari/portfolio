import { readFile, writeFile } from "node:fs/promises";

const siteUrl = process.env.SITE_URL?.replace(/\/$/, "");
if (!siteUrl) {
  console.log("SITE_URL is not set; skipping sitemap generation. Set it to your deployed domain before production deployment.");
  process.exit(0);
}

const routes = [
  "/",
  "/resume",
  "/projects/telco-churn",
  "/projects/mobile-games-ab",
  "/projects/lavanya-memories",
  "/projects/travis",
];
const urls = routes.map((route) => `  <url><loc>${siteUrl}${route}</loc></url>`).join("\n");
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
await writeFile("dist/sitemap.xml", xml);

const robotsPath = "dist/robots.txt";
const robots = await readFile(robotsPath, "utf8").catch(() => "User-agent: *\nAllow: /\n");
const cleanedRobots = robots.split("\n").filter((line) => !line.toLowerCase().startsWith("sitemap:")).join("\n").trimEnd();
await writeFile(robotsPath, `${cleanedRobots}\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`Generated sitemap and robots.txt reference for ${siteUrl}`);
