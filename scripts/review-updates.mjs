import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { build } from "vite";

// Three independent Vite builds in memory. Never use the real auth entry or .env.
const files = new Map([["/appearance.js", await readFile("public/appearance.js")]]);
const versions = {};
for (const label of ["A","B","C"]) {
  const {output} = await build({
    envDir:false, logLevel:"error", build:{write:false},
    plugins:[{name:"synthetic-shell",enforce:"pre", load(id) {
      if (id.replaceAll("\\","/").endsWith("/js/main.js")) return 'import "/tests/integration/update-lab.mjs";';
    }}],
  });
  for (const file of output) {
    const content = file.code ?? file.source;
    if (file.fileName === "index.html") files.set("/" + label,content);
    else if (file.fileName === "version.json") versions[label] = JSON.parse(content);
    else files.set("/" + file.fileName,content);
  }
}
let live = "A";
const origin = "http://127.0.0.1:5197";
const types = {".css":"text/css",".js":"text/javascript",".png":"image/png",".svg":"image/svg+xml",".woff2":"font/woff2"};
files.set("/publisher", await readFile("tests/integration/update-publisher.html"));
createServer((req,res) => {
  const path = new URL(req.url,origin).pathname;
  res.setHeader("Cache-Control","no-store");
  if (req.headers.host !== "127.0.0.1:5197") return res.writeHead(403).end();
  if (req.method === "POST" && req.headers.origin === origin && /^\/deploy\/[ABC]$/.test(path)) {
    live = path.at(-1);
    return res.end(live);
  }
  if (path === "/version.json") return res.writeHead(200,{"Content-Type":"application/json"}).end(JSON.stringify(versions[live]));
  const body = files.get(path === "/" ? "/" + live : path);
  if (!body) return res.writeHead(404).end();
  res.writeHead(200,{"Content-Type":types[extname(path)] ?? "text/html; charset=utf-8"}).end(body);
}).listen(5197,"127.0.0.1",() => console.log("Synthetic app " + origin + "/  |  Controls " + origin + "/publisher"));
