import assert from "node:assert/strict";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

// Scope: the real calculator UI/controller with synthetic visibility, no Auth/backend.
const server = await createServer({ server: { host: "127.0.0.1", port: 5194, strictPort: true }, logLevel: "error" });
let browser;
try {
  await server.listen();
  const origin = "http://127.0.0.1:5194";
  const html = (await readFile(new URL("../../index.html", import.meta.url), "utf8"))
    .replace('<script type="module" src="./js/main.js"></script>', "");
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  const blocked = [], errors = [], checks = [];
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
    for (const id of ["profile-loading", "profile-onboarding", "profile-home"]) document.getElementById(id).hidden = true;
    for (let parent = document.getElementById("app"); parent; parent = parent.parentElement) parent.hidden = false;
    document.getElementById("destination-title").textContent = "Analyze";
    let controller;
    const handlers = new Proxy({
      onAnalyze: (query) => controller.analyze(query),
      onSelectFood: (id) => controller.selectFood(id),
      onAdvancedAnalyze: (values) => controller.analyzeAdvanced(values),
      onProvideAmount: (values) => controller.provideAmount(values),
      onEditSearch: () => controller.editSearch(),
      onAnalyzeAnother: () => controller.analyzeAnother(),
      onRecoverInvalid: (recovery) => controller.recoverInvalid(recovery),
      onAdjustServing: (direction) => controller.adjustServing(direction),
      onSetServingAmount: (amount) => controller.setServingAmount(amount),
    }, { get: (target, key) => target[key] ?? (() => {}) });
    const ui = createUI(handlers);
    controller = createApplicationController(ui);
    controller.initialize();
    window.catalogReview = { controller, ui };
  });
  async function waitState(state) {
    await page.waitForFunction((expected) => document.getElementById("app").dataset.appState === expected, state);
  }
  async function query(input, state) {
    if (!await page.locator("#food-query").isVisible()) {
      const current = await page.locator("#app").getAttribute("data-app-state");
      if (current === "SUCCESS") await page.locator("#analyze-another").click();
      else if (current === "NOT_FOUND") await page.locator("#try-another-search").click();
      else if (current === "INVALID") {
        const recovery = await page.locator("#edit-invalid-search").getAttribute("data-recovery");
        await page.locator("#edit-invalid-search").click();
        if (recovery === "amount") {
          await waitState("NEEDS_AMOUNT");
          await page.locator("#needs-amount-value").fill("100");
          await page.locator("#needs-amount-unit").selectOption("unit:grams");
          await page.locator("#needs-amount-form button[type=submit]").click();
          await waitState("SUCCESS");
          await page.locator("#analyze-another").click();
        }
      }
      else if (current === "AMBIGUOUS") await page.locator("#edit-ambiguous-search").click();
    }
    await page.locator("#food-query").fill(input);
    await page.locator("#analyze-food-button").click();
    await waitState(state);
  }
  const output = new URL("../../.vercel/catalog-f4-review/", import.meta.url);
  await mkdir(output, { recursive: true });
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await query("125g noodles", "AMBIGUOUS");
    assert.equal(await page.locator("#match-list button").count(), 6);
    assert.equal(await page.evaluate(() => document.activeElement.dataset.foodId), "cooked-sotanghon-noodles");
    const axe = await new AxeBuilder({ page }).include("#app").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    assert.deepEqual(axe.violations.map(({ id, impact }) => ({ id, impact })), []);
    await page.locator('[data-food-id="cooked-miki-noodles"]').focus();
    await page.keyboard.press("Enter");
    await waitState("SUCCESS");
    assert.equal(await page.locator("#serving-adjustment").inputValue(), "125");
    assert.match(await page.locator("#result-food-name").innerText(), /Miki/);
    await page.locator("#increase-serving").click();
    assert.equal(await page.locator("#serving-adjustment").inputValue(), "135");
    await query("1 cup fried rice", "INVALID");
    assert.match(await page.locator("#invalid-message").innerText(), /grams/);
    await query("0.5 cup boiled white rice", "SUCCESS");
    await query("100g mung bean soup", "NOT_FOUND");
    await query("100g munggo with shrimp", "SUCCESS");
    await query("100g smoked grilled bangus", "INVALID");
    await query("pandesal", "NEEDS_AMOUNT");
    assert.equal(await page.locator("#needs-amount-value").inputValue(), "");
    await page.locator("#needs-amount-value").fill("25");
    await page.locator("#needs-amount-form button[type=submit]").click();
    await waitState("SUCCESS");
    await page.locator("#decrease-serving").click();
    await page.locator("#decrease-serving").click();
    assert.equal(await page.locator("#serving-adjustment").inputValue(), "5");
    assert.equal(await page.locator("#decrease-serving").isDisabled(), true);
    await page.locator("#analyze-another").click();
    await page.evaluate(() => { document.querySelector(".advanced-input").open = true; });
    await page.locator("#advanced-food").fill("pork siopao");
    await page.locator("#advanced-amount").fill("100");
    await page.locator("#advanced-unit").selectOption("grams");
    await page.locator("#advanced-preparation").selectOption("steamed");
    await page.locator("#advanced-analyze-button").click();
    await waitState("SUCCESS");
    assert.match(await page.locator("#result-food-name").innerText(), /Pork Siopao/);
    assert.match(await page.locator("#state-success").innerText(), /Fiber, Sugar, Sodium not available/);
    await page.locator("#serving-adjustment").fill("150");
    await page.locator("#serving-adjustment").press("Enter");
    assert.equal(await page.locator("#serving-adjustment").inputValue(), "150");
    assert.match(await page.locator("#state-success").innerText(), /Missing values are not treated as zero/);
    await page.locator("#state-success details").evaluateAll((items) => items.forEach((item) => { item.open = true; }));
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow at ${width}`);
    await page.screenshot({ path: fileURLToPath(new URL(`siopao-${width}.png`, output)), fullPage: true });
    checks.push({ width, naturalForm: "PASS", choiceCount: 6, keyboardAmountRetained: 125, adjustment: "PASS",
      unsupportedCup: "PASS", sourcedCup: "PASS", sourceContext: "PASS", conflictingPreparations: "PASS",
      noDefaultAmount: "PASS", decrementGuard: "PASS", advancedSteamed: "PASS", unavailableNutrients: "PASS",
      overflow: false, axeViolations: 0, axeIncomplete: axe.incomplete.map(({ id }) => id) });
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(blocked, []);
  const report = { browser: browser.version(), scope: "F4 local calculator only; not F5/Auth/database/physical-device acceptance", checks, externalRequests: 0, pageErrors: errors };
  await writeFile(new URL("report.json", output), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser?.close();
  await server.close();
}
