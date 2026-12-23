import test from "node:test";
import assert from "node:assert/strict";
import { calculateFoodInput, createApplicationController } from "../js/app.js";
import { createFoodLogController } from "../js/logs/food-log-controller.js";
import { createFoodLogService } from "../js/logs/food-log-service.js";

function resultFor(input = "100g regular banana") {
  const calculation = calculateFoodInput(input);
  return {
    food: calculation.matches[0],
    servingInput: {
      quantity: calculation.parsedInput.quantity,
      unit: calculation.parsedInput.unit,
      servingDescriptor: calculation.parsedInput.servingDescriptor,
    },
    conversion: calculation.conversion,
    nutritionCalculation: calculation.nutritionCalculation,
  };
}

function createViewRecord() {
  return {
    busy: [],
    errors: [],
    resets: 0,
    successes: [],
    resetFoodLogStatus() { this.resets += 1; },
    setFoodLogBusy(value, options) { this.busy.push({ value, options }); },
    showFoodLogError(message) { this.errors.push(message); },
    showFoodLogSuccess(message) { this.successes.push(message); },
  };
}

function createController(service, overrides = {}) {
  const view = createViewRecord();
  const saved = [];
  const controller = createFoodLogController({
    service,
    view,
    now: () => new Date("2026-10-07T04:30:00.000Z"),
    createRequestId: () => "71000000-0000-0000-0000-000000000001",
    onSaved: (log) => saved.push(log),
    ...overrides,
  });
  controller.activate({ timezoneName: "Asia/Manila" });
  return { controller, saved, view };
}

test("real adapter and controller preserve retry identity after network and session errors", async () => {
  const calls = [];
  const service = createFoodLogService({
    async rpc(name, args) {
      calls.push({ name, args });
      if (calls.length === 1) throw new Error("connection interrupted");
      if (calls.length === 2) return { error: { status: 401 } };
      return { data: { idempotent: true, log: { id: "replayed" } } };
    },
  });
  const { controller, saved, view } = createController(service);
  controller.setResult(resultFor());
  await controller.save();
  assert.match(view.errors[0], /connection/);
  await controller.save();
  assert.match(view.errors[1], /session/);
  assert.equal(saved.length, 0);
  await controller.save();
  assert.equal(calls.length, 3);
  assert.equal(calls[0].name, "create_food_log");
  assert.ok(calls[0].args.p_request_id);
  assert.deepEqual(calls[1], calls[0]);
  assert.deepEqual(calls[2], calls[0]);
  assert.deepEqual(saved.map(log => log.id), ["replayed"]);
  assert.match(view.successes[0], /already added/);
});

test("analysis/result availability alone never writes a food log", () => {
  let writes = 0;
  const { controller } = createController({ async create() { writes += 1; } });
  controller.setResult(resultFor());
  assert.equal(writes, 0);
});

test("one explicit action writes once and publishes the saved log", async () => {
  const commands = [];
  const service = {
    async create(command) {
      commands.push(command);
      return { ok: true, idempotent: false, log: { id: command.requestId } };
    },
  };
  const { controller, saved, view } = createController(service);
  controller.setResult(resultFor());
  await controller.save();
  await controller.save();

  assert.equal(commands.length, 1);
  assert.equal(saved.length, 1);
  assert.equal(view.successes[0], "Added to today's log.");
  assert.deepEqual(view.busy.at(-1), { value: false, options: { saved: true } });
});

test("prevents a double-click race while a save is pending", async () => {
  let resolveSave;
  const commands = [];
  const service = {
    create(command) {
      commands.push(command);
      return new Promise((resolve) => { resolveSave = resolve; });
    },
  };
  const { controller } = createController(service);
  controller.setResult(resultFor());
  const first = controller.save();
  const second = controller.save();

  assert.equal(commands.length, 1);
  resolveSave({ ok: true, idempotent: false, log: { id: commands[0].requestId } });
  await Promise.all([first, second]);
  assert.equal(commands.length, 1);
});

test("a network retry reuses the identical request and consumed instant", async () => {
  const commands = [];
  const service = {
    async create(command) {
      commands.push(structuredClone(command));
      return commands.length === 1
        ? { ok: false, code: "LOG_SAVE_FAILED" }
        : { ok: true, idempotent: true, log: { id: command.requestId } };
    },
  };
  const { controller, view } = createController(service);
  controller.setResult(resultFor("250ml whole milk"));
  await controller.save();
  await controller.save();

  assert.equal(commands.length, 2);
  assert.deepEqual(commands[1], commands[0]);
  assert.match(view.errors[0], /try again/i);
  assert.match(view.successes[0], /already added/i);
});

test("an expired session fails safely and keeps the result retryable", async () => {
  let calls = 0;
  const { controller, view } = createController({
    async create() {
      calls += 1;
      return { ok: false, code: "SESSION_REQUIRED" };
    },
  });
  controller.setResult(resultFor());
  await controller.save();
  await controller.save();

  assert.equal(calls, 2);
  assert.match(view.errors[0], /session has ended/i);
});

test("confirmed save prepares another analysis; failure preserves the result", async () => {
  let writes = 0;
  let request = 0;
  const states = [];
  const resets = [];
  const receipts = [];
  const ui = new Proxy({
    showState: state => states.push(state),
    reset: options => resets.push(options),
    showFoodLogSuccess: (message, options) => receipts.push({message, options}),
  }, {get: (target, key) => target[key] ?? (() => {})});
  const logs = createFoodLogController({
    view: ui, createRequestId: () => `71000000-0000-0000-0000-${String(++request).padStart(12,'0')}`,
    service: {async create(command) {
      writes++;
      return writes === 1 ? {ok:false,code:'LOG_SAVE_FAILED'} : {ok:true,log:{id:command.requestId}};
    }},
  });
  const app = createApplicationController(ui, undefined, {foodLogController:logs});
  logs.activate({timezoneName:'Asia/Manila'});
  app.analyze('100g regular banana');
  const before = resets.length;
  await app.addCurrentResultToLog();
  assert.equal(resets.length, before, 'failed save must not reset');
  await app.addCurrentResultToLog();
  assert.equal(states.at(-1),'IDLE');
  assert.equal(resets.at(-1).clearSearch,true);
  assert.equal(receipts.at(-1).options.ready,true);
  await app.addCurrentResultToLog();
  assert.equal(writes,2,'empty calculator cannot write twice');
  app.analyze('100g regular banana');
  await app.addCurrentResultToLog();
  assert.equal(writes,3,'next food requires a new explicit save');
  assert.equal(request,2,'retry reuses the first request, next food gets a new one');
});

test("a late save cannot update UI or publish data after owner reset", async () => {
  let finish;
  const {controller,view,saved} = createController({create:()=>new Promise(resolve=>{finish=resolve;})});
  controller.setResult(resultFor());
  const pending=controller.save();
  controller.reset();
  finish({ok:true,log:{id:'old-owner'}});
  assert.equal(await pending,undefined);
  assert.equal(saved.length,0);
  assert.equal(view.successes.length,0);
});

test("a late successful save does not discard a newer unsaved analysis", async () => {
  let finish;
  const resets=[];
  const receipts=[];
  const ui=new Proxy({reset:()=>resets.push(true),showFoodLogSuccess:(message,options)=>receipts.push(options)},
    {get:(target,key)=>target[key] ?? (()=>{})});
  const logs=createFoodLogController({view:ui,service:{create:()=>new Promise(resolve=>{finish=resolve;})}});
  logs.activate({timezoneName:'Asia/Manila'});
  const app=createApplicationController(ui,undefined,{foodLogController:logs});
  app.analyze('100g regular banana');
  const pending=app.addCurrentResultToLog();
  app.analyze('150g cooked white rice');
  const count=resets.length;
  finish({ok:true,log:{id:'saved-banana'}});
  await pending;
  assert.equal(resets.length,count);
  assert.deepEqual(receipts.at(-1),{saved:false,ready:false});
});

for (const adapter of ["real", "double"]) {
  test(adapter + " save ignores a late response after the active profile changes", async () => {
    const pending = Promise.withResolvers();
    const service = adapter === "real"
      ? createFoodLogService({ rpc: () => pending.promise })
      : { create: () => pending.promise };
    const { controller, saved, view } = createController(service);
    controller.setResult(resultFor());
    const request = controller.save();
    controller.activate({ timezoneName: "UTC" });
    const log = { id: "old-owner" };
    pending.resolve(adapter === "real" ? { data: { log } } : { ok: true, log });
    assert.equal(await request, undefined);
    assert.deepEqual(saved, []);
    assert.deepEqual(view.successes, []);
    assert.deepEqual(view.errors, []);
    assert.deepEqual(view.busy, [{ value: true, options: undefined }]);
  });
}
