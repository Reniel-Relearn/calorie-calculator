import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { BUG_REPORT_URL, ISSUE_ROOT, REQUEST_LIMITS, SECURITY_REPORT_URL, SUPPORT_EMAIL, bugReportUrl, prepareFoodRequest, seedFoodRequest } from "../js/food-requests/request-links.js";
const valid = { food: "Sinigang na baboy", preparation: "Boiled", brand: "", source: "https://example.test/food?a=1&b=2", context: "Recipe with tamarind", privacyReviewed: true };

test("request seed contains only editable food/preparation, excluding the raw query and private fields", () => {
  assert.deepEqual(seedFoodRequest({ foodText: "missing food", preparation: "boiled", rawInput: "100g missing food", email: "private@example.test", quantity: 100 }), { food: "missing food", preparation: "boiled", shortened: false });
  assert.equal(seedFoodRequest({ foodText: "a".repeat(121) }).shortened, true);
  assert.equal(seedFoodRequest(null).food, "");
});
test("food requests require a name and explicit privacy review", () => {
  assert.equal(prepareFoodRequest().ok, false);
  assert.equal(prepareFoodRequest({ ...valid, food: "  " }).errors.food, "Enter the food name you want to request.");
  for (const privacyReviewed of [false, "true", 1, undefined]) assert.ok(prepareFoodRequest({ ...valid, privacyReviewed }).errors.privacyReviewed);
});
for (const [key, limit] of Object.entries(REQUEST_LIMITS)) test(`requests enforce the ${key} bound and reject unexpected types`, () => {
  assert.ok(prepareFoodRequest({ ...valid, [key]: "a".repeat(limit + 1) }).errors[key]);
  for (const value of [17, {}, [], true]) assert.ok(prepareFoodRequest({ ...valid, [key]: value }).errors[key]);
});
test("optional fields may be omitted; unrelated private fields never enter the draft", () => {
  const r = prepareFoodRequest({ food: "Latundan", privacyReviewed: true, owner: "private-owner", password: "private-password", access_token: "private-token", email: "private@example.test" });
  assert.equal(r.ok, true); assert.doesNotMatch(r.details, /private-/); assert.doesNotMatch(r.details, /private@example/);
  assert.equal(r.subject, "CalorieCheck food request");
});
test("draft links use fixed destinations and percent-encode user delimiters as values", () => {
  const r = prepareFoodRequest({ ...valid, food: "Fish & chips? #1 + itlog", context: "x=1&bcc=other@example.test" });
  assert.equal(r.ok, true);
  const m = new URL(r.mailtoUrl); assert.equal(m.protocol, "mailto:"); assert.equal(m.pathname, SUPPORT_EMAIL);
  assert.deepEqual([...m.searchParams.keys()], ["subject", "body"]); assert.equal(m.searchParams.get("body"), r.body); assert.ok(!m.hash);
  const g = new URL(r.githubUrl); assert.equal(`${g.origin}${g.pathname}`, `${ISSUE_ROOT}/new`); assert.equal(g.searchParams.get("title"), "[Food request] Fish & chips? #1 + itlog");
  assert.deepEqual([...g.searchParams.keys()], ["title", "body"]);
});
test("line/header injection, control characters, bidi overrides and malformed Unicode fail safely", () => {
  for (const bad of ["rice\r\nBcc: hidden@example.test", "rice\u0000", "rice\u202e", "rice\ud800"]) for (const key of Object.keys(REQUEST_LIMITS)) {
    assert.ok(prepareFoodRequest({ ...valid, [key]: bad }).errors[key]);
  }
  assert.equal(prepareFoodRequest({ ...valid, food: "Saging 🍌" }).ok, true);
});
test("source links allow only explicit web URLs without embedded credentials", () => {
  for (const source of ["data:text/html,hi", "file:///etc/passwd", "ftp://example.test", "https://name:password@example.test/", "example.test"]) assert.ok(prepareFoodRequest({ ...valid, source }).errors.source);
  assert.equal(prepareFoodRequest({ ...valid, source: "" }).ok, true);
});
test("untrusted markup remains text and is indented in GitHub drafts", () => {
  const food = '<img src=x onerror=alert(1)> @someone ![x](https://example.test/x)';
  const r = prepareFoodRequest({ ...valid, food }); assert.equal(r.ok, true);
  assert.ok(new URL(r.githubUrl).searchParams.get("body").includes(`    ${food}`));
  assert.ok(r.details.includes(food));
});
test("oversized encoded links fall back to full copyable details without silent truncation", () => {
  const r = prepareFoodRequest({ food: "食".repeat(120), preparation: "食".repeat(80), brand: "食".repeat(80), context: "食".repeat(240), privacyReviewed: true });
  assert.equal(r.ok, true); assert.equal(r.mailtoUrl, null); assert.equal(r.githubUrl, null); assert.ok(r.details.includes("食".repeat(240)));
});
test("bug drafts and private vulnerability reporting have fixed destinations", () => {
  assert.equal(new URL(BUG_REPORT_URL).origin, "https://github.com"); assert.equal(new URL(BUG_REPORT_URL).searchParams.get("title"), "[Bug] CalorieCheck");
  assert.equal(SECURITY_REPORT_URL, "https://github.com/Reniel-Relearn/calorie-calculator/security/advisories/new");
});
test("released GitHub forms prefill only allowlisted field IDs and keep preview draft links independent of unpublished templates", () => {
  const preview = new URL(prepareFoodRequest(valid).githubUrl);
  assert.equal(preview.searchParams.has("template"), false); assert.ok(preview.searchParams.has("body"));
  const production = new URL(prepareFoodRequest(valid, { useIssueForms: true }).githubUrl);
  assert.equal(production.searchParams.get("template"), "food_request.yml"); assert.equal(production.searchParams.get("food"), valid.food);
  assert.equal(production.searchParams.get("source"), valid.source); assert.equal(production.searchParams.has("privacyReviewed"), false);
  assert.deepEqual([...production.searchParams.keys()].sort(), ["template", "title", ...Object.keys(REQUEST_LIMITS)].sort());
  assert.equal(new URL(bugReportUrl({ useIssueForms: true })).searchParams.get("template"), "bug_report.yml");
});
test("issue forms are parseable JSON-compatible YAML with required public-privacy and triage fields", async () => {
  for (const name of ["food_request", "bug_report"]) {
    const form = JSON.parse(await readFile(new URL(`../.github/ISSUE_TEMPLATE/${name}.yml`, import.meta.url), "utf8"));
    assert.ok(form.name && form.description && form.title && Array.isArray(form.body));
    const fields = form.body.filter(x => x.id); assert.equal(new Set(fields.map(x => x.id)).size, fields.length);
    assert.ok(fields.every(x => x.attributes?.label));
    const ids = fields.map(x => x.id); for (const id of name === "food_request" ? ["food", "preparation", "brand", "source", "context"] : ["steps", "expected", "actual", "environment"]) assert.ok(ids.includes(id));
    assert.ok(fields.find(x => x.id === "review").attributes.options.every(x => x.required === true));
    assert.match(form.body[0].attributes.value, /public/i); assert.match(form.body[0].attributes.value, /private/i);
  }
  const config = JSON.parse(await readFile(new URL("../.github/ISSUE_TEMPLATE/config.yml", import.meta.url), "utf8"));
  assert.equal(config.blank_issues_enabled, false); assert.ok(config.contact_links.some(x => x.url === SECURITY_REPORT_URL));
});
