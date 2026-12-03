import assert from "node:assert/strict";
import test from "node:test";
import { weekBarModel } from "../js/dashboard/weekly-view.js";
import { createSettingsService } from "../js/settings/settings-service.js";
import { createTargetHistoryController } from "../js/settings/target-history-controller.js";
import { formatEffectiveTime, goalLabel } from "../js/settings/target-history-view.js";

test("weekly visual uses the same scale, preserves missing targets and excludes upcoming days", () => {
  const row = { isFuture: false, totals: { caloriesKcal: 2400 }, targetKcal: 2000 };
  const before = JSON.stringify(row);
  assert.deepEqual(weekBarModel(row, 2400), { consumed: 100, target: 2000 / 2400 * 100 });
  assert.deepEqual(weekBarModel({ ...row, targetKcal: null }, 2400), { consumed: 100, target: null });
  assert.deepEqual(weekBarModel({ ...row, totals: { caloriesKcal: 0 }, targetKcal: 0 }, 1), { consumed: 0, target: 0 });
  assert.equal(weekBarModel({ ...row, isFuture: true }, 2400), null);
  assert.equal(weekBarModel(row, Infinity), null);
  assert.equal(JSON.stringify(row), before);
});

function clientWith(response) {
  const calls = [];
  const client = { from(table) {
    const query = { table, filters: [], orders: [] };
    calls.push(query);
    const builder = {
      select(columns) { query.columns = columns; return builder; },
      eq(key, value) { query.filters.push([key, value]); return builder; },
      order(key, options) { query.orders.push([key, options]); return builder; },
      async range(start, end) { query.range = [start, end]; return response; },
    };
    return builder;
  } };
  return { client, calls };
}

test("target history uses only owner-filtered, stable ordered, bounded reads and preserves null", async () => {
  const row = { id: "target-a", target_kcal: null, maintenance_kcal: "2000", effective_to: null };
  const { client, calls } = clientWith({ data: [row], error: null });
  const result = await createSettingsService(client).loadTargetHistory("owner-a");
  assert.equal(result.ok, true);
  assert.equal(result.targets[0].targetKcal, null);
  assert.equal(result.targets[0].effectiveTo, null);
  assert.deepEqual(calls[0].filters, [["user_id", "owner-a"]]);
  assert.deepEqual(calls[0].orders, [["effective_from", { ascending: false }], ["id", { ascending: false }]]);
  assert.deepEqual(calls[0].range, [0, 999]);
  assert.equal(calls[0].columns.includes("input_snapshot"), false);
  assert.equal(calls[0].columns.includes("user_id"), false);
});

test("target history rejects absent identity, handles empty, auth, network and oversized results safely", async () => {
  const fake = clientWith({ data: [], error: null });
  const service = createSettingsService(fake.client);
  assert.equal((await service.loadTargetHistory(null)).code, "SESSION_REQUIRED");
  assert.equal(fake.calls.length, 0);
  assert.deepEqual(await service.loadTargetHistory("a"), { ok: true, targets: [] });
  const denied = clientWith({ data: null, error: { status: 403 } });
  assert.equal((await createSettingsService(denied.client).loadTargetHistory("a")).code, "SESSION_REQUIRED");
  const oversized = clientWith({ data: Array.from({ length: 1000 }, () => ({})), error: null });
  assert.equal((await createSettingsService(oversized.client).loadTargetHistory("a")).code, "TARGET_HISTORY_LOAD_FAILED");
  assert.equal(oversized.calls.length, 5);
  assert.equal((await createSettingsService({ from() { throw new Error("private provider detail"); } }).loadTargetHistory("a")).code, "TARGET_HISTORY_LOAD_FAILED");
});

function historyHarness(service) {
  const calls = [];
  const view = Object.fromEntries(["reset", "showLoading", "showError", "showHistory"].map(name => [name, (...args) => calls.push([name, ...args])]));
  return { controller: createTargetHistoryController({ service, view }), calls };
}

test("closing, resetting, replacing owners and later requests invalidate outstanding history", async () => {
  for (const action of ["close", "reset", "activate"]) {
    let finish;
    const { controller, calls } = historyHarness({ loadTargetHistory: () => new Promise(resolve => { finish = resolve; }) });
    controller.activate({ userId: "a", timezoneName: "UTC" });
    const pending = controller.load();
    controller[action]({ userId: "b", timezoneName: "Asia/Manila" });
    finish({ ok: true, targets: ["private-a"] });
    await pending;
    assert.equal(calls.some(([name]) => name === "showHistory"), false);
  }
  const finishes = [];
  const { controller, calls } = historyHarness({ loadTargetHistory: () => new Promise(resolve => finishes.push(resolve)) });
  controller.activate({ userId: "a", timezoneName: "UTC" });
  const first = controller.load();
  const second = controller.load();
  finishes[1]({ ok: true, targets: ["latest"] });
  await second;
  finishes[0]({ ok: true, targets: ["old"] });
  await first;
  assert.deepEqual(calls.filter(([name]) => name === "showHistory"), [["showHistory", ["latest"], "UTC"]]);
});

test("history retry exposes generic failure and session outcomes; labels keep effective instants", async () => {
  let count = 0;
  const { controller, calls } = historyHarness({ async loadTargetHistory() {
    count += 1;
    return count === 1 ? { ok: false, code: "SESSION_REQUIRED" } : { ok: true, targets: [] };
  } });
  await controller.load();
  assert.equal(count, 0);
  controller.activate({ userId: "a", timezoneName: "UTC" });
  await controller.load();
  await controller.load();
  assert.equal(calls.some(([name, expired]) => name === "showError" && expired), true);
  assert.equal(calls.some(([name]) => name === "showHistory"), true);
  assert.equal(goalLabel("lose"), "Lose Weight");
  assert.equal(formatEffectiveTime(null, "UTC"), "Not available");
  assert.notEqual(formatEffectiveTime("2026-12-01T12:00:00Z", "UTC"), formatEffectiveTime("2026-12-01T12:00:00Z", "Asia/Manila"));
});
