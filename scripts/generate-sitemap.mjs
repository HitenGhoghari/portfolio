import { readFile, writeFile } from "node:fs/promises";

const rawSiteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "");
const siteUrl = rawSiteUrl.replace(/\/$/, "");

if (!siteUrl) {
  console.log(
    "SITE_URL / VERCEL_PROJECT_PRODUCTION_URL / VERCEL_URL is not set; skipping sitemap & canonical URL rewrite."
  );
  process.exit(0);
}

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
await writeFile(robotsPath, `${cleanedRobots}\nSitemap: ${siteUrl}/sitemap.xml\n`);

const llmsPath = "dist/llms.txt";
const llms = await readFile(llmsPath, "utf8").catch(() => null);
if (llms) {
  const updatedLlms = llms
    .replace(/\]\(\/([^)]*)\)/g, `](${siteUrl}/$1)`)
    .replace(/Authoritative Resume PDF:\*\* \/resume\.pdf/, `Authoritative Resume PDF:** ${siteUrl}/resume.pdf`);
  await writeFile(llmsPath, updatedLlms);
}

const htmlPath = "dist/index.html";
let html = await readFile(htmlPath, "utf8");
html = html.replace(
  /content="\/images\/gargantua-inspired\.jpg"/g,
  `content="${siteUrl}/images/gargantua-inspired.jpg"`
);
html = html.replace(
  /"@id":\s*"#website"/,
  `"@id": "${siteUrl}/#website",\n            "url": "${siteUrl}/"`
);
html = html.replace(
  /"@id":\s*"#person"/g,
  `"@id": "${siteUrl}/#person"`
);
html = html.replace(
  `"name": "Hiten Ghoghari",`,
  `"name": "Hiten Ghoghari",\n            "url": "${siteUrl}/",`
);
if (!html.includes('rel="canonical"')) {
  html = html.replace(
    "</head>",
    `  <link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />\n  </head>`
  );
}
await writeFile(htmlPath, html);

console.log(`Generated sitemap, robots.txt, llms.txt, and absolute metadata for ${siteUrl}`);
