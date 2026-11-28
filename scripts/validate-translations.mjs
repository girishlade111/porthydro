import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const ROOT = process.cwd();
const LOCALES = ["en", "ja", "zh", "ko", "ru", "pt", "fr"];

function loadTranslationModule(locale) {
  const filePath = path.join(ROOT, "src", "i18n", "translations", `${locale}.ts`);
  const source = fs.readFileSync(filePath, "utf8");
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: filePath,
  });

  const mod = { exports: {} };
  const context = vm.createContext({
    exports: mod.exports,
    module: mod,
  });
  vm.runInContext(transpiled.outputText, context);
  return mod.exports[locale] || mod.exports.default;
}

function flattenKeys(value, prefix = "", out = new Map()) {
  if (Array.isArray(value)) {
    out.set(`${prefix}.__length`, value.length);
    value.forEach((item, index) => flattenKeys(item, `${prefix}[${index}]`, out));
    return out;
  }
  if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      const next = prefix ? `${prefix}.${k}` : k;
      flattenKeys(v, next, out);
    }
    return out;
  }
  out.set(prefix, value);
  return out;
}

const maps = new Map();
for (const locale of LOCALES) {
  const dict = loadTranslationModule(locale);
  if (!dict) {
    console.error(`Failed to load translation object for locale "${locale}"`);
    process.exit(1);
  }
  maps.set(locale, flattenKeys(dict));
}

const refMap = maps.get("en");
const errors = [];
const summaryRows = [];

for (const locale of LOCALES) {
  const target = maps.get(locale);
  const missing = [];
  const extra = [];
  const empty = [];

  for (const [key, refVal] of refMap.entries()) {
    if (!target.has(key)) {
      missing.push(key);
    } else {
      const val = target.get(key);
      if (typeof val === "string" && val.trim().length === 0) {
        empty.push(key);
      }
      if (key.endsWith(".__length") && val !== refVal) {
        errors.push(`${locale}: array length mismatch at ${key} (${val} vs en ${refVal})`);
      }
    }
  }

  for (const key of target.keys()) {
    if (!refMap.has(key)) extra.push(key);
  }

  if (missing.length) errors.push(`${locale}: missing ${missing.length} keys (${missing.slice(0, 5).join(", ")})`);
  if (extra.length) errors.push(`${locale}: extra ${extra.length} keys (${extra.slice(0, 5).join(", ")})`);
  if (empty.length) errors.push(`${locale}: empty string at ${empty.slice(0, 5).join(", ")}`);

  const matched = [...refMap.keys()].filter((k) => target.has(k)).length;
  summaryRows.push({
    locale,
    matched,
    total: refMap.size,
    pct: ((matched / refMap.size) * 100).toFixed(1),
  });
}

console.log("Translation Dictionary Coverage:");
for (const row of summaryRows) {
  console.log(`  - ${row.locale}: ${row.matched}/${row.total} (${row.pct}%)`);
}

if (errors.length > 0) {
  console.error(`Translation validation FAILED with ${errors.length} issue(s):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log("Translation validation PASSED: 100% key parity across all 7 locales.");
