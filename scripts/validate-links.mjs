import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");

if (!fs.existsSync(DIST)) {
  console.error("dist/ directory not found. Run npm run build first.");
  process.exit(1);
}

function walkHtml(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkHtml(full));
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

function resolveDistPath(urlRef) {
  const clean = urlRef.split("#")[0].split("?")[0];
  if (!clean.startsWith("/")) return null;
  const rel = clean.slice(1);
  if (!rel) return path.join(DIST, "index.html");

  const direct = path.join(DIST, rel);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;

  const withIndex = path.join(DIST, rel, "index.html");
  if (fs.existsSync(withIndex) && fs.statSync(withIndex).isFile()) return withIndex;

  return false;
}

const htmlFiles = walkHtml(DIST);
const errors = [];
let checkedRefs = 0;

for (const filePath of htmlFiles) {
  const html = fs.readFileSync(filePath, "utf8");
  const rel = path.relative(ROOT, filePath);

  if (!/<html\b[^>]*\blang="[^"]+"/i.test(html)) {
    errors.push(`${rel}: missing <html lang="..."> attribute`);
  }

  if (!filePath.endsWith(`${path.sep}404.html`)) {
    if (!/<link\b[^>]*\brel="canonical"/i.test(html)) {
      errors.push(`${rel}: missing canonical link tag`);
    }
    if (!/<link\b[^>]*\bhreflang="x-default"/i.test(html)) {
      errors.push(`${rel}: missing hreflang="x-default" link tag`);
    }
  }

  const refRe = /(?:href|src)=["'](\/[^"'#?]*)(?:[?#][^"']*)?["']/gi;
  let match;
  while ((match = refRe.exec(html)) !== null) {
    const target = match[1];
    checkedRefs++;
    const resolved = resolveDistPath(target);
    if (resolved === false) {
      errors.push(`${rel}: broken local reference "${target}"`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Link & SEO validation FAILED with ${errors.length} issue(s):`);
  for (const err of errors.slice(0, 40)) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(
  `Link & SEO validation PASSED: checked ${htmlFiles.length} HTML files and ${checkedRefs} internal references with 0 broken links.`,
);
