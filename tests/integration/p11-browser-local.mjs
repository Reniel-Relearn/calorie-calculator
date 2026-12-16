import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const browsers = process.argv.slice(2);
if (!browsers.length) browsers.push("chrome", "edge", "firefox", "webkit");
for (const name of browsers) assert.ok(["chrome", "edge", "firefox", "webkit"].includes(name));
const results = [];
for (const name of browsers) {
  console.log(`P11: starting ${name}`);
  const exitCode = await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ["tests/integration/auth-local.mjs"], {
      stdio: "inherit", windowsHide: true,
      env: { ...process.env,
        PLAYWRIGHT_BROWSERS_PATH: process.env.PLAYWRIGHT_BROWSERS_PATH
          ?? fileURLToPath(new URL("../../.vercel/p11-browsers", import.meta.url)),
        P11_BROWSER: name, AUTH_TEST_DESIGN_AUDIT: "1",
        AUTH_TEST_RENDER_FIXTURES: process.env.AUTH_TEST_RENDER_FIXTURES ?? "1",
        AUTH_TEST_MAILPIT_URL: process.env.AUTH_TEST_MAILPIT_URL ?? "http://127.0.0.1:56324",
      },
    });
    child.on("error", reject);
    child.on("exit", resolve);
  });
  results.push({ browser: name, exitCode });
  await mkdir(".vercel/p11-review", { recursive: true });
  await writeFile(".vercel/p11-review/matrix.json", JSON.stringify(results, null, 2));
  assert.equal(exitCode, 0, `P11 ${name} failed; inspect its ignored evidence before continuing`);
}
console.log("P11 automated browser matrix passed:", browsers.join(", "));
