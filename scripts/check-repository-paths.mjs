import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { posix as path } from "node:path";

const errors = [];
const files = new Set(execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" }).split("\0").filter(Boolean));
// Include new implementation files before staging without scanning private uploads.
const additions = execFileSync("git", ["ls-files", "-z", "--others", "--exclude-standard",
  "--", "scripts", "tests", "docs", "js", "css", "data", "assets/brand",
  "supabase/migrations", "supabase/tests", ".github/workflows"], { encoding: "utf8" });
for (const file of additions.split("\0").filter(Boolean)) files.add(file);
const folded = new Map();
const sources = new Map();
for (const file of files) {
  const key = file.toLowerCase();
  if (folded.has(key)) errors.push("Case collision " + file + " and " + folded.get(key));
  folded.set(key, file);
  if (/\.(md|html|css|[cm]?js|ts|json|yml)$/.test(file) && existsSync(file)) {
    sources.set(file, readFileSync(file, "utf8"));
  }
}

function headingSlugs(text) {
  return new Set(Array.from(text.matchAll(/^#+ (.+)$/gm), ([, title]) =>
    title.trim().toLowerCase().replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[^\p{L}\p{N}_ -]/gu, "").replaceAll(" ", "-")));
}

function verify(file, link, kind) {
  if (/^(?:[a-z]+:|\/\/)/i.test(link)) return;
  const [raw, anchor] = decodeURIComponent(link).split("#");
  const relative = raw.split("?")[0];
  let target = relative ? path.normalize(path.join(kind === "entry" ? "." : path.dirname(file), relative)) : file;
  if (relative.startsWith("/")) {
    target = relative.slice(1);
    if (kind === "asset" && files.has("public/" + target)) target = "public/" + target;
  }
  if (kind === "module" && target.startsWith(".vercel/")) return;
  if (file === "docs/design/V2_DESIGN_TRACEABILITY.md" && target === "assets/reference/v2-ui/links.txt" &&
      files.has(target) && !existsSync(target)) {
    console.warn("Known local deletion of tracked UI reference. Review separately before staging.");
    return;
  }
  const prefix = target.replace(/\/$/, "") + "/";
  if ((kind === "doc" || target.endsWith("/")) && [...files].some(name => name.startsWith(prefix))) return;
  if (!files.has(target) || !existsSync(target)) {
    errors.push(file + " → missing or wrong case " + target);
  } else if (anchor && target.endsWith(".md") && !headingSlugs(sources.get(target)).has(anchor)) {
    errors.push(file + " → unknown heading " + link);
  }
}

for (const [file, text] of sources) {
  if (file.endsWith(".md")) {
    for (const [, link] of text.matchAll(/!?\[[^\]\n]*\]\(([^)\n]+)\)/g)) verify(file, link, "doc");
  }
  if (/\.(?:[cm]?js|ts)$/.test(file)) {
    for (const [, link] of text.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*|new URL\(\s*)["'](\.[^"'\n]+)["']/g)) {
      verify(file, link, "module");
    }
  }
  if (/\.(html|css)$/.test(file)) {
    for (const [, link] of text.matchAll(/(?:src=|href=|@import\s+|url\(\s*)["']?([^"')\s?#]+(?: [^"')]+)?\.\w+)/g)) {
      verify(file, link, "asset");
    }
  }
}

// Required reading, command entry points and source fixtures also use plain paths.
for (const file of ["AGENTS.md", "package.json", "tests/fixtures/shanghai-source-evidence.json", "vite.config.js"]) {
  const text = sources.get(file) ?? "";
  if (!text) errors.push("Missing consumer " + file);
  for (const [link] of text.matchAll(/[\w./-]+\.(?:md|mjs|html)\b/g)) verify(file, link, "entry");
}

// Keep every relocated guide discoverable from the index.
const index = sources.get("docs/README.md") ?? "";
const entries = new Set();
for (const [, link] of index.matchAll(/\]\(([^)#]+\.md)(?:#[^)]*)?\)/g)) {
  entries.add(path.join("docs", link));
}
for (const file of files) {
  if (file.startsWith("docs/") && file.endsWith(".md") && file !== "docs/README.md" && !entries.has(file)) {
    errors.push("Missing from documentation index " + file);
  }
}

const marker = "## Current Overall Progress Checklist - Through Community Testing";
function checklist(file) {
  const parts = sources.get(file)?.split(marker);
  if (parts?.length !== 2 || !parts[1].trim()) errors.push("Missing or duplicate checklist in " + file);
  return parts?.[1]?.replaceAll("\r\n", "\n").trim();
}
if (checklist("docs/planning/V2_PLAN.md") !== checklist("docs/planning/V2_STATUS.md")) errors.push("Overall checklists differ");
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("Repository paths and overall checklists passed.");
}
