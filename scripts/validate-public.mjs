import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const ALLOW_INDEXING = process.env.PUBLIC_ALLOW_INDEXING === "true";

if (!fs.existsSync(DIST)) {
  console.error("dist/ directory not found. Run npm run build first.");
  process.exit(1);
}

function walkAll(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkAll(full));
    else files.push(full);
  }
  return files;
}

const allFiles = walkAll(DIST);
const errors = [];

const LEAK_RULES = [
  { label: "private DOB disclosure", re: /\b14\s+May\s+2001\b|\b14\/05\/2001\b/i },
  { label: "private appendix marker", re: /Private\s+Appendix/i },
  { label: "master profile filename leak", re: /Girish_Balaso_Lade_Portfolio_Master_Profile/i },
  { label: "credential/token prefix", re: /\b(?:ghp_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,})\b/ },
  { label: "prohibited Google Translate widget", re: /translate\.google\.com\/translate_a/i },
  { label: "prohibited React/Next runtime fingerprint", re: /__NEXT_DATA__|_next\/static/ },
  { label: "em-dash in HTML/output", re: /\u2014/ },
];

for (const filePath of allFiles) {
  const rel = path.relative(ROOT, filePath);
  if (filePath.endsWith(".map")) {
    errors.push(`${rel}: source map file present in dist/`);
    continue;
  }
  if (!/\.(html|js|mjs|css|xml|txt|svg|json)$/i.test(filePath)) continue;

  const content = fs.readFileSync(filePath, "utf8");
  for (const rule of LEAK_RULES) {
    if (rule.re.test(content)) {
      errors.push(`${rel}: detected ${rule.label}`);
    }
  }

  if (filePath.endsWith(".html") && !ALLOW_INDEXING) {
    if (!/<meta\s+name="robots"\s+content="noindex,\s*nofollow"/i.test(content)) {
      errors.push(`${rel}: missing noindex, nofollow meta robots while PUBLIC_ALLOW_INDEXING is false`);
    }
  }
}

const enRss = path.join(DIST, "rss.xml");
if (fs.existsSync(enRss)) {
  const rssContent = fs.readFileSync(enRss, "utf8");
  if (!/<rss\s+version="2\.0"/i.test(rssContent)) {
    errors.push("dist/rss.xml: invalid RSS root element");
  }
  if (/<item>/i.test(rssContent)) {
    errors.push("dist/rss.xml: draft articles leaked into production RSS feed");
  }
}

if (errors.length > 0) {
  console.error(`Public artifact safety check FAILED with ${errors.length} issue(s):`);
  for (const err of errors.slice(0, 40)) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(
  `Public artifact safety check PASSED: scanned ${allFiles.length} built files with 0 leaks, 0 source maps, and valid robots/RSS rules.`,
);
