import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createClient } from '@supabase/supabase-js';
import { calculateFoodInput } from '../../js/app.js';
import { calculateEnergyTarget } from '../../js/targets/energy-target.js';
import { createProfileTargetCommand } from '../../js/profile/profile-target-command.js';
import { createProfileService } from '../../js/profile/profile-service.js';
import { createFoodLogService } from '../../js/logs/food-log-service.js';
import { createFoodLogCommand } from '../../js/logs/food-log-mapper.js';

// Explicit local-only input. Never point this disposable-account suite at hosted data.
const config=JSON.parse(await readFile(process.env.SECURITY_TEST_CONFIG ?? '.vercel/p10-local-credentials.json','utf8'));
const base=new URL(config.API_URL);
assert.ok(['127.0.0.1','localhost'].includes(base.hostname) && base.protocol==='http:','Local API only');
const publicKey=config.ANON_KEY;
const options={auth:{persistSession:false,autoRefreshToken:false}};
const admin=createClient(base.href,config.SERVICE_ROLE_KEY,options);
const users=[]; const checks=[];
const check=(label)=>checks.push(label);
async function request(path,token,{method='GET',body,headers={}}={}) {
  const response=await fetch(new URL(path,base),{method,headers:{apikey:publicKey,
    Authorization:`Bearer ${token ?? publicKey}`,'Content-Type':'application/json',Prefer:'return=representation',...headers},
    body:body===undefined?undefined:JSON.stringify(body)});
  const text=await response.text();
  let data;try {data=JSON.parse(text);} catch {data=null;}
  return {status:response.status,ok:response.ok,data};
}
async function makeUser() {
  const email=`p10-${randomUUID()}@example.test`; const password=`Local-${randomUUID()}-aA1!`;
  const created=await admin.auth.admin.createUser({email,password,email_confirm:true});
  assert.equal(created.error,null,'Disposable account creation');
  users.push(created.data.user.id);
  const client=createClient(base.href,publicKey,options);
  const login=await client.auth.signInWithPassword({email,password});
  assert.equal(login.error,null,'Local token acquisition');
  return {client,id:created.data.user.id,token:login.data.session.access_token};
}
try {
  const a=await makeUser(),b=await makeUser();
  const profile={displayName:'P10 synthetic <img src=x onerror=alert(1)>',dateOfBirth:'1990-01-01',
    sexForEnergyEquation:'female',heightCm:165,weightKg:63,activityCategory:'low_active',goalType:'maintain',timezoneName:'Asia/Manila'};
  const target=calculateEnergyTarget({ageYears:36,sexForEnergyEquation:'female',heightCm:165,weightKg:63,
    activityCategory:'low_active',goalType:'maintain',lifeStageEligibilityConfirmed:true});
  const command=createProfileTargetCommand(profile,target);
  const onboard=await createProfileService(a.client).completeOnboarding(command);
  assert.equal(onboard.ok,true,'Owner onboarding'); check('owner atomic onboarding');
  const c=calculateFoodInput('100g regular banana');
  const mapped=createFoodLogCommand({requestId:randomUUID(),profile,result:{food:c.matches[0],
    servingInput:{quantity:100,unit:'grams',servingDescriptor:null},conversion:c.conversion,nutritionCalculation:c.nutritionCalculation},consumedAt:new Date()});
  assert.equal(mapped.ok,true);
  const log=await createFoodLogService(a.client).create(mapped.command);
  assert.equal(log.ok,true,'Owner food log'); check('owner explicit food RPC');
  const ids={profiles:a.id,calorie_targets:onboard.target.id,food_logs:log.log.id};
  for(const table of Object.keys(ids)) {
    assert.equal((await request(`/rest/v1/${table}`,null)).ok,false,`${table} anonymous read`);
    const own=await request(`/rest/v1/${table}`,a.token);
    assert.equal(own.ok,true); assert.ok(own.data.length>0);
    const other=await request(`/rest/v1/${table}`,b.token);
    assert.equal(other.ok,true); assert.deepEqual(other.data,[],`${table} cross-user read`);
    for(const [method,body] of [['POST',{user_id:b.id}],['PATCH',{user_id:b.id}]]) {
      const filter=table==='profiles'?`user_id=eq.${a.id}`:`id=eq.${ids[table]}`;
      for(const token of [null,a.token,b.token]) {
        const denied=await request(`/rest/v1/${table}?${filter}`,token,{method,body});
        assert.equal(denied.ok,false,`${table} ${method} ownership bypass`);
      }
    }
    const crossDelete=await request(`/rest/v1/${table}?${table==='profiles'?'user_id':'id'}=eq.${ids[table]}`,b.token,{method:'DELETE'});
    assert.ok(!crossDelete.ok || crossDelete.data.length===0,`${table} cross-user delete`);
    check(`${table}: anonymous/owner/other read, spoof insert/reassign, cross-user delete`);
  }
  const invalid=await request('/rest/v1/food_logs','invalid-token');assert.equal(invalid.status,401);check('invalid JWT rejected');
  for(const token of [null,a.token,b.token]) {
    const throttle=await request('/rest/v1/rpc/consume_account_delete_attempt',token,{method:'POST',body:{p_user_id:a.id}});
    assert.equal(throttle.ok,false,'privileged throttle RPC must not be client-callable');
  }
  check('service-only throttle grant');
  const badMethod=await request('/rest/v1/rpc/complete_profile_onboarding',a.token,{method:'POST',body:{p_user_id:b.id}});
  assert.equal(badMethod.ok,false);check('RPC has no caller-controlled owner argument');
  // Reuse the actual valid RPC body, then change one protected field at a time.
  const rpc={};
  const capture={rpc:async(_name,params)=>{Object.assign(rpc,params);return {error:{code:'capture-only'}};}};
  await createFoodLogService(capture).create(mapped.command);
  for(const body of [{...rpc,p_calculation_snapshot:{}},{...rpc,p_entered_quantity:-1},
    {...rpc,p_food_name_snapshot:'x'.repeat(10000)},{...rpc,p_local_date:'1900-01-01'}]) {
    const denied=await request('/rest/v1/rpc/create_food_log',a.token,{method:'POST',body:{...body,p_request_id:randomUUID()}});
    assert.equal(denied.ok,false,'malformed/oversized/inconsistent log command');
  }
  check('malformed snapshot, negative amount, oversized name, inconsistent local date rejected');
  const replay=await createFoodLogService(a.client).create(mapped.command);
  assert.equal(replay.ok,true);assert.equal(replay.idempotent,true);check('RPC replay creates no duplicate');
  const deniedDelete=await request(`/rest/v1/food_logs?id=eq.${log.log.id}`,b.token,{method:'DELETE'});
  assert.deepEqual(deniedDelete.data,[]);
  const ownerDelete=await request(`/rest/v1/food_logs?id=eq.${log.log.id}`,a.token,{method:'DELETE'});
  assert.equal(ownerDelete.ok,true);assert.equal(ownerDelete.data.length,1);check('owner food delete allowed');
  // Restore a row before checking the account cascade.
  await createFoodLogService(a.client).create({...mapped.command,requestId:randomUUID()});
  assert.match(a.id,/^[0-9a-f-]{36}$/);
  const container = process.env.SECURITY_TEST_PROJECT === 'caloriecheck-mobile-review'
    ? 'supabase_db_caloriecheck-mobile-review' : 'supabase_db_calorie-calculator';
  function countRows(table) {
    // service_role intentionally has no table grants; do not broaden them for a test.
    return execFileSync('docker',['exec',container,'psql','-U','postgres','-d','postgres','-Atc',
      `select count(*) from public.${table} where user_id='${a.id}'::uuid`],{encoding:'utf8'}).trim();
  }
  // A different local container would return a misleading zero after deletion.
  for (const table of Object.keys(ids)) assert.ok(Number(countRows(table))>0, `${table} fixture before cascade`);
  assert.equal((await admin.auth.admin.deleteUser(a.id)).error,null);
  for (const table of Object.keys(ids)) assert.equal(countRows(table),'0',`${table} account cascade`);
  const stale=await request('/rest/v1/food_logs',a.token);
  assert.ok(stale.status===401 || (stale.ok && stale.data.length===0),'deleted-owner JWT cannot retrieve private rows');
  check('account cascade and deleted-owner token isolation');
  console.log(`P10 local REST security passed: ${checks.length} grouped checks; two disposable users; no hosted requests.`);
  for(const label of checks) console.log(`PASS ${label}`);
} finally {
  for(const id of users) {
    const result=await admin.auth.admin.deleteUser(id);
    if(result.error && result.error.status!==404) throw new Error('Disposable-account cleanup failed; inspect local Auth users.');
  }
}
