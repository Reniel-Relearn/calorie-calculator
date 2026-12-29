import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createUpdateController } from "../js/updates/update-controller.js";
import { publisherCommand, verifyRelease } from "../scripts/publish-release.mjs";
import { liveBuild, origins, releaseEnabled, releaseSource } from "../js/updates/release-source.js";
import { createWriteGuard } from "../js/updates/write-guard.js";

const id = () => crypto.randomUUID();
const tick = () => new Promise(resolve => setImmediate(resolve));
test("protected browser metadata uses same-origin cookies and refuses login responses", async () => {
  const build = id();
  assert.equal(await liveBuild("/version.json", undefined, async (url, options) => {
    assert.equal(url, "/version.json");
    assert.equal(options.credentials, "same-origin");
    assert.equal(options.redirect, "error");
    assert.equal(options.cache, "no-store");
    assert.equal(options.headers, undefined);
    return Response.json({ buildId: build });
  }), build);
  for (const response of [new Response("Login", {headers:{"content-type":"text/html"}}),
    new Response(null, {status:302, headers:{location:"https://vercel.com/login"}}),
    new Response(null, {status:401}), Response.json({buildId:"invalid"})]) {
    await assert.rejects(liveBuild("/version.json", undefined, async () => response));
  }
});

test("publisher bypass stays on the fixed staging endpoint and never follows redirects", async () => {
  const build = id();
  const synthetic = "local-test-value";
  for (const target of ["staging", "production"]) {
    await verifyRelease(target, "announce", build, async (url, options) => {
      assert.equal(url, origins[target] + "/version.json");
      assert.equal(options.credentials, "omit");
      assert.equal(options.redirect, "error");
      assert.equal(options.headers?.["x-vercel-protection-bypass"], target === "staging" ? synthetic : undefined);
      assert.ok(!url.includes(synthetic));
      return Response.json({buildId:build});
    }, synthetic);
  }
  await assert.rejects(verifyRelease("staging", "announce", build, async () =>
    new Response(null, {status:302, headers:{location:"https://example.com/"}}), synthetic));
  let called = false;
  await assert.rejects(verifyRelease("https://example.com", "announce", build, async () => {called = true}, synthetic));
  assert.equal(called, false);
});
for (const target of ["staging", "production"]) {
  const other = target === "staging" ? "production" : "staging";
  test(target + " requires its own origin, login, wrapper and stable build", async () => {
    const host = "example.pooler.supabase.com";
    const login = "release_" + target + ".test";
    assert.ok(releaseEnabled(target, origins[target], "enabled"));
    assert.ok(!releaseEnabled(target, origins[other], "enabled"));
    assert.ok(!releaseEnabled(target, origins[target], "disabled"));
    assert.ok(publisherCommand(target,login,host).includes("publish_" + target + "("));
    assert.throws(()=>publisherCommand(other,login,host));
    assert.throws(()=>publisherCommand(target,"postgres.test",host));
    assert.throws(()=>publisherCommand(target,login,host+".example.org"));
    const buildId = id();
    await verifyRelease(target,"disable",buildId,async url=>{
      assert.equal(url,origins[target]+"/version.json");
      return Response.json({buildId});
    });
  });
  test(target + " drops unrelated Realtime hints before reconciliation", () => {
    const handlers = {};
    const channel = {
      on(type, options, handler) {
        assert.equal(options.filter,"environment=eq."+target);
        handlers[options.event] = handler;
      },
      subscribe(callback) {callback("SUBSCRIBED");},
    };
    const hints=[];
    releaseSource({channel:()=>channel},target,id()).subscribe(value=>hints.push(value));
    assert.deepEqual(Object.keys(handlers),["INSERT","UPDATE"]);
    const revision=id();
    handlers.INSERT({new:{environment:other,revision}});
    handlers.UPDATE({new:{environment:target,revision}});
    assert.deepEqual(hints,[undefined,revision]);
  });
}
test("a write remains guarded across form resets, overlap and rejection", async()=>{
  const writes=createWriteGuard();
  const a=Promise.withResolvers(), b=Promise.withResolvers();
  const service=writes.track({save:()=>a.promise,remove:()=>b.promise},["save","remove"]);
  const first=service.save(), second=service.remove();
  assert.ok(writes.busy());
  a.resolve(1);
  assert.equal(await first,1);
  assert.ok(writes.busy());
  b.reject(Error("synthetic"));
  await assert.rejects(second);
  assert.equal(writes.busy(),false);
});
function fixture(t) {
  const browser = Object.assign(new EventTarget(),{ navigator:{onLine:true},document:new EventTarget() });
  const state = {reads:0, reloads:0, subscriptions:0, now:1, edits:0};
  const source = {
    environment:"staging",running:id(),
    read() { state.reads++;return state.row; },
    live: () => state.live,
    subscribe(notify) {
      state.subscriptions++;
      state.event=notify;
      notify();
      return () => state.subscriptions--;
    },
  };
  const view = {
    render(show,busy,message){ Object.assign(state,{show,busy,message}); },
    close(){ state.modal=false; },
    safe:()=>!state.pending,
    editVersion:()=>state.edits,
    dirty:()=>state.dirty,
    confirm(){state.modal=true;},
    reload(){state.reloads++;},
    explain(){},
    bind(actions){state.actions=actions;},
  };
  function announce(build_id=id()) {
    state.live=build_id;
    state.row={environment:"staging",revision:id(),build_id,enabled:true};
    state.event(state.row.revision);
  }
  const controller=createUpdateController(source,view,browser,()=>state.now);
  controller.start();
  t.after(()=>controller.stop());
  return {source,controller,state,announce,browser};
}

test("one subscription, no idle requests, replay and logout cleanup",async t=>{
  t.mock.timers.enable({apis:["setTimeout","setInterval"]});
  const {controller,state,announce}=fixture(t);
  controller.start();
  await tick();
  t.mock.timers.tick(3600000);
  assert.equal(state.reads,1);
  assert.equal(state.subscriptions,1);
  announce();
  state.event(state.row.revision);
  await tick();
  assert.equal(state.reads,2);
  assert.ok(state.show);
  controller.stop();
  assert.equal(state.subscriptions,0);
  assert.equal(state.show,false);
  controller.start();
  await tick();
  assert.ok(state.show);
});

test("dismissal lasts one day, manual override and subsequent announcements",async t=>{
  t.mock.timers.enable({apis:["setTimeout"]});
  const {state,announce,browser}=fixture(t);
  announce();await tick();
  state.actions.dismiss();
  browser.document.dispatchEvent(new Event("visibilitychange"));await tick();
  assert.equal(state.show,false);
  await state.actions.check();
  assert.ok(state.show);
  state.actions.dismiss();
  state.now+=86400001;
  t.mock.timers.tick(86400001);await tick();
  assert.ok(state.show);
  state.actions.dismiss();
  announce();await tick();
  assert.ok(state.show);
});

test("silent deploy, mismatched live, withdrawn, wrong environment and rollback",async t=>{
  const {state,source,announce}=fixture(t);
  state.live=id();
  await state.actions.check();
  assert.equal(state.show,false);
  announce(source.running);await tick();
  assert.equal(state.show,false);
  announce();await tick();
  state.live=id();
  await state.actions.reload(false);
  assert.equal(state.reloads,0);
  assert.equal(state.show,false);
  announce();await tick();
  state.row.enabled=false;
  state.event();await tick();
  assert.equal(state.show,false);
  announce();state.row.environment="production";await tick();
  assert.equal(state.show,false);
  assert.match(state.message,/unavailable/);
});

test("a late check cannot replace a newer decision or resume a stopped session",async t=>{
  const {state,source,controller,announce}=fixture(t);
  const deferred=Promise.withResolvers();
  source.live=()=>deferred.promise;
  announce();await tick();
  const old=state.live;
  state.row=null;state.event();await tick();
  deferred.resolve(old);await tick();
  assert.equal(state.show,false);
  announce(old);controller.stop();await tick();
  assert.equal(state.show,false);
});

test("pending, offline and edits during revalidation never queue a reload",async t=>{
  const {state,source,browser,announce}=fixture(t);
  announce();await tick();
  state.dirty=true;
  await state.actions.reload(false);
  assert.ok(state.modal);
  browser.navigator.onLine=false;
  await state.actions.reload(true);
  assert.equal(state.reloads,0);
  browser.navigator.onLine=true;
  browser.dispatchEvent(new Event("online"));await tick();
  const live=source.live;
  source.live=()=>{state.pending=true;return live()};
  await state.actions.reload(false);
  state.pending=false;
  source.live=()=>{state.edits++;return live()};
  await state.actions.reload(false);
  assert.equal(state.reloads,0);
  source.live=live;
  await state.actions.reload(false);
  await state.actions.reload(true);
  await state.actions.reload(true);
  assert.equal(state.reloads,1);
});

test("publisher accepts only exact known origins, IDs, operations and JSON",async()=>{
  const build=id();
  const request=async(url,opts)=>{
    assert.equal(url,"https://caloriecheck.vercel.app/version.json");
    assert.equal(opts.redirect,"error");
    assert.equal(opts.cache,"no-store");
    return Response.json({buildId:build});
  };
  await verifyRelease("production","announce",build,request);
  await assert.rejects(verifyRelease("production","announce",id(),request));
  await assert.rejects(verifyRelease("production","other",build,request));
  await assert.rejects(verifyRelease("preview","announce",build,request));
  await assert.rejects(verifyRelease("production","announce",build,async()=>Response.json({buildId:build,extra:true})));
  const workflow=readFileSync(".github/workflows/announce-update.yml","utf8");
  assert.match(workflow,/workflow_dispatch:/);
  assert.doesNotMatch(workflow,/^  (push|schedule|deployment|pull_request):/m);
  assert.match(workflow,/github.actor == github.repository_owner/);
  assert.match(workflow,/refs\/heads\/main/);
});

test("a stale reload is quiet until an explicit retry and a successful build clears the guard",async t=>{
  const values=new Map();
  const store={ getItem:key=>values.get(key)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k) };
  const original=globalThis.window;
  globalThis.window={sessionStorage:store,localStorage:store};
  try {
    const {source,state,controller,announce,browser}=fixture(t);
    announce();
    await tick();
    await state.actions.reload(false);
    controller.stop();
    const retry={render(show){state.retry=show},bind(actions){state.retryActions=actions},close(){},editVersion:()=>0};
    const next=createUpdateController(source,retry,browser);
    next.start();await tick();
    assert.equal(state.retry,false);
    await state.retryActions.check();
    assert.equal(state.retry,true);
    next.stop();
    source.running=state.live;
    const installed=createUpdateController(source,retry,browser);
    installed.start();await tick();
    assert.equal(state.retry,false);
    assert.equal(values.size,0);
    installed.stop();
  } finally {
    if (original===undefined) delete globalThis.window;
    else globalThis.window=original;
  }
});
