// Browser protocol evidence only: actual loopback HTTP 307 responses and the
// unchanged callback parser. This does not emulate/verify Vercel has/missing.
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const authModule = await readFile(new URL("../../js/auth/auth-routes.js", import.meta.url), "utf8");
const requests = [];
const serve = handler => new Promise(resolve => {
  const server = createServer(handler);
  server.listen(0, "127.0.0.1", () => resolve(server));
});
const pageHtml = `<!doctype html><html lang="en"><meta charset="utf-8"><title>Local redirect check</title><body><script type="module">
import { readAuthCallback, clearAuthCallbackUrl } from '/auth-routes.js';
window.beforeCleanup = { origin: location.origin, search: location.search, hash: location.hash, callback: readAuthCallback(location), priorOriginStorage: localStorage.getItem('domain-test-session') };
clearAuthCallbackUrl(location, history);
window.afterCleanup = { origin: location.origin, search: location.search, hash: location.hash };
window.ready = true;
</script></body></html>`;
let destination, old, browser;
try {
  destination = await serve((req, res) => {
    requests.push({ origin: "destination", url: req.url });
    res.setHeader("Content-Type", req.url === "/auth-routes.js" ? "text/javascript" : "text/html");
    res.end(req.url === "/auth-routes.js" ? authModule : pageHtml);
  });
  const canonical = `http://127.0.0.1:${destination.address().port}`;
  old = await serve((req, res) => {
    requests.push({ origin: "old", url: req.url });
    if (req.url === "/seed") {
      res.setHeader("Content-Type", "text/html");
      res.end("<!doctype html><title>Local origin seed</title><script>localStorage.setItem('domain-test-session','synthetic-local-fixture')</script>");
      return;
    }
    const incoming = new URL(req.url, "http://127.0.0.1");
    res.writeHead(307, { Location: canonical + incoming.pathname + incoming.search });
    res.end();
  });
  const legacy = `http://127.0.0.1:${old.address().port}`;
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const context = await browser.newContext();
  await context.route("**/*", route => {
    const url = new URL(route.request().url());
    return url.hostname === "127.0.0.1" ? route.continue() : route.abort();
  });
  const page = await context.newPage();
  const statuses = [];
  page.on("response", response => { if (response.request().isNavigationRequest()) statuses.push(response.status()); });
  await page.goto(legacy + "/seed");
  const cases = [
    { suffix: "/", flow: null },
    { suffix: "/?view=week&note=rice%20%26%20egg", flow: null },
    { suffix: "/#access_token=synthetic-access&refresh_token=synthetic-refresh&type=recovery", flow: "recovery" },
    { suffix: "/#access_token=synthetic-access&refresh_token=synthetic-refresh&type=signup", flow: "confirm" },
    { suffix: "/#type=recovery&error=access_denied&error_description=synthetic-error", flow: "recovery", error: true },
    { suffix: "/#calculator", flow: null },
    { suffix: "/?next=https%3A%2F%2Fexample.invalid%2F", flow: null },
  ];
  for (const scenario of cases) {
    await page.goto(legacy + scenario.suffix);
    await page.waitForFunction(() => window.ready === true);
    const result = await page.evaluate(() => ({ before: window.beforeCleanup, after: window.afterCleanup }));
    const input = new URL(legacy + scenario.suffix);
    assert.equal(result.before.origin, canonical);
    assert.equal(result.before.search, input.search);
    assert.equal(result.before.hash, input.hash);
    assert.deepEqual(result.before.callback, { flow: scenario.flow, hasProviderError: Boolean(scenario.error) });
    assert.equal(result.before.priorOriginStorage, null, "Cross-origin storage must not migrate");
    assert.equal(result.after.origin, canonical);
    assert.equal(result.after.hash, scenario.flow ? "" : input.hash);
  }
  assert.equal(statuses.filter(s => s === 307).length, cases.length);
  assert.ok(requests.every(r => !r.url.includes("#") && !r.url.includes("synthetic-access") && !r.url.includes("synthetic-refresh")));
  const report = { passed: true, browser: browser.version(), redirectCases: cases.length, real307Responses: cases.length, queryAndFragmentRetention: true, callbackIntentAndCleanup: true, originStorageIsolation: true, fragmentCredentialsAbsentFromHttpRequests: true, scope: "Loopback synthetic HTTP/browser protocol check. Not Vercel routing evaluation, live email/token exchange, signed-in session migration or physical-device testing." };
  await mkdir(".vercel/f6-review", { recursive: true });
  await writeFile(".vercel/f6-review/browser-protocol.json", JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser?.close();
  await Promise.all([old, destination].filter(Boolean).map(server => new Promise(resolve => server.close(resolve))));
}
