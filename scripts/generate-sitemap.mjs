import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE } from "../src/data/portfolio.js";
import { PROJECTS } from "../src/data/projects.js";
import { SKILL_SECTORS } from "../src/data/skills.js";

const DEFAULT_SITE_URL = "https://hitenghoghari.vercel.app";
const rawSiteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : DEFAULT_SITE_URL);
const siteUrl = rawSiteUrl.replace(/\/$/, "");
const today = new Date().toISOString().slice(0, 10);

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function replaceMetaTag(html, attr, key, content) {
  const escapedContent = esc(content);
  const doubleRe = new RegExp(
    `(<meta\\s+[^>]*${attr}=["']${key}["'][^>]*\\bcontent=")[^"]*("[^>]*>)`,
    "i"
  );
  if (doubleRe.test(html)) {
    return html.replace(doubleRe, `$1${escapedContent}$2`);
  }
  const singleRe = new RegExp(
    `(<meta\\s+[^>]*${attr}=["']${key}["'][^>]*\\bcontent=')[^']*('[^>]*>)`,
    "i"
  );
  if (singleRe.test(html)) {
    return html.replace(singleRe, `$1${escapedContent}$2`);
  }
  return html;
}

function replaceLinkHref(html, rel, content) {
  const re = new RegExp(`(<link\\s+[^>]*rel=["']${rel}["'][^>]*href=["'])[^"']*(["'][^>]*>)`, "i");
  return html.replace(re, `$1${esc(content)}$2`);
}

function replaceJsonLd(html, graphObject) {
  const json = JSON.stringify(graphObject, null, 2).replace(/</g, "\\u003c");
  return html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">\n${json}\n  </script>`
  );
}

function buildHomeStaticBody() {
  const projectsHtml = PROJECTS.map(
    (p) => `
        <li>
          <h3><a href="${siteUrl}/projects/${esc(p.slug)}">${esc(p.title)}</a> — ${esc(p.type)}</h3>
          <p>${esc(p.shortDescription)}</p>
          <p>Technologies: ${esc(p.stack.join(", "))}</p>
        </li>`
  ).join("");

  const skillsHtml = SKILL_SECTORS.map(
    (s) => `
        <li>
          <strong>${esc(s.title)}:</strong> ${esc(s.nodes.map((n) => n.label).join(", "))}
        </li>`
  ).join("");

  const expHtml = EXPERIENCE.map(
    (item) => `
        <li>
          <strong>${esc(item.role)}</strong> — ${esc(item.organization)} (${esc(item.period)}): ${esc(item.detail)}
        </li>`
  ).join("");

  return `
    <main>
      <header>
        <h1>${esc(PROFILE.name)} — ${esc(PROFILE.title)}</h1>
        <p>${esc(PROFILE.summary)}</p>
        <p>Location: ${esc(PROFILE.location)} · Email: <a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a> · <a href="${siteUrl}/resume">Resume</a> · <a href="${esc(PROFILE.github)}">GitHub</a> · <a href="${esc(PROFILE.linkedin)}">LinkedIn</a></p>
      </header>
      <section>
        <h2>Featured Case Studies</h2>
        <ul>${projectsHtml}</ul>
      </section>
      <section>
        <h2>Technical Skills</h2>
        <ul>${skillsHtml}</ul>
      </section>
      <section>
        <h2>Education &amp; Experience</h2>
        <p><strong>${esc(EDUCATION[0].degree)}</strong> — ${esc(EDUCATION[0].institution)} (${esc(EDUCATION[0].period)} · ${esc(EDUCATION[0].detail)})</p>
        <ul>${expHtml}</ul>
        <p>Certifications: ${esc(CERTIFICATIONS.map((c) => `${c.title} (${c.status})`).join("; "))}</p>
      </section>
    </main>`.trim();
}

function buildResumeStaticBody() {
  const skillsHtml = SKILL_SECTORS.map(
    (s) => `<li><strong>${esc(s.title)}:</strong> ${esc(s.nodes.map((n) => n.label).join(", "))}</li>`
  ).join("");

  return `
    <main>
      <h1>Resume — ${esc(PROFILE.name)}</h1>
      <p>${esc(PROFILE.title)} · ${esc(PROFILE.location)}</p>
      <p>${esc(PROFILE.summary)}</p>
      <p><a href="${siteUrl}/resume.pdf">Download PDF Resume</a> · <a href="${siteUrl}/">Back to portfolio</a></p>
      <h2>Education</h2>
      <p>${esc(EDUCATION[0].degree)}, ${esc(EDUCATION[0].institution)} (${esc(EDUCATION[0].period)}, ${esc(EDUCATION[0].detail)})</p>
      <h2>Experience</h2>
      <ul>${EXPERIENCE.map((e) => `<li><strong>${esc(e.role)}</strong> — ${esc(e.organization)} (${esc(e.period)}): ${esc(e.detail)}</li>`).join("")}</ul>
      <h2>Skills</h2>
      <ul>${skillsHtml}</ul>
    </main>`.trim();
}

function buildProjectStaticBody(project) {
  return `
    <main>
      <nav><a href="${siteUrl}/">Home</a> / <span>${esc(project.title)}</span></nav>
      <h1>${esc(project.title)} — ${esc(project.type)}</h1>
      <p>${esc(project.subtitle)}</p>
      <p>${esc(project.overview)}</p>
      <h2>Problem &amp; Objective</h2>
      <p>${esc(project.problemStatement)}</p>
      <p>${esc(project.objective)}</p>
      <h2>Technologies</h2>
      <p>${esc(project.stack.join(", "))}</p>
      <h2>Methodology</h2>
      <ul>${project.methodology.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
      <h2>Results &amp; Impact</h2>
      <ul>${project.results.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
      <h2>Key Learnings</h2>
      <ul>${project.learnings.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
      <p><a href="${esc(project.repo)}">View source repository on GitHub</a>${project.liveUrl ? ` · <a href="${esc(project.liveUrl)}">Open live project</a>` : ""}</p>
    </main>`.trim();
}

const sitemapRoutes = [
  { path: "/", priority: "1.0" },
  { path: "/resume", priority: "0.9" },
  ...PROJECTS.map((p) => ({
    path: `/projects/${p.slug}`,
    priority: p.roleFocus === "analyst" ? "0.9" : "0.8",
  })),
  { path: "/llms.txt", priority: "0.5" },
  { path: "/llms-full.txt", priority: "0.5" },
];

const urls = sitemapRoutes
  .map(
    ({ path: routePath, priority }) =>
      `  <url>\n    <loc>${siteUrl}${routePath}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`
  )
  .join("\n");
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
await writeFile("dist/sitemap.xml", xml, "utf8");

const robotsPath = "dist/robots.txt";
const robots = await readFile(robotsPath, "utf8").catch(() => "User-agent: *\nAllow: /\n");
const cleanedRobots = robots
  .split("\n")
  .filter((line) => !line.toLowerCase().startsWith("sitemap:"))
  .join("\n")
  .trimEnd();
await writeFile(robotsPath, `${cleanedRobots}\n\nSitemap: ${siteUrl}/sitemap.xml\n`, "utf8");

if (siteUrl !== DEFAULT_SITE_URL) {
  for (const file of ["dist/llms.txt", "dist/llms-full.txt"]) {
    const content = await readFile(file, "utf8").catch(() => null);
    if (content) {
      await writeFile(file, content.replaceAll(DEFAULT_SITE_URL, siteUrl), "utf8");
    }
  }
}

const templateHtmlRaw = await readFile("dist/index.html", "utf8");
const templateHtml =
  siteUrl !== DEFAULT_SITE_URL
    ? templateHtmlRaw.replaceAll(DEFAULT_SITE_URL, siteUrl)
    : templateHtmlRaw;

// 1. Enrich root dist/index.html with semantic non-JS fallback inside #root
const homeHtml = templateHtml.replace(
  '<div id="root"></div>',
  `<div id="root">${buildHomeStaticBody()}</div>`
);
await writeFile("dist/index.html", homeHtml, "utf8");

// 2. Pre-render dist/resume/index.html for SEO / AEO / social crawlers / fast SXO
const resumeUrl = `${siteUrl}/resume`;
const resumeTitle = "Resume — Hiten Ghoghari";
const resumeDesc =
  "Resume preview and PDF download for Hiten Ghoghari: BCA student, Backend Development Intern (CareerSahi EdTech), Python, Pandas, Statistics, React, and SQL.";
let resumeHtml = templateHtml;
resumeHtml = resumeHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(resumeTitle)}</title>`);
resumeHtml = replaceMetaTag(resumeHtml, "name", "description", resumeDesc);
resumeHtml = replaceMetaTag(resumeHtml, "property", "og:type", "profile");
resumeHtml = replaceMetaTag(resumeHtml, "property", "og:title", resumeTitle);
resumeHtml = replaceMetaTag(resumeHtml, "property", "og:description", resumeDesc);
resumeHtml = replaceMetaTag(resumeHtml, "property", "og:url", resumeUrl);
resumeHtml = replaceMetaTag(resumeHtml, "name", "twitter:title", resumeTitle);
resumeHtml = replaceMetaTag(resumeHtml, "name", "twitter:description", resumeDesc);
resumeHtml = replaceMetaTag(resumeHtml, "name", "twitter:url", resumeUrl);
resumeHtml = replaceLinkHref(resumeHtml, "canonical", resumeUrl);
resumeHtml = replaceJsonLd(resumeHtml, {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${resumeUrl}#webpage`,
      url: resumeUrl,
      name: resumeTitle,
      description: resumeDesc,
      mainEntity: {
        "@type": "Person",
        name: PROFILE.name,
        jobTitle: PROFILE.title,
        email: `mailto:${PROFILE.email}`,
        sameAs: [PROFILE.github, PROFILE.linkedin],
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Resume", item: resumeUrl },
      ],
    },
  ],
});
resumeHtml = resumeHtml.replace(
  '<div id="root"></div>',
  `<div id="root">${buildResumeStaticBody()}</div>`
);
await mkdir("dist/resume", { recursive: true });
await writeFile("dist/resume/index.html", resumeHtml, "utf8");
await writeFile("dist/resume.html", resumeHtml, "utf8");

// 3. Pre-render each project case study route under dist/projects/<slug>.html & <slug>/index.html
for (const project of PROJECTS) {
  const pageUrl = `${siteUrl}/projects/${project.slug}`;
  const pageTitle = `${project.title} — Case Study | Hiten Ghoghari`;
  const pageDesc = project.shortDescription;
  const imageUrl = project.charts?.[0]?.src
    ? `${siteUrl}${project.charts[0].src}`
    : `${siteUrl}/og-home-v1.jpg`;

  let projectHtml = templateHtml;
  projectHtml = projectHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(pageTitle)}</title>`);
  projectHtml = replaceMetaTag(projectHtml, "name", "description", pageDesc);
  projectHtml = replaceMetaTag(projectHtml, "property", "og:type", "article");
  projectHtml = replaceMetaTag(projectHtml, "property", "og:title", pageTitle);
  projectHtml = replaceMetaTag(projectHtml, "property", "og:description", pageDesc);
  projectHtml = replaceMetaTag(projectHtml, "property", "og:url", pageUrl);
  projectHtml = replaceMetaTag(projectHtml, "property", "og:image", imageUrl);
  projectHtml = replaceMetaTag(projectHtml, "property", "og:image:secure_url", imageUrl);
  projectHtml = replaceMetaTag(projectHtml, "name", "twitter:title", pageTitle);
  projectHtml = replaceMetaTag(projectHtml, "name", "twitter:description", pageDesc);
  projectHtml = replaceMetaTag(projectHtml, "name", "twitter:url", pageUrl);
  projectHtml = replaceMetaTag(projectHtml, "name", "twitter:image", imageUrl);
  if (project.charts?.[0]?.src) {
    projectHtml = projectHtml
      .replace(/<meta\s+property=["']og:image:(?:type|width|height)["'][^>]*>\s*/gi, "")
      .replace(/<meta\s+name=["']twitter:image:(?:type|width|height)["'][^>]*>\s*/gi, "");
    const chartAlt = `${project.title} — ${project.charts[0].title}`;
    projectHtml = replaceMetaTag(projectHtml, "property", "og:image:alt", chartAlt);
    projectHtml = replaceMetaTag(projectHtml, "name", "twitter:image:alt", chartAlt);
  }
  projectHtml = replaceLinkHref(projectHtml, "canonical", pageUrl);
  projectHtml = replaceJsonLd(projectHtml, {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${pageUrl}#article`,
        headline: pageTitle,
        description: pageDesc,
        url: pageUrl,
        image: imageUrl,
        author: {
          "@type": "Person",
          name: PROFILE.name,
          url: `${siteUrl}/`,
        },
        keywords: project.stack.join(", "),
        about: project.overview,
      },
      {
        "@type": "SoftwareSourceCode",
        name: project.title,
        codeRepository: project.repo,
        programmingLanguage: project.stack,
        author: {
          "@type": "Person",
          name: PROFILE.name,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: project.title, item: pageUrl },
        ],
      },
    ],
  });
  projectHtml = projectHtml.replace(
    '<div id="root"></div>',
    `<div id="root">${buildProjectStaticBody(project)}</div>`
  );

  const outDir = path.join("dist", "projects", project.slug);
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, "index.html"), projectHtml, "utf8");
  await writeFile(path.join("dist", "projects", `${project.slug}.html`), projectHtml, "utf8");
}

console.log(
  `Generated sitemap, robots.txt, and pre-rendered ${PROJECTS.length + 2} static route HTML files for ${siteUrl}`
);
