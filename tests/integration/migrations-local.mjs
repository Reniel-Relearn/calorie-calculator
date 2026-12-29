import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile, readdir } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { verifyRecipeCatalogPersistence } from './recipe-catalog-persistence.mjs';

// Create a disposable DATABASE inside the existing local container. No reset of
// the developer's database, remote connection, row export or backup is performed.
const container='supabase_db_calorie-calculator';
const database=`p10_replay_${randomUUID().replaceAll('-','')}`;
function docker(args,input) {
  return execFileSync('docker',args,{input,encoding:'utf8',windowsHide:true,maxBuffer:16*1024*1024,stdio:['pipe','pipe','pipe']});
}
function sql(database,input) {
  return docker(['exec','-i',container,'psql','-X','-v','ON_ERROR_STOP=1','-U','postgres','-d',database,'-At'],input);
}
let created=false;
try {
  sql('postgres',`create database ${database} template template0;`);created=true;
  const baseline=docker(['exec',container,'pg_dump','-U','postgres','-d','postgres','--schema-only',
    '--schema=auth','--schema=extensions','--no-owner','--no-privileges']);
  sql(database,baseline);
  // Supabase supplies these schema grants independently of app migrations.
  sql(database,'grant usage on schema public, auth, extensions to anon, authenticated, service_role;');
  sql(database,'create publication supabase_realtime;');
  const files=(await readdir('supabase/migrations')).filter(name=>name.endsWith('.sql')).sort();
  for(const name of files) sql(database,await readFile(`supabase/migrations/${name}`,'utf8'));
  let tests=0;
  const suites=(await readdir('supabase/tests/database')).filter(name=>name.endsWith('.sql')).sort();
  for(const name of suites) {
    const output=sql(database,await readFile(`supabase/tests/database/${name}`,'utf8'));
    assert.doesNotMatch(output,/^not ok\b/m,`Fresh replay failed: ${name}`);
    const plan=output.match(/^1\.\.(\d+)$/m);
    assert.ok(plan,`Missing pgTAP plan: ${name}`);
    const count=(output.match(/^ok \d+/gm)??[]).length;
    assert.equal(count,Number(plan[1]),`Incomplete pgTAP plan: ${name}`);
    tests+=count;
  }
  verifyRecipeCatalogPersistence(sql, database);
  console.log(`Local clean application-schema replay passed: ${files.length} migrations, ${suites.length} suites, ${tests} pgTAP checks.`);
  console.log('Used schema-only local auth/extension baseline; no user rows copied. This is not a hosted restore drill.');
} finally {
  if(created) sql('postgres',`drop database ${database} with (force);`);
}
