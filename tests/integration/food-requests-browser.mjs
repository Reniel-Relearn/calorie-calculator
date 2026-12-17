import assert from "node:assert/strict";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { chromium, firefox, webkit } from "playwright";
import AxeBuilder from "@axe-core/playwright";

// Real app/controller/view and local CSS; isolated DOM visibility, no Auth/backend.
// Draft navigation is intercepted: no real email or GitHub issue is submitted.
const productionForms = process.argv.includes("--production-forms");
if (productionForms) process.env.VITE_APP_ENV = "production";
const requested = process.argv.slice(2).filter(arg => arg !== "--production-forms");
const names = requested.length ? requested : ["chrome", "edge", "firefox", "webkit"];
for (const name of names) assert.ok(["chrome", "edge", "firefox", "webkit"].includes(name));
const output = new URL("../../.vercel/f7-review/", import.meta.url);
await mkdir(output, { recursive: true });
const server = await createServer({ server: { host: "127.0.0.1", port: 5195, strictPort: true }, logLevel: "error" });
const results = [];
let browser;
try {
  await server.listen();
  const origin = "http://127.0.0.1:5195";
  const html = (await readFile(new URL("../../index.html", import.meta.url), "utf8")).replace('<script type="module" src="./js/main.js"></script>', "");
  for (const name of names) {
    browser = await ({ chrome: chromium, edge: chromium, firefox, webkit })[name].launch({ ...(name === "chrome" ? { channel: "chrome" } : name === "edge" ? { channel: "msedge" } : {}), headless: true });
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage(), external = [], errors = [], checks = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route("**/*", async route => {
      const url = new URL(route.request().url());
      if (url.origin !== origin) { external.push(url.origin); await route.abort(); return; }
      if (url.pathname === "/") { await route.fulfill({ contentType: "text/html", body: html }); return; }
      await route.continue();
    });
    await page.goto(origin);
    await page.evaluate(async () => {
      const [{ createUI }, { createApplicationController }] = await Promise.all([import("/js/ui.js"), import("/js/app.js")]);
      document.getElementById("auth-main").hidden = true;
      document.getElementById("skip-auth").hidden = true;
      document.getElementById("skip-app").hidden = false;
      for (const id of ["profile-loading", "profile-onboarding", "profile-home"]) document.getElementById(id).hidden = true;
      for (let el = document.getElementById("app"); el; el = el.parentElement) el.hidden = false;
      document.getElementById("destination-title").textContent = "Analyze";
      let controller;
      const handlers = new Proxy({ onAnalyze: q => controller.analyze(q), onAdvancedAnalyze: v => controller.analyzeAdvanced(v), onEditSearch: () => controller.editSearch(), onAnalyzeAnother: () => controller.analyzeAnother(), onSelectFood: id => controller.selectFood(id), onProvideAmount: v => controller.provideAmount(v), onRecoverInvalid: v => controller.recoverInvalid(v) }, { get: (target, key) => target[key] ?? (() => {}) });
      const ui = createUI(handlers); controller = createApplicationController(ui); controller.initialize();
      window.f7Review = { controller, ui, copyMode: "success", copied: [], pendingCopy: null, announcements: [] };
      new MutationObserver(() => {
        const text = document.getElementById("food-request-status").textContent;
        if (text) window.f7Review.announcements.push(text);
      }).observe(document.getElementById("food-request-status"), { childList: true });
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async text => {
        window.f7Review.copied.push(text);
        if (window.f7Review.copyMode === "deny") throw new Error("Synthetic clipboard denial");
        if (window.f7Review.copyMode === "pending") await new Promise(resolve => { window.f7Review.pendingCopy = resolve; });
      } } });
      window.f7Review.clipboardStub = navigator.clipboard;
      for (const id of ["food-request-email", "food-request-github"]) document.getElementById(id).addEventListener("click", event => event.preventDefault());
    });
    async function state(expected) { await page.waitForFunction(s => document.getElementById("app").dataset.appState === s, expected); }
    async function search(q) {
      await page.evaluate(() => window.f7Review.controller.analyzeAnother({ focus: false }));
      await page.locator("#food-query").fill(q); await page.locator("#analyze-food-button").click();
    }
    async function prepare() { await page.locator("#request-privacyReviewed").check(); await page.locator("#food-request-form button[type=submit]").click(); await page.locator("#food-request-delivery").waitFor(); }
    async function copyState(id, expected, label) {
      await page.waitForFunction(({ id, expected }) => document.getElementById(id).dataset.copyState === expected, { id, expected });
      assert.equal(await page.locator(`#${id}`).innerText(), label);
      assert.equal(await page.locator(`#${id}`).getAttribute("aria-busy"), String(expected === "pending"));
      assert.equal(await page.locator(`#${id}`).getAttribute("aria-disabled"), String(expected === "pending"));
      const name = await page.locator(`#${id}`).getAttribute("aria-label");
      if (expected === "idle") assert.equal(name, null);
      else {
        assert.ok(name.startsWith(label));
        assert.ok(name.includes(id === "food-request-copy" ? "request details" : "email address"));
      }
    }
    for (const width of [320, 390, 768, 1280]) {
      await page.evaluate(() => { window.f7Review.copyMode = "success"; });
      await page.setViewportSize({ width, height: 844 });
      await search("100g boiled latundan"); await state("NOT_FOUND");
      assert.equal(await page.locator("#food-request-panel").isVisible(), false);
      assert.equal(await page.locator("#try-another-search").isVisible(), true);
      await page.locator("#request-food-open").focus(); await page.keyboard.press("Enter");
      assert.equal(await page.locator("#request-food").inputValue(), "latundan");
      assert.equal(await page.locator("#request-preparation").inputValue(), "boiled");
      assert.equal(await page.evaluate(() => document.activeElement.id), "food-request-heading");
      await page.locator("#food-request-form button[type=submit]").click();
      assert.equal(await page.locator("#request-privacyReviewed").getAttribute("aria-invalid"), "true");
      assert.equal(await page.locator("#food-request-delivery").isVisible(), false);
      await page.locator("#request-food").fill(""); await page.locator("#food-request-form button[type=submit]").click();
      assert.equal(await page.evaluate(() => document.activeElement.id), "request-food");
      await page.locator("#request-food").fill("Latundan & fruit? #1");
      await page.locator("#request-source").fill("https://example.test/food?a=1&b=2");
      await prepare();
      const mail = new URL(await page.locator("#food-request-email").getAttribute("href"));
      assert.equal(mail.pathname, "support.caloriecheck@gmail.com"); assert.ok(mail.searchParams.get("body").includes("Latundan & fruit? #1"));
      assert.ok(!mail.searchParams.get("body").includes("100g"));
      const github = new URL(await page.locator("#food-request-github").getAttribute("href"));
      assert.equal(github.origin, "https://github.com"); assert.equal(github.pathname, "/Reniel-Relearn/calorie-calculator/issues/new");
      assert.equal(github.searchParams.get("template"), productionForms ? "food_request.yml" : null);
      await page.locator("#request-food-open").click(); // Must not overwrite an edited/prepared request.
      assert.equal(await page.locator("#request-food").inputValue(), "Latundan & fruit? #1");
      await page.locator("#food-request-email").click(); assert.match(await page.locator("#food-request-status").innerText(), /Nothing has been sent/);
      await page.locator("#food-request-github").click(); assert.match(await page.locator("#food-request-status").innerText(), /cannot confirm submission/);
      const copyStyle = id => page.locator(`#${id}`).evaluate(el => {
        const s = getComputedStyle(el), box = el.getBoundingClientRect();
        // Different positions can quantize the same CSS size by ~0.00002px.
        const cssPixels = value => Math.round(value * 100) / 100;
        return { width: cssPixels(box.width), height: cssPixels(box.height), border: s.border, radius: s.borderRadius, padding: s.padding, background: s.backgroundColor, color: s.color, weight: s.fontWeight };
      });
      const idleStyle = await copyStyle("food-request-copy");
      assert.deepEqual(await copyStyle("food-request-copy-address"), idleStyle);
      await page.locator("#food-request-copy").focus(); await page.keyboard.press("Enter");
      await copyState("food-request-copy", "success", "Copied");
      await page.waitForFunction(() => document.getElementById("food-request-status").textContent.startsWith("Request details copied"));
      assert.equal(await page.evaluate(() => window.f7Review.copied.at(-1)), await page.locator("#food-request-preview").inputValue());
      assert.equal(await page.locator("#food-request-copy-address").innerText(), "Copy email address");
      if (width === 320) {
        await page.waitForTimeout(1100);
        await page.locator("#food-request-copy").click();
        await copyState("food-request-copy", "success", "Copied");
        await page.waitForFunction(() => document.getElementById("food-request-status").textContent.startsWith("Request details copied"));
        await page.waitForTimeout(1100); // Original deadline has passed; repeat must renew it.
        await copyState("food-request-copy", "success", "Copied");
        await copyState("food-request-copy", "idle", "Copy request details");
      }
      await page.locator("#food-request-copy-address").click(); assert.equal(await page.evaluate(() => window.f7Review.copied.at(-1)), "support.caloriecheck@gmail.com");
      await copyState("food-request-copy-address", "success", "Copied");
      await page.waitForFunction(() => document.getElementById("food-request-status").textContent.startsWith("Email address copied"));
      const announcementsBefore = await page.evaluate(() => window.f7Review.announcements.filter(text => text.startsWith("Email address copied")).length);
      await page.locator("#food-request-copy-address").click();
      await page.waitForFunction(() => document.getElementById("food-request-status").textContent.startsWith("Email address copied"));
      await page.waitForFunction(previous => window.f7Review.announcements.filter(text => text.startsWith("Email address copied")).length > previous, announcementsBefore);
      await page.locator("#food-request-copy").click(); await copyState("food-request-copy", "success", "Copied");
      assert.deepEqual(await copyStyle("food-request-copy-address"), await copyStyle("food-request-copy"));
      assert.equal((await copyStyle("food-request-copy")).height, idleStyle.height);
      if (width === 320) {
        const successAxe = await new AxeBuilder({ page }).include("#app").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
        assert.deepEqual(successAxe.violations.map(({ id, impact }) => ({ id, impact })), []);
      }
      if (name === "chrome") {
        await page.locator("#food-request-copy").click(); await page.locator("#food-request-copy-address").click();
        await page.locator("#food-request-delivery").screenshot({ path: fileURLToPath(new URL(`copy-success-${width}.png`, output)) });
      }
      await page.evaluate(() => { window.f7Review.copyMode = "deny"; });
      await page.locator("#food-request-copy").click(); await page.waitForFunction(() => document.getElementById("food-request-status").textContent.includes("Automatic copying is unavailable"));
      await copyState("food-request-copy", "idle", "Copy request details");
      assert.equal(await page.evaluate(() => document.activeElement.id), "food-request-preview");
      assert.ok(await page.locator("#food-request-preview").evaluate(el => el.selectionEnd > el.selectionStart));
      await page.evaluate(() => { Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined }); });
      await page.locator("#food-request-copy-address").click();
      await page.waitForFunction(() => document.getElementById("food-request-status").textContent.includes("Email address selected"));
      await copyState("food-request-copy-address", "idle", "Copy email address");
      assert.equal(await page.evaluate(() => document.activeElement.id), "food-request-address");
      await page.evaluate(() => { Object.defineProperty(navigator, "clipboard", { configurable: true, value: window.f7Review.clipboardStub }); });
      const axe = await new AxeBuilder({ page }).include("#app").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      assert.deepEqual(axe.violations.map(({ id, impact }) => ({ id, impact })), []);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow: ${name}/${width}`);
      if (name === "chrome") await page.screenshot({ path: fileURLToPath(new URL(`request-${width}.png`, output)), fullPage: true });
      await page.evaluate(() => { window.f7Review.copyMode = "success"; });
      await page.locator("#food-request-copy").click(); await copyState("food-request-copy", "success", "Copied");
      await page.locator("#request-brand").fill("Edited product");
      await copyState("food-request-copy", "idle", "Copy request details");
      await copyState("food-request-copy-address", "idle", "Copy email address");
      assert.equal(await page.locator("#food-request-delivery").isVisible(), false); assert.equal(await page.locator("#food-request-email").getAttribute("href"), null);
      await prepare();
      await page.evaluate(() => { window.f7Review.copyMode = "pending"; });
      const writesBefore = await page.evaluate(() => window.f7Review.copied.length);
      // Establish keyboard focus explicitly; mouse-focus behavior varies by engine.
      await page.locator("#food-request-copy").focus(); await page.keyboard.press("Enter");
      await copyState("food-request-copy", "pending", "Copying…");
      assert.equal(await page.evaluate(() => document.activeElement.id), "food-request-copy");
      await page.locator("#food-request-copy").dispatchEvent("click");
      await page.locator("#food-request-copy").press("Enter");
      assert.equal(await page.evaluate(() => window.f7Review.copied.length), writesBefore + 1);
      await page.evaluate(() => { window.f7Review.controller.initialize(); window.f7Review.pendingCopy(); });
      await copyState("food-request-copy", "idle", "Copy request details");
      await copyState("food-request-copy-address", "idle", "Copy email address");
      assert.equal(await page.locator("#food-request-status").textContent(), ""); assert.equal(await page.locator("#request-brand").inputValue(), "");
      await search('100g <img src=x onerror="alert(1)">'); await state("NOT_FOUND");
      await page.locator("#request-food-open").click();
      await page.locator("#request-food").fill('<img src=x onerror="alert(1)"> @user'); await prepare();
      assert.equal(await page.locator("#food-request-panel img").count(), 0);
      assert.ok((await page.locator("#food-request-preview").inputValue()).includes("<img"));
      await page.evaluate(() => { window.f7Review.copyMode = "success"; });
      await page.locator("#food-request-copy-address").click(); await copyState("food-request-copy-address", "success", "Copied");
      await page.locator("#food-request-cancel").click(); assert.equal(await page.evaluate(() => document.activeElement.id), "request-food-open");
      await copyState("food-request-copy-address", "idle", "Copy email address");
      await page.locator("#try-another-search").click(); await state("IDLE"); assert.equal(await page.locator("#food-request-panel").isVisible(), false);
      await search("100g boiled egg"); await state("SUCCESS"); assert.match(await page.locator("#result-food-name").innerText(), /Boiled Egg/);
      await search("banana"); await state("AMBIGUOUS"); assert.equal(await page.locator("#match-list button").count(), 3);
      checks.push({ width, states: "unmatched/editing/invalid/ready/draft-requested/copied/manual-copy/reset passed", copyDesignConsistent: true, copyPendingAndSuccessStates: "passed", repeatFeedback: "passed", twoSecondTimerRenewal: width === 320 ? "passed" : "covered at 320", duplicatePendingGuard: "passed", clipboardDenialAndMissingApi: "passed", copyResetOnEditCancelAndInitialize: "passed", keyboardFocus: "passed", encodedDestinations: "passed", staleDraftInvalidation: "passed", delayedClipboardReset: "passed", maliciousText: "passed", originalSearchRegression: "passed", axeViolations: 0, axeIncomplete: axe.incomplete.map(x => x.id), overflow: false });
    }
    assert.deepEqual(external, []); assert.deepEqual(errors, []);
    results.push({ browser: name, version: browser.version(), checks, externalRequests: external.length, pageErrors: errors });
    await writeFile(new URL(productionForms ? "browser-report-production-forms.json" : "browser-report.json", output), JSON.stringify({ productionForms, scope: "Local real calculator/controller/request UI; synthetic visibility and clipboard. Draft navigation intercepted. No real Auth/backend/email/issue submission, native app handoff or physical-device verification.", results }, null, 2));
    console.log(JSON.stringify({ browser: name, passedWidths: checks.map(x => x.width), externalRequests: 0, pageErrors: 0 }));
    await context.close(); await browser.close(); browser = null;
  }
} finally { await browser?.close(); await server.close(); }
