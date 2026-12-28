import { execFileSync } from "node:child_process";
import { liveBuild, origins, validId } from "../js/updates/release-source.js";

const publishers = Object.freeze({
  staging: "publish_staging",
  production: "publish_production",
});

export function publisherCommand(target, user, host) {
  if (!Object.hasOwn(publishers, target) ||
      !/^release_(staging|production)\.[a-z0-9]+$/.test(user) ||
      !user.startsWith("release_" + target + ".") ||
      !/^[a-z0-9-]+\.pooler\.supabase\.com$/.test(host)) throw Error();
  return "select release_control." + publishers[target] + "(:'build'::uuid, :'enabled'::boolean);";
}

export async function verifyRelease(target, action, build, request) {
  if (!Object.hasOwn(origins, target) || !["announce", "disable"].includes(action) || !validId(build)) throw Error();
  const current = await liveBuild(origins[target] + "/version.json", AbortSignal.timeout(8000), request);
  if (current !== build) throw Error();
}

if (import.meta.main) {
  const { RELEASE_TARGET: target, RELEASE_ACTION: action, RELEASE_BUILD: build,
    PGHOST, PGUSER, PGPASSWORD } = process.env;
  try {
    if (!PGPASSWORD) throw Error();
    const input = publisherCommand(target, PGUSER, PGHOST);
    await verifyRelease(target, action, build);
    execFileSync("psql", ["-Xw", "-v", "ON_ERROR_STOP=1",
      "-v", "build=" + build, "-v", "enabled=" + (action === "announce")], {
      input,
      stdio: ["pipe","ignore","ignore"], timeout: 15000,
      env: { PATH: process.env.PATH, PGHOST, PGUSER, PGPASSWORD, PGDATABASE: "postgres",
        PGPORT: "5432", PGSSLMODE: "verify-full", PGSSLROOTCERT: "/etc/ssl/certs/ca-certificates.crt" },
    });
  } catch {
    console.error("Release action failed. Check the stable build, scope and publisher configuration.");
    process.exitCode = 1;
  }
}
