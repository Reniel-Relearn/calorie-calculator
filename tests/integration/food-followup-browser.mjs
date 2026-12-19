import assert from "node:assert/strict";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

// Scope: the real calculator UI/controller with synthetic visibility, no Auth/backend.
const server = await createServer({ server: { host: "127.0.0.1", port: 5198, strictPort: true }, logLevel: "error" });
let browser;
try {
  await server.listen();
  const origin = "http://127.0.0.1:5198";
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
  const output = new URL("../../.vercel/food-followup/browser/", import.meta.url);
  await mkdir(output, { recursive: true });
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await query("150g mungo", "AMBIGUOUS");
    assert.equal(await page.locator("#match-list button").count(), 2);
    await page.locator('[data-food-id="boiled-green-mung-beans"]').focus();
    await page.keyboard.press("Enter");
    await waitState("SUCCESS");
    assert.match(await page.locator("#result-food-name").innerText(), /Boiled Green Mung Beans/);
    assert.equal(await page.locator("#serving-adjustment").inputValue(), "150");
    await query("100g ginisang monggo", "AMBIGUOUS");
    assert.equal(await page.locator("#match-list button").count(), 1);
    assert.match(await page.locator("#state-ambiguous").innerText(), /Shrimp/);
    await page.locator('[data-food-id="mung-bean-soup-with-shrimp"]').click();
    await waitState("SUCCESS");
    await query("100g ginisang mungo with shrimp", "AMBIGUOUS");
    assert.match(await page.locator("#state-ambiguous").innerText(), /sautéing, kalabasa and okra not verified/);
    await page.locator('[data-food-id="mung-bean-soup-with-shrimp"]').click();
    await waitState("SUCCESS");
    await query("100g boiled okra", "SUCCESS");
    assert.match(await page.locator("#result-food-name").innerText(), /Boiled Okra/);
    await query("100g shrimp", "AMBIGUOUS");
    assert.equal(await page.locator("#match-list button").count(), 1);
    await page.locator('[data-food-id="boiled-suwahe-shrimp"]').click();
    await waitState("SUCCESS");
    assert.equal(await page.locator("#result-fiber").innerText(), "0 g");
    assert.equal(await page.locator("#result-sugar").innerText(), "0 g");
    assert.equal(await page.locator("#result-sodium").innerText(), "94 mg");
    await query("100g pumpkin", "AMBIGUOUS");
    assert.equal(await page.locator("#match-list button").count(), 2);
    assert.match(await page.locator("#state-ambiguous").innerText(), /Preparation Unspecified/);
    await page.locator('[data-food-id="kalabasa-squash-unspecified"]').click();
    await waitState("SUCCESS");
    assert.match(await page.locator("#result-food-name").innerText(), /Preparation Unspecified/);
    await page.locator("#state-success details").evaluateAll(items => items.forEach(item => { item.open = true; }));
    const axe = await new AxeBuilder({ page }).include("#app").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    assert.deepEqual(axe.violations.map(({id,impact}) => ({id,impact})), []);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Page overflow");
    await page.screenshot({ path: fileURLToPath(new URL("kalabasa-"+width+".png", output)), fullPage: true });
    await query("100g boiled kalabasa", "AMBIGUOUS");
    assert.equal(await page.locator("#match-list button").count(), 1);
    assert.match(await page.locator("#state-ambiguous").innerText(), /Japan Reference/);
    await page.locator('[data-food-id="boiled-winter-squash-mext-06049"]').click();
    await waitState("SUCCESS");
    assert.match(await page.locator("#result-food-name").innerText(), /Japan Reference/);
    assert.match(await page.locator("#state-success").innerText(), /Sugar not available/);
    assert.match(await page.locator("#state-success").innerText(), /Missing values are not treated as zero/);
    assert.match(await page.locator("#result-source").innerText(), /MEXT/);
    const mextAxe = await new AxeBuilder({ page }).include("#app").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    assert.deepEqual(mextAxe.violations.map(({id,impact}) => ({id,impact})), []);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "MEXT page overflow");
    await page.screenshot({ path: fileURLToPath(new URL("mext-"+width+".png", output)), fullPage: true });
    await query("100g ginisang munggo with pumpkin shrimp okra", "NOT_FOUND");
    assert.equal(await page.locator("#request-food-open").isVisible(), true);
    await query("100g shanghai", "AMBIGUOUS");
    assert.equal(await page.locator("#match-list button").count(), 3);
    await query("1 cup boiled okra", "INVALID");
    assert.match(await page.locator("#invalid-message").innerText(), /grams/);
    checks.push({width, familyKeyboardSelection:true, quantityRetained:150, qualifiedSpelling:true, explicitRelatedSoupChoice:true, ingredientSpeciesChoice:true, g120ExplicitZeroAndSodium:true, mextSeparateReferenceChoice:true, mextSugarUnavailable:true, unspecifiedSquashNotCalledCooked:true, unsupportedRecipesRemainRequestable:true, noInventedCupConversion:true, overflow:false, axeViolations:0});
  }
  assert.deepEqual(errors, []); assert.deepEqual(blocked, []);
  const report={browser:browser.version(),scope:"Local real calculator/controller with synthetic visibility. No Auth, hosted write/email or physical-device coverage.",checks,externalRequests:0,pageErrors:errors};
  await writeFile(new URL("report.json",output),JSON.stringify(report,null,2));
  console.log(JSON.stringify(report));
} finally { await browser?.close(); await server.close(); }
