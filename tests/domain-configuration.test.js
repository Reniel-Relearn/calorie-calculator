import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { clearAuthCallbackUrl, readAuthCallback } from "../js/auth/auth-routes.js";

const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

test("domain transition is temporary, fixed-destination and scoped to the old document root", () => {
  assert.equal(config.redirects.length, 1);
  const rule = config.redirects[0];
  assert.equal(rule.source, "/");
  assert.equal(rule.destination, "https://caloriecheck.vercel.app/");
  assert.equal(rule.permanent, false);
  assert.deepEqual(rule.has, [{ type: "host", value: "calorie-calculator-gamma-ten.vercel.app" }]);
  // A document-only rule keeps old callback pages' module/CSS/image requests on
  // that origin; cross-origin module redirects would require different CORS.
  assert.ok(!rule.source.includes(":path"));
  assert.ok(!rule.destination.includes(":" + "path"));
  const exceptions = new Set(rule.missing.filter(x => x.type === "query").map(x => x.key));
  for (const key of ["auth", "code", "sb_flow_id", "access_token", "refresh_token", "provider_token", "provider_refresh_token", "token", "token_hash", "type", "expires_at", "expires_in", "error", "error_code", "error_description"]) {
    assert.ok(exceptions.has(key), `${key} callback stays on its original origin`);
  }
});

test("canonical metadata is one absolute public root without private destination state", () => {
  const links = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"[^>]*>/g)];
  assert.equal(links.length, 1);
  const canonical = new URL(links[0][1]);
  assert.equal(canonical.href, "https://caloriecheck.vercel.app/");
  assert.equal(canonical.search, "");
  assert.equal(canonical.hash, "");
});

test("existing callback intent and cleanup work on both public origins and protected Preview", () => {
  for (const origin of ["https://caloriecheck.vercel.app", "https://calorie-calculator-gamma-ten.vercel.app", "https://calorie-calculator-git-feature-0dd8a4-reniel-relearn-qg-x-plai.vercel.app"]) {
    for (const [suffix, flow, hasProviderError] of [
      ["/?auth=confirm&view=today#access_token=synthetic&refresh_token=synthetic&type=signup", "confirm", false],
      ["/?auth=recovery&view=settings#access_token=synthetic&refresh_token=synthetic&type=recovery", "recovery", false],
      ["/#access_token=synthetic&refresh_token=synthetic&type=recovery", "recovery", false],
      ["/?auth=confirm#error=access_denied&error_description=synthetic", "confirm", true],
    ]) {
      const location = { href: origin + suffix };
      assert.deepEqual(readAuthCallback(location), { flow, hasProviderError });
      let replaced;
      assert.equal(clearAuthCallbackUrl(location, { replaceState: (_state, _title, url) => { replaced = url; } }), true);
      assert.equal(replaced, suffix.includes("view=today") ? "/?view=today" : suffix.includes("view=settings") ? "/?view=settings" : "/");
    }
  }
});
