import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const LOCALES = ["en", "ja", "zh", "ko", "ru", "pt", "fr"];

const EXPECTED_COUNTS = {
  projects: 9,
  labs: 9,
  blog: 10,
  legal: 6,
};

const errors = [];

function walk(dir, filterFn) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, filterFn));
    } else if (!filterFn || filterFn(full)) {
      results.push(full);
    }
  }
  return results;
}

function parseSimpleFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const block = match[1];
  const data = {};
  const lines = block.split(/\r?\n/);
  let currentKey = null;
  let currentObj = null;

  for (const line of lines) {
    if (!line.trim()) continue;
    if (/^\s+-\s+/.test(line) && currentKey) {
      if (!Array.isArray(data[currentKey])) data[currentKey] = [];
      data[currentKey].push(line.replace(/^\s+-\s+/, "").replace(/^["']|["']$/g, ""));
      continue;
    }
    if (/^\s+\w+:/.test(line) && currentObj) {
      const idx = line.indexOf(":");
      const subKey = line.slice(0, idx).trim();
      const subVal = line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
      currentObj[subKey] = subVal;
      continue;
    }
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const rawVal = line.slice(colonIdx + 1).trim();
    if (!rawVal) {
      if (key === "tags") {
        data[key] = [];
        currentKey = key;
        currentObj = null;
      } else {
        data[key] = {};
        currentObj = data[key];
        currentKey = null;
      }
    } else {
      currentKey = null;
      currentObj = null;
      if (rawVal === "true") data[key] = true;
      else if (rawVal === "false") data[key] = false;
      else data[key] = rawVal.replace(/^["']|["']$/g, "");
    }
  }
  return data;
}

// 1. Validate collection counts and cross-locale parity
for (const [collection, perLocale] of Object.entries(EXPECTED_COUNTS)) {
  const ext = collection === "projects" || collection === "labs" ? ".json" : ".md";
  const keysByLocale = new Map();

  for (const locale of LOCALES) {
    const dir = path.join(ROOT, "src", "content", collection, locale);
    if (!fs.existsSync(dir)) {
      errors.push(`Missing directory: ${path.relative(ROOT, dir)}`);
      continue;
    }
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(ext));
    if (files.length !== perLocale) {
      errors.push(
        `Expected ${perLocale} ${ext} files in ${collection}/${locale}, found ${files.length}`,
      );
    }

    const keys = new Set();
    for (const file of files) {
      const fullPath = path.join(dir, file);
      const raw = fs.readFileSync(fullPath, "utf8");
      const rel = path.relative(ROOT, fullPath);

      if (ext === ".json") {
        try {
          const parsed = JSON.parse(raw);
          if (parsed.locale !== locale) {
            errors.push(`${rel}: locale "${parsed.locale}" does not match folder "${locale}"`);
          }
          if (!parsed.slug || !parsed.id) {
            errors.push(`${rel}: missing slug or id`);
          } else {
            keys.add(parsed.slug);
          }
        } catch (err) {
          errors.push(`${rel}: invalid JSON (${err.message})`);
        }
      } else {
        const fm = parseSimpleFrontmatter(raw);
        if (!fm) {
          errors.push(`${rel}: missing YAML frontmatter`);
          continue;
        }
        if (fm.locale !== locale) {
          errors.push(`${rel}: frontmatter locale "${fm.locale}" != folder "${locale}"`);
        }
        if (collection === "legal") {
          if (!fm.title || !fm.description || !fm.legalKey) {
            errors.push(`${rel}: missing required legal frontmatter field`);
          } else {
            keys.add(fm.legalKey);
          }
        } else {
          if (!fm.title || !fm.description || !fm.translationKey || !fm.slug) {
            errors.push(`${rel}: missing required blog frontmatter field`);
          }
          if (fm.draft !== true) {
            errors.push(`${rel}: blog article must currently have draft: true until owner approval`);
          }
          if (fm.reviewStatus !== "pending-owner-review") {
            errors.push(`${rel}: blog article must have reviewStatus: "pending-owner-review"`);
          }
          if (!fm.cover || !fm.cover.image || !fm.cover.alt) {
            errors.push(`${rel}: missing cover.image or cover.alt`);
          } else {
            const coverAbs = path.resolve(path.dirname(fullPath), fm.cover.image);
            if (!fs.existsSync(coverAbs)) {
              errors.push(`${rel}: broken cover asset path ${fm.cover.image}`);
            }
          }
          keys.add(fm.translationKey);
        }
      }
    }
    keysByLocale.set(locale, keys);
  }

  const refKeys = keysByLocale.get("en") || new Set();
  for (const locale of LOCALES) {
    const locKeys = keysByLocale.get(locale) || new Set();
    for (const k of refKeys) {
      if (!locKeys.has(k)) {
        errors.push(`${collection}/${locale}: missing translationKey "${k}" present in en`);
      }
    }
  }
}

// 2. Scan source files for forbidden punctuation, emoji, native select, placeholders, and privacy leaks
const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
const FORBIDDEN_PATTERNS = [
  { label: "em-dash (U+2014)", re: /\u2014/ },
  { label: "en-dash (U+2013)", re: /\u2013/ },
  { label: "emoji character", re: EMOJI_RE },
  { label: "lorem ipsum placeholder", re: /lorem\s+ipsum/i },
  { label: "TODO/TBD placeholder", re: /\b(?:TODO|TBD|FIXME)\b/ },
  { label: "private DOB disclosure", re: /\b14\s+May\s+2001\b|\b14\/05\/2001\b/i },
  { label: "private appendix marker", re: /Private\s+Appendix/i },
];

const sourceDirs = ["src", "public"];
const textExt = /\.(astro|ts|js|mjs|css|md|json|svg)$/i;
for (const dirName of sourceDirs) {
  const files = walk(path.join(ROOT, dirName), (f) => textExt.test(f));
  for (const filePath of files) {
    const raw = fs.readFileSync(filePath, "utf8");
    const rel = path.relative(ROOT, filePath);
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.re.test(raw)) {
        errors.push(`${rel}: contains forbidden ${rule.label}`);
      }
    }
    if (filePath.endsWith(".astro") && /<select[\s>]/i.test(raw)) {
      errors.push(`${rel}: contains forbidden native <select> element`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Content validation FAILED with ${errors.length} issue(s):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(
  "Content validation PASSED: 63 projects, 63 labs, 70 blog drafts, 42 legal docs, 0 policy/lint violations.",
);
