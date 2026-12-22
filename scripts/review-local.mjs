import { spawnSync } from "node:child_process";
import { createServer } from "vite";

import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Dedicated, unlinked local project. Never reset the developer's existing stack.
const root = ".vercel/mobile-local";
const folder = root + "/supabase";
mkdirSync(folder, { recursive: true });
const config = readFileSync("supabase/config.toml", "utf8")
  .replace('project_id = "calorie-calculator"', 'project_id = "caloriecheck-mobile-review"');
if (!config.includes('project_id = "caloriecheck-mobile-review"')) throw Error("Review project ID missing.");
writeFileSync(folder + "/config.toml", config);
for (const name of ["migrations", "tests"]) {
  cpSync("supabase/" + name, folder + "/" + name, { recursive:true });
}
function local(command) {
  return spawnSync("supabase " + command + " --workdir " + root, {shell:true, encoding:"utf8"});
}
if (process.argv.includes("--stop")) process.exit(local("stop").status ?? 1);
console.log("Checking isolated local Supabase. First startup may take a few minutes…");
let result = local("status -o json");
if (result.status !== 0) {
  const start = local("start -x studio,edge-runtime,logflare,vector,imgproxy");
  if (start.status !== 0) {
    console.error(start.stderr.split("\n").filter(line => /error|failed|port is|unhealthy/i.test(line)).slice(-4));
    throw Error("Local Supabase startup failed. Check Docker Desktop and local ports.");
  }
  result = local("status -o json");
}
if (result.status !== 0) throw Error("Local Supabase is unavailable.");
const { API_URL, PUBLISHABLE_KEY } = JSON.parse(result.stdout);
if (!/^http:\/\/127\.0\.0\.1:\d+$/.test(API_URL) || !PUBLISHABLE_KEY?.startsWith("sb_publishable_")) {
  throw new Error("Expected a local Supabase API and publishable key.");
}
const health = await fetch(API_URL + "/auth/v1/settings", {headers:{apikey:PUBLISHABLE_KEY}});
if (!health.ok) throw Error("Local authentication is unavailable.");
console.log("Local email viewer:", JSON.parse(result.stdout).INBUCKET_URL);
if (process.argv.includes("--prepare")) process.exit(0);
for (const key of Object.keys(process.env)) if (key.startsWith("VITE_")) delete process.env[key];
Object.assign(process.env, {
  VITE_APP_ENV: "local", VITE_SUPABASE_URL: API_URL, VITE_SUPABASE_PUBLISHABLE_KEY: PUBLISHABLE_KEY,
});
const server = await createServer({envDir: false, server:{host:"127.0.0.1", port:5173, strictPort:true}});
await server.listen();
server.printUrls();
