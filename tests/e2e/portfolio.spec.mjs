import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import net from "node:net";
import { chromium } from "playwright";

const PREVIEW_DRAFTS = process.argv.includes("--preview-drafts");

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.listen(0, "127.0.0.1", () => {
      const addr = srv.address();
      srv.close(() => resolve(addr.port));
    });
    srv.on("error", reject);
  });
}

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.status < 500) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for Astro preview server at ${url}`);
}

const port = await getFreePort();
const BASE_URL = `http://127.0.0.1:${port}`;

const server = spawn(
  process.platform === "win32" ? "npx.cmd" : "npx",
  ["astro", "preview", "--host", "127.0.0.1", "--port", String(port)],
  {
    stdio: ["ignore", "pipe", "pipe"],
    shell: process.platform === "win32",
  },
);

const browser = await chromium.launch({ headless: true });

try {
  await waitForServer(BASE_URL);

  const expectedLangs = [
    { path: "/", lang: "en" },
    { path: "/ja/", lang: "ja" },
    { path: "/zh/", lang: "zh-CN" },
    { path: "/ko/", lang: "ko" },
    { path: "/ru/", lang: "ru" },
    { path: "/pt/", lang: "pt-BR" },
    { path: "/fr/", lang: "fr" },
  ];

  // 1. All 7 locale homepages, console errors, and layout integrity
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => {
    pageErrors.push(err.message);
  });

  for (const item of expectedLangs) {
    const res = await page.goto(`${BASE_URL}${item.path}`, { waitUntil: "networkidle" });
    assert.equal(res?.status(), 200, `Expected 200 for ${item.path}`);
    const htmlLang = await page.getAttribute("html", "lang");
    assert.equal(htmlLang, item.lang, `Expected html[lang]="${item.lang}" at ${item.path}`);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    assert.equal(overflow, false, `Horizontal overflow at 1280px on ${item.path}`);
  }

  // 2. Same-page language switching via LanguageSwitcher menu
  await page.goto(`${BASE_URL}/projects/`, { waitUntil: "networkidle" });
  const langTrigger = page.locator("[data-lang-trigger]").first();
  await langTrigger.click();
  const langMenuVisible = await page.locator("[data-lang-list]").first().isVisible();
  assert.equal(langMenuVisible, true, "LanguageSwitcher menu should open on click");
  await page.locator('[data-lang-list] a[href="/ja/projects/"]').first().click();
  await page.waitForURL("**/ja/projects/");
  assert.equal(await page.getAttribute("html", "lang"), "ja");

  // 3. Theme switcher persistence + Escape keyboard support
  await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
  const themeBtn = page.locator("[data-theme-trigger]").first();
  await themeBtn.click();
  await page.locator('[data-theme-listbox] [data-theme-option="dark"]').first().click();
  const themeAttr = await page.getAttribute("html", "data-theme");
  assert.equal(themeAttr, "dark", "Theme should switch to dark");
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.getAttribute("html", "data-theme"), "dark", "Dark theme should persist across reload");

  // Keyboard Escape closes menu and returns focus
  await page.locator("[data-theme-trigger]").first().focus();
  await page.keyboard.press("Enter");
  assert.equal(await page.locator("[data-theme-listbox]").first().isVisible(), true);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("[data-theme-listbox]").first().isVisible(), false);

  // Reset theme to light for subsequent visual checks
  await page.locator("[data-theme-trigger]").first().click();
  await page.locator('[data-theme-listbox] [data-theme-option="light"]').first().click();

  // 4. Projects directory & filtering & detail route
  await page.goto(`${BASE_URL}/projects/`, { waitUntil: "networkidle" });
  const totalProjectCards = await page.locator("[data-project-card]").count();
  assert.equal(totalProjectCards, 9, "Expected 9 project cards in /projects/");
  const docFilter = page.locator('[data-filter-category="documentation"]');
  assert.ok((await docFilter.count()) > 0, "Expected documentation category filter");
  await docFilter.first().click();
  const visibleCards = await page.locator("[data-project-card]:not([hidden])").count();
  assert.ok(visibleCards >= 1 && visibleCards < 9, "Documentation filter should narrow project cards");
  await page.goto(`${BASE_URL}/projects/md2pdf/`, { waitUntil: "networkidle" });
  const mdTitle = await page.locator("h1").innerText();
  assert.ok(mdTitle.includes("MD2PDF"), "MD2PDF case study heading should render");

  // 5. Labs & Contact composer
  await page.goto(`${BASE_URL}/labs/`, { waitUntil: "networkidle" });
  assert.equal(await page.locator("article.surface-card").count(), 9, "Expected 9 lab entries in /labs/");

  await page.goto(`${BASE_URL}/contact/`, { waitUntil: "networkidle" });
  await page.fill("#contact-subject", "Collaboration Inquiry");
  await page.fill("#contact-message", "Hello Girish, reaching out regarding product engineering.");
  assert.equal(
    await page.locator('[data-contact-composer] a[href="mailto:admin@ladestack.in"]').count(),
    1,
    "Direct contact email link should point to admin@ladestack.in",
  );

  // 6. Responsive viewports across Latin, CJK, Cyrillic
  for (const vp of [
    { width: 320, height: 700 },
    { width: 375, height: 812 },
    { width: 768, height: 1024 },
    { width: 1024, height: 768 },
    { width: 1440, height: 900 },
  ]) {
    await page.setViewportSize(vp);
    for (const p of ["/", "/projects/", "/ja/", "/ru/", "/fr/"]) {
      await page.goto(`${BASE_URL}${p}`, { waitUntil: "networkidle" });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      assert.equal(overflow, false, `Overflow at ${vp.width}px on ${p}`);
    }
  }

  // 7. Blog draft check: excluded in prod, active in preview
  await page.setViewportSize({ width: 1280, height: 800 });
  if (!PREVIEW_DRAFTS) {
    await page.goto(`${BASE_URL}/blog/`, { waitUntil: "networkidle" });
    assert.equal(await page.locator("[data-article-card]").count(), 0, "Production build must show 0 draft articles");
    const draftRes = await page.goto(`${BASE_URL}/blog/browser-based-development/`);
    assert.equal(draftRes?.status(), 404, "Draft article URL must return 404 in production build");
  } else {
    await page.goto(`${BASE_URL}/blog/`, { waitUntil: "networkidle" });
    assert.equal(await page.locator("[data-article-card]").count(), 10, "Preview build must show 10 draft articles");

    const searchInput = page.locator("#journal-search");
    await searchInput.fill("Astro");
    const filteredCount = await page.locator("[data-article-card]:not([hidden])").count();
    assert.ok(filteredCount >= 1 && filteredCount < 10, "Blog client search should filter matching articles");

    await page.goto(`${BASE_URL}/blog/category/engineering/`, { waitUntil: "networkidle" });
    assert.ok((await page.locator("[data-article-card]").count()) >= 1, "Category route should list articles");

    await page.goto(`${BASE_URL}/blog/browser-based-development/`, { waitUntil: "networkidle" });
    assert.ok((await page.locator(".toc-panel__link").count()) >= 2, "Article TOC should render headings");
    const copyBtn = page.locator(".code-copy-btn").first();
    if ((await copyBtn.count()) > 0) {
      await copyBtn.click();
    }
    await page.locator("[data-lang-trigger]").first().click();
    await page.locator('[data-lang-list] a[href="/ja/blog/browser-based-development/"]').first().click();
    await page.waitForURL("**/ja/blog/browser-based-development/");
    assert.equal(await page.getAttribute("html", "lang"), "ja");
  }

  // 8. Progressive enhancement (JavaScript disabled)
  const noJsCtx = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1280, height: 800 },
  });
  const noJsPage = await noJsCtx.newPage();
  await noJsPage.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded" });
  const heroOpacity = await noJsPage.locator("h1").evaluate((el) => getComputedStyle(el).opacity);
  assert.equal(heroOpacity, "1", "Hero heading must remain visible without JavaScript");
  await noJsPage.goto(`${BASE_URL}/projects/`, { waitUntil: "domcontentloaded" });
  assert.equal(await noJsPage.locator("[data-project-card]").count(), 9, "Projects must render without JavaScript");
  await noJsCtx.close();

  assert.equal(consoleErrors.length, 0, `Unexpected console errors: ${consoleErrors.join(" | ")}`);
  assert.equal(pageErrors.length, 0, `Unexpected page errors: ${pageErrors.join(" | ")}`);

  console.log(
    `Playwright E2E verification PASSED (${PREVIEW_DRAFTS ? "draft-preview" : "production"} mode): 7 locales, language switching, theme persistence, keyboard navigation, filters, responsive 320-1440px, and JS-disabled mode verified with 0 errors.`,
  );
} finally {
  await browser.close();
  server.kill("SIGTERM");
}
