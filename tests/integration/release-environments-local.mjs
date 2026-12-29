// Run only against the unlinked mobile review project or the disposable CI stack.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { releaseSource } from "../../js/updates/release-source.js";

const ci = process.env.GITHUB_ACTIONS === "true";
const project = ci ? "calorie-calculator" : "caloriecheck-mobile-review";
const status = "supabase status -o json" + (ci ? "" : " --workdir .vercel/mobile-local");
const config = JSON.parse(execFileSync(status, {
  shell:true, encoding:"utf8", stdio:["ignore","pipe","ignore"],
}));
assert.equal(config.API_URL, "http://127.0.0.1:55321");
const options = {auth:{persistSession:false,autoRefreshToken:false}};
const admin = createClient(config.API_URL, config.SERVICE_ROLE_KEY, options);
const users = [];
const clients = [];
const subscriptions = [];
function sql(input) {
  return execFileSync("docker", ["exec","-i","supabase_db_" + project,"psql",
    "-X","-v","ON_ERROR_STOP=1","-U","postgres","-Atq"], {
    input, encoding:"utf8", stdio:["pipe","pipe","pipe"],
  }).trim();
}

async function waitForSubscription(ready) {
  let timer;
  try {
    await Promise.race([ready, new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error("Local Realtime subscription timed out")), 15000);
    })]);
  } finally {
    clearTimeout(timer);
  }
}

async function reader(environment) {
  const email = randomUUID()+"@example.test";
  const password = randomUUID();
  const {data, error} = await admin.auth.admin.createUser({email,password,email_confirm:true});
  assert.ok(!error, "Local test account creation failed");
  users.push(data.user.id);
  if (environment === "staging") {
    sql("insert into release_control.staging_testers values ('"+data.user.id+"')");
  }
  const client = createClient(config.API_URL,config.PUBLISHABLE_KEY,options);
  clients.push(client);
  assert.ok(!(await client.auth.signInWithPassword({email,password})).error, "Local login failed");
  const source = releaseSource(client, environment, randomUUID());
  const events = [];
  const ready = Promise.withResolvers();
  subscriptions.push(source.subscribe(revision => {
    if (revision) events.push(revision);
    else ready.resolve();
  }));
  await waitForSubscription(ready.promise);
  // Exercise server authorization without relying on the app's filters.
  const observed = [];
  const probeReady = Promise.withResolvers();
  const probe = client.channel("unfiltered-" + randomUUID());
  for (const event of ["INSERT", "UPDATE"]) {
    probe.on("postgres_changes", {event, schema:"public", table:"app_releases"},
      change => observed.push(change.new.environment));
  }
  probe.subscribe(status => {
    if (status === "SUBSCRIBED") probeReady.resolve();
  });
  subscriptions.push(() => { void client.removeChannel(probe); });
  await waitForSubscription(probeReady.promise);
  return {source,events,client,observed};
}

async function change(audience, other, build, enabled) {
  const environment = audience.source.environment;
  const otherCount = other.events.length;
  const revision = sql("select release_control.publish_"+environment+"('"+build+"',"+enabled+");"+
    "select revision from public.app_releases where environment='"+environment+"'");
  const expectedCount = audience.events.length + 1;
  for (let i=0;i<100 && (!audience.events.includes(revision) || audience.observed.length < expectedCount);i++) {
    await new Promise(resolve=>setTimeout(resolve,100));
  }
  assert.ok(audience.events.includes(revision), "Missing "+environment+" change");
  assert.equal(other.events.length, otherCount);
  const row = await audience.source.read(AbortSignal.timeout(5000));
  assert.equal(row?.revision, revision);
  assert.equal(row.enabled, enabled);
}

assert.equal(sql("select count(*) from release_control.scope"),"0","Use an empty local release scope");
const stagingId = randomUUID(), productionId = randomUUID();
sql("insert into release_control.scope(environment) values ('staging'),('production')");
try {
  const staging = await reader("staging");
  const production = await reader("production");
  await change(staging,production,stagingId,true);
  await change(production,staging,productionId,true);
  for (const {source,client} of [staging,production]) {
    // Omit the client filter entirely to exercise database audience enforcement.
    const result = await client.from("app_releases").select("environment");
    assert.deepEqual(result.data,[{environment:source.environment}]);
    const denied = await client.from("app_releases").update({enabled:false}).eq("environment",source.environment);
    assert.equal(denied.error?.code,"42501");
  }
  await change(staging,production,stagingId,false);
  await change(production,staging,productionId,false);
  assert.equal(staging.events.length,2);
  assert.equal(production.events.length,2);
  assert.deepEqual(staging.observed, ["staging", "staging"]);
  assert.deepEqual(production.observed, ["production", "production"]);
  console.log("Local shared project passed: two Auth audiences, REST isolation, denied writes, Realtime publish and withdrawal.");
} finally {
  for (const stop of subscriptions) stop();
  for (const client of clients) await client.realtime.disconnect();
  sql("delete from public.app_releases where build_id in ('"+stagingId+"','"+productionId+"');"+
      "delete from release_control.scope where environment in ('staging','production')");
  for (const uid of users) assert.ok(!(await admin.auth.admin.deleteUser(uid)).error,"Local fixture cleanup failed");
}
