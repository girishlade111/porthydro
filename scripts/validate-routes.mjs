import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const PREVIEW_MODE = process.argv.includes("--preview");
const LOCALES = ["en", "ja", "zh", "ko", "ru", "pt", "fr"];

const STATIC_PATHS = [
  "",
  "about",
  "about/education",
  "about/philosophy",
  "about/journey",
  "ladestack",
  "ladestack/vision",
  "ladestack/ecosystem",
  "ladestack/roadmap",
  "projects",
  "labs",
  "skills",
  "services",
  "process",
  "blog",
  "contact",
  "faq",
  "privacy",
  "terms",
  "license",
  "cookies",
  "accessibility",
  "disclaimer",
];

const PROJECT_SLUGS = fs
  .readdirSync(path.join(ROOT, "src", "content", "projects", "en"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.replace(/\.json$/, ""));

const LAB_SLUGS = fs
  .readdirSync(path.join(ROOT, "src", "content", "labs", "en"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.replace(/\.json$/, ""));

const BLOG_SLUGS = fs
  .readdirSync(path.join(ROOT, "src", "content", "blog", "en"))
  .filter((f) => f.endsWith(".md"))
  .map((f) => f.replace(/\.md$/, ""));

if (!fs.existsSync(DIST)) {
  console.error("dist/ directory not found. Run npm run build first.");
  process.exit(1);
}

const errors = [];

function checkHtml(urlPath) {
  const clean = urlPath.replace(/^\/+|\/+$/g, "");
  const filePath = clean ? path.join(DIST, clean, "index.html") : path.join(DIST, "index.html");
  if (!fs.existsSync(filePath)) {
    errors.push(`Missing route output: ${path.relative(ROOT, filePath)}`);
  }
}

for (const locale of LOCALES) {
  const prefix = locale === "en" ? "" : `${locale}/`;
  for (const sub of STATIC_PATHS) {
    checkHtml(`${prefix}${sub}`);
  }
  for (const slug of PROJECT_SLUGS) {
    checkHtml(`${prefix}projects/${slug}`);
  }
  for (const slug of LAB_SLUGS) {
    checkHtml(`${prefix}labs/${slug}`);
  }
  const rssFile = locale === "en" ? path.join(DIST, "rss.xml") : path.join(DIST, locale, "rss.xml");
  if (!fs.existsSync(rssFile)) {
    errors.push(`Missing RSS feed: ${path.relative(ROOT, rssFile)}`);
  }

  for (const slug of BLOG_SLUGS) {
    const blogFile = path.join(DIST, prefix ? locale : "", "blog", slug, "index.html");
    if (PREVIEW_MODE) {
      if (!fs.existsSync(blogFile)) {
        errors.push(`Preview build missing draft article page: ${path.relative(ROOT, blogFile)}`);
      }
    } else if (fs.existsSync(blogFile)) {
      errors.push(`Production build leaked draft article page: ${path.relative(ROOT, blogFile)}`);
    }
  }
}

for (const extraFile of ["404.html", "robots.txt", "favicon.svg", "sitemap-index.xml"]) {
  if (!fs.existsSync(path.join(DIST, extraFile))) {
    errors.push(`Missing root artifact: dist/${extraFile}`);
  }
}

if (errors.length > 0) {
  console.error(`Route validation FAILED with ${errors.length} issue(s):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(
  `Route validation PASSED (${PREVIEW_MODE ? "preview" : "production"} mode): 161 core pages, 63 project pages, 63 lab pages, 7 RSS feeds, 404, robots.txt, and sitemap verified.`,
);
