import assert from "node:assert/strict";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { createServer } from "vite";
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";

// Presentation/controller smoke only: no sign-in, Supabase, CAPTCHA or log writes.
const server = await createServer({ server: { host: "127.0.0.1", port: 5193, strictPort: true }, logLevel: "error" });
let browser;
try {
  await server.listen();
  const origin = "http://127.0.0.1:5193";
  const html = (await readFile(new URL("../../index.html", import.meta.url), "utf8"))
    .replace('<script type="module" src="./js/main.js"></script>', "");
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  const blocked = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) { blocked.push(url.origin); await route.abort(); return; }
    if (url.pathname === "/") { await route.fulfill({ contentType: "text/html", body: html }); return; }
    await route.continue();
  });
  await page.goto(origin);
  await page.evaluate(async () => {
    const [{ createUI }, { createApplicationController }] = await Promise.all([import("/js/ui.js"), import("/js/app.js")]);
    document.getElementById("auth-main").hidden = true;
    document.getElementById("protected-app").hidden = false;
    for (const id of ["profile-loading", "profile-onboarding", "profile-home"]) document.getElementById(id).hidden = true;
    document.getElementById("app").hidden = false;
    for (let parent = document.getElementById("app").parentElement; parent; parent = parent.parentElement) parent.hidden = false;
    document.getElementById("destination-title").textContent = "Analyze";
    let controller;
    const handlers = new Proxy({ onSelectFood: (id) => controller.selectFood(id) }, { get: (target, key) => target[key] ?? (() => {}) });
    const ui = createUI(handlers);
    controller = createApplicationController(ui);
    window.catalogReview = { controller, ui };
    controller.initialize();
  });
  const checks = [];
  const output = new URL("../../.vercel/catalog-f3-review/", import.meta.url);
  await mkdir(output, { recursive: true });
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await page.evaluate(() => window.catalogReview.controller.analyze("150g banana"));
    await page.waitForFunction(() => document.getElementById("app").dataset.appState === "AMBIGUOUS");
    const choices = page.locator("#match-list button");
    assert.equal(await choices.count(), 3);
    assert.match(await choices.nth(0).innerText(), /Variety unspecified.*Raw/s);
    assert.match(await choices.nth(1).innerText(), /Saba.*Raw/s);
    assert.match(await choices.nth(2).innerText(), /Lakatan.*Raw/s);
    assert.equal(await page.evaluate(() => document.activeElement.dataset.foodId), "banana");
    await page.screenshot({ path: fileURLToPath(new URL(`banana-choices-${width}.png`, output)) });
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await page.waitForFunction(() => document.getElementById("app").dataset.appState === "SUCCESS");
    assert.match(await page.locator("#result-food-name").innerText(), /Lakatan/);
    assert.equal(await page.locator("#serving-adjustment").inputValue(), "150");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow at ${width}`);
    await page.screenshot({ path: fileURLToPath(new URL(`lakatan-${width}.png`, output)) });
    checks.push({ width, bananaChoices: 3, keyboardSelection: "Lakatan", grams: 150, overflow: false });
  }
  await page.evaluate(() => window.catalogReview.controller.analyze("100g pork siopao"));
  await page.waitForFunction(() => document.getElementById("app").dataset.appState === "SUCCESS");
  assert.match(await page.locator("#state-success").innerText(), /not available|unavailable/i);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.evaluate(() => window.catalogReview.controller.analyze("100g fried banana"));
  await page.waitForFunction(() => document.getElementById("app").dataset.appState === "NOT_FOUND");
  assert.deepEqual(blocked, []);
  assert.deepEqual(errors, []);
  const report = { browser: browser.version(), scope: "Local presentation/controller only; authenticated/backend integration deferred to F5", checks,
    partialNutrientDisplay: "PASS", unsupportedFriedBanana: "PASS", externalRequests: blocked.length, pageErrors: errors };
  await writeFile(new URL("report.json", output), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser?.close();
  await server.close();
}
