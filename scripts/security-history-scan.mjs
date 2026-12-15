import { execFileSync } from "node:child_process";
import { extname } from "node:path";

// Read-only, local reachable history; never print matching values. Fetching
// remote refs, rewriting history and credential rotation are separate actions.
const git = (args, input) => execFileSync("git", args, {
  input, maxBuffer: 128 * 1024 * 1024, windowsHide: true,
});
const shallow = git(["rev-parse", "--is-shallow-repository"]).toString().trim() === "true";
if (shallow) throw new Error("Full reachable-history audit requires a non-shallow checkout.");
const paths = new Map(git(["rev-list", "--objects", "--all"]).toString("utf8")
  .trim().split("\n").map((line) => {
    const space = line.indexOf(" ");
    return [space < 0 ? line : line.slice(0, space), space < 0 ? "" : line.slice(space + 1)];
  }));
const objects = git(["cat-file", "--batch-check=%(objectname) %(objecttype) %(objectsize)"],
  [...paths.keys()].join("\n") + "\n").toString().trim().split("\n")
  .map((line) => line.split(" ")).filter(([, type]) => type === "blob");
const textExtensions = new Set(["", ".css", ".html", ".js", ".json", ".md", ".mjs",
  ".sql", ".svg", ".toml", ".ts", ".txt", ".yml", ".yaml", ".example"]);
const candidates = objects.filter(([oid]) => textExtensions.has(extname(paths.get(oid)).toLowerCase())
  || /(?:^|\/)\.env(?:\.|$)/.test(paths.get(oid)));
const batch = git(["cat-file", "--batch"], candidates.map(([oid]) => oid).join("\n") + "\n");
const rules = [
  ["Supabase privileged key", /sb_secret_[A-Za-z0-9_-]{20,}/],
  ["private key", /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ["GitHub token", /(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})/],
  ["Vercel token", /vercel_[A-Za-z0-9_-]{20,}/],
  ["AWS access key", /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/],
];
const findings = [];
let offset = 0;
for (const [oid, , sizeText] of candidates) {
  const end = batch.indexOf(10, offset);
  const size = Number(sizeText);
  const header = batch.subarray(offset, end).toString();
  if (header !== `${oid} blob ${size}`) throw new Error("Unexpected Git batch format.");
  const content = batch.subarray(end + 1, end + 1 + size).toString("utf8");
  offset = end + 1 + size + 1;
  const categories = rules.filter(([, pattern]) => pattern.test(content)).map(([name]) => name);
  if (/(?:^|\/)\.env(?:\.|$)/.test(paths.get(oid)) && !paths.get(oid).endsWith(".env.example")) {
    categories.push("committed environment file; manual review required");
  }
  for (const match of content.matchAll(/eyJ[A-Za-z0-9_-]+\.([A-Za-z0-9_-]+)\.[A-Za-z0-9_-]{20,}/g)) {
    try {
      const payload = JSON.parse(Buffer.from(match[1], "base64url").toString());
      if (payload.role === "service_role" || payload.role === "authenticated") {
        categories.push("privileged or user-session JWT; manual review required");
      }
    } catch { /* Non-JWT text is not a decoded credential. */ }
  }
  for (const match of content.matchAll(/postgres(?:ql)?:\/\/[^\s:@/]+:[^\s@/]+@[^\s/]+/gi)) {
    try {
      const url = new URL(match[0]);
      if (!["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
        categories.push("credentialed non-local PostgreSQL URL");
      }
    } catch { categories.push("possible credentialed PostgreSQL URL"); }
  }
  if (categories.length) findings.push({ path: paths.get(oid), blob: oid.slice(0, 12),
    categories: [...new Set(categories)] });
}
console.log(JSON.stringify({ reachableObjects: paths.size, blobs: objects.length,
  textBlobsScanned: candidates.length, excludedNontextBlobs: objects.length - candidates.length,
  shallow, findings, limits: "Reachable local refs and selected credential patterns only; excludes binary/PDF contents, unreachable objects, unknown credential formats and provider-held secrets." }, null, 2));
if (findings.length) process.exitCode = 1;
