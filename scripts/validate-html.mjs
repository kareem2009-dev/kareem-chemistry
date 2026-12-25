import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const html = fs.readFileSync("index.html", "utf8");
const blocks = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
const root = path.resolve(process.cwd());
let checked = 0;

for (const [, attrs, inlineSource] of blocks) {
  const sourceMatch = attrs.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
  let source = inlineSource;
  let filename = "index.html:inline-" + (checked + 1) + ".js";
  if (sourceMatch) {
    const src = sourceMatch[1];
    if (/^https?:\/\//i.test(src)) continue;
    const file = path.resolve(root, src.replace(/^\.\//, ""));
    if (!file.startsWith(root + path.sep)) throw new Error("Script path escapes the project root: " + src);
    source = fs.readFileSync(file, "utf8");
    filename = path.relative(root, file);
  }
  const type = attrs.match(/\btype\s*=\s*["']([^"']+)["']/i)?.[1]?.toLowerCase();
  if (type && !["text/javascript", "application/javascript", "module"].includes(type)) continue;
  new vm.Script(source, { filename });
  checked++;
}

if (!checked) throw new Error("No JavaScript blocks were checked.");
JSON.parse(fs.readFileSync("manifest.webmanifest", "utf8"));
JSON.parse(fs.readFileSync("_routes.json", "utf8"));
console.log("Validated " + checked + " JavaScript files and project JSON files.");
