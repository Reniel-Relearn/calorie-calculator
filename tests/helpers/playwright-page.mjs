import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium, firefox, webkit } from "playwright";
import AxeBuilder from "@axe-core/playwright";

// Adapter for the existing local-only journey; no production tokens or real users.
export async function createPlaywrightPage({ browserName, appUrl, onCapture }) {
  assert.ok(["localhost", "127.0.0.1"].includes(new URL(appUrl).hostname));
  const engines = { chrome: chromium, edge: chromium, firefox, webkit };
  assert.ok(Object.hasOwn(engines, browserName), "Unknown test browser");
  const channel = { chrome: "chrome", edge: "msedge" }[browserName];
  const browser = await engines[browserName].launch({ headless: true, ...(channel ? { channel } : {}) });
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "en-US" });
  const native = await context.newPage();
  const directory = `${process.env.P11_REPORT_ROOT ?? ".vercel/p11-review"}/${browserName}`;
  const checks = [];
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/browser.json`, JSON.stringify({ browserName, version: browser.version() }));

  const evaluate = (expression) => native.evaluate(expression);
  const callFunction = (fn, args = []) => {
    assert.equal(typeof fn, "function", "Pass a function, not generated code");
    assert.ok(args.length <= 1, "Journey functions accept a single data argument");
    return native.evaluate(fn, args[0]);
  };
  async function waitFor(predicate, message, timeout = 10_000) {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      if (await predicate()) return;
      await new Promise((done) => setTimeout(done, 100));
    }
    throw new Error(message);
  }
  const adapter = {
    evaluate, callFunction,
    navigate: (url) => native.goto(url, { waitUntil: "load" }),
    waitFor: (expression, message, timeout) => waitFor(() => evaluate(expression), message, timeout),
    waitForFunction: (fn, args, message, timeout) => waitFor(() => callFunction(fn, args), message, timeout),
    activate: () => native.bringToFront(),
    async pressKey(key, shift = false) {
      await native.keyboard.press(`${shift ? "Shift+" : ""}${key}`);
      await native.evaluate(async () => { await new Promise(requestAnimationFrame); await new Promise(requestAnimationFrame); });
    },
    pressEnter: () => native.keyboard.press("Enter"),
    async setViewport(width, height) {
      await native.setViewportSize({ width, height });
      await native.evaluate(async () => {
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
      });
    },
    setReducedMotion: (reduce) => native.emulateMedia({ reducedMotion: reduce ? "reduce" : "no-preference" }),
    async capture(name) {
      await onCapture(adapter, name);
      await native.evaluate(async () => {
        await Promise.all(document.getAnimations()
          .filter(animation => animation.effect?.getTiming().iterations !== Infinity)
          .map(animation => animation.finished.catch(() => {})));
      });
      if (!name.endsWith("failure")) {
        const result = await new AxeBuilder({ page: native })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
        const violations = result.violations.map(({ id, impact, nodes }) => ({
          id, impact, targets: nodes.map((node) => node.target),
        }));
        checks.push({ name, passedRules: result.passes.length, violations,
          incomplete: result.incomplete.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) })) });
        await writeFile(`${directory}/axe.json`, JSON.stringify(checks, null, 2));
        assert.deepEqual(violations, [], `${browserName}/${name}: axe violations`);
      }
      if (name.endsWith("failure")) {
        const layout = await native.evaluate(() => ({ width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
          offenders: [...document.querySelectorAll("body *")].filter(el => el.getClientRects().length && el.getBoundingClientRect().right > innerWidth + 1)
            .map(el => ({ id: el.id || el.tagName, right: Math.round(el.getBoundingClientRect().right) })),
        }));
        await writeFile(`${directory}/failure-layout.json`, JSON.stringify(layout, null, 2));
      }
      await writeFile(`${directory}/${name}.aria.yml`, await native.locator("body").ariaSnapshot());
      await native.screenshot({ path: `${directory}/${name}.png` });
    },
    close: () => browser.close(),
  };
  return adapter;
}
