import assert from "node:assert/strict";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

// Scope: the real calculator UI/controller with synthetic visibility, no Auth/backend.
const server = await createServer({ server: { host: "127.0.0.1", port: 5199, strictPort: true }, logLevel: "error" });
let browser;
try {
  await server.listen();
  const origin = "http://127.0.0.1:5199";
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
    await page.evaluate(() => window.catalogReview.controller.analyzeAnother({ focus: false }));
    await page.locator("#food-query").fill(input);
    await page.locator("#analyze-food-button").click();
    await waitState(state);
  }
  const output = new URL("../../.vercel/shanghai/browser/", import.meta.url);
  await mkdir(output, { recursive: true });
  const pork = "fried-pork-shanghai-ajinomoto-estimate";
  const chicken = "fried-chicken-shanghai-panlasang-estimate";
  const related = "pork-vegetable-spring-roll-recipetin-estimate";
  async function accessibility() {
    const axe = await new AxeBuilder({ page }).include("#app").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    assert.deepEqual(axe.violations.map(({ id, impact }) => ({ id, impact })), []);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "No page overflow");
  }
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await query("shanghai", "AMBIGUOUS");
    assert.equal(await page.locator(".match-group h3").count(), 2);
    assert.equal(await page.locator("#match-list button").count(), 3);
    assert.match(await page.locator(".match-group").nth(1).innerText(), /different recipe and piece size/);
    await accessibility();
    await page.screenshot({ path: fileURLToPath(new URL(`choices-${width}.png`, output)), fullPage: true });
    await page.locator(`[data-food-id="${pork}"]`).focus();
    await page.keyboard.press("Enter");
    await waitState("NEEDS_AMOUNT");
    assert.match(await page.locator("#needs-amount-food").innerText(), /2 source-specific pieces/);
    assert.deepEqual(await page.locator("#needs-amount-unit option").evaluateAll(options => options.map(option => option.value)), ["unit:pieces", "unit:servings"]);
    await accessibility();
    await page.locator("#needs-amount-value").fill("0.5");
    await page.locator("#needs-amount-form button[type=submit]").click();
    await waitState("SUCCESS");
    assert.equal(await page.locator("#result-calories").innerText(), "65");
    assert.match(await page.locator("#state-success").innerText(), /published recipe estimate/);
    assert.match(await page.locator("#state-success").innerText(), /Sugar not available/);
    assert.doesNotMatch(await page.locator("#result-serving").innerText(), / g/);
    await accessibility();
    await page.screenshot({ path: fileURLToPath(new URL(`pork-${width}.png`, output)), fullPage: true });
    await query("1 serving chicken shanghai", "AMBIGUOUS");
    assert.equal(await page.locator("#match-list button").count(), 1);
    await page.locator(`[data-food-id="${chicken}"]`).click();
    await waitState("SUCCESS");
    assert.equal(await page.locator("#result-calories").innerText(), "241");
    await page.locator("#increase-serving").click();
    assert.equal(await page.locator("#serving-adjustment").inputValue(), "1.25");
    await query("1 piece chicken shanghai", "AMBIGUOUS");
    await page.locator(`[data-food-id="${chicken}"]`).click();
    await waitState("SUCCESS");
    assert.match(await page.locator("#state-success").innerText(), /approximately 5 rolls/);
    assert.match(await page.locator("#result-normalized-serving").innerText(), /0.2 recipe servings/);
    await query("2 pieces spring roll", "AMBIGUOUS");
    await page.locator(`[data-food-id="${related}"]`).click();
    await waitState("SUCCESS");
    assert.equal(await page.locator("#result-calories").innerText(), "352");
    assert.match(await page.locator("#state-success").innerText(), /Missing values are not treated as zero/);
    await page.locator("#state-success details").evaluateAll(items => items.forEach(item => { item.open = true; }));
    assert.match(await page.locator("#state-success").innerText(), /1 teaspoon/);
    for (const id of ["protein", "carbs", "fat", "fiber", "sugar", "sodium"]) {
      assert.doesNotMatch(await page.locator(`#result-${id}`).innerText(), /0 [gm]/);
    }
    await accessibility();
    await page.screenshot({ path: fileURLToPath(new URL(`related-${width}.png`, output)), fullPage: true });
    await query("100g shanghai", "AMBIGUOUS");
    await page.locator(`[data-food-id="${pork}"]`).click();
    await waitState("INVALID");
    assert.match(await page.locator("#invalid-message").innerText(), /pieces.*servings/);
    await page.locator("#edit-invalid-search").click();
    await waitState("NEEDS_AMOUNT");
    assert.deepEqual(await page.locator("#needs-amount-unit option").evaluateAll(options => options.map(option => option.value)), ["unit:pieces", "unit:servings"]);
    await query("shanghai without pork", "NOT_FOUND");
    await query("shanghai", "AMBIGUOUS");
    await page.locator("#edit-ambiguous-search").click();
    await waitState("IDLE");
    assert.equal(await page.locator("#food-query").inputValue(), "shanghai");
    checks.push({ width, groupedChoices: true, keyboardSelection: true, fractionalPiece: true, quarterServingStep: true,
      approximateChickenContext: true, calorieOnlyNulls: true, noGramConversion: true, retainedEditSearch: true, overflow: false, axeViolations: 0 });
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(blocked, []);
  const report = { browser: browser.version(), scope: "Local real calculator/controller with synthetic visibility; no Auth, backend, hosted email or physical-device testing.", checks, externalRequests: 0, pageErrors: errors };
  await writeFile(new URL("report.json", output), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report));
} finally { await browser?.close(); await server.close(); }
