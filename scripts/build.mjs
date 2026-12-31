import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { relative, sep } from "node:path";

const source = fileURLToPath(new URL("../src/", import.meta.url));
const output = new URL("../dist/", import.meta.url);
const header = readFileSync(new URL("../src/partials/header.html", import.meta.url), "utf8").trimEnd();
rmSync(output, { recursive: true, force: true });
cpSync(new URL("../public/", import.meta.url), output, { recursive: true });
cpSync(source, output, {
  recursive: true,
  filter: path => relative(source, path) !== "partials",
});

// Share navigation across pages and mark the active link without client-side routing.
for (const path of readdirSync(source, { recursive: true })) {
  if (!path.endsWith("index.html")) continue;
  const route = "/" + path.split(sep).join("/").replace(/index\.html$/, "");
  const file = new URL("." + route + "index.html", output);
  const menu = header.replaceAll(`href="${route}">`, `href="${route}" aria-current="page">`);
  const html = readFileSync(file, "utf8");
  writeFileSync(file, html.replace(/^[ \t]*<!-- header -->/m, menu));
}
console.log("Built dist/");
