import { readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

const dir = new URL("../public/assets/icons/", import.meta.url);
const source = readFileSync(new URL("favicon.svg", dir), "utf8");
// Render the same monochrome artwork with explicit colors for each launcher.
const mark = source.replace(/<style>[\s\S]*?<\/style>/, "");
const icon = new Resvg(mark);
if (icon.width !== icon.height) throw new Error("The favicon must be square.");

function render(filename, size, coverage, light = false) {
  const width = size * coverage;
  const inset = (size - width) / 2;
  const artwork = mark.replace(
    "<svg ",
    `<svg x="${inset}" y="${inset}" width="${width}" height="${width}" `,
  );
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    <rect width="100%" height="100%" fill="${light ? "white" : "black"}"/>
    <g fill="${light ? "black" : "white"}">${artwork}</g>
  </svg>`;
  writeFileSync(new URL(filename, dir), new Resvg(svg).render().asPng());
}

// Safari may rasterize an adaptive favicon in its default color.
// Generate explicit colors for both supported browser formats.
for (const [theme, fill] of [
  ["light", "#000"],
  ["dark", "#fff"],
]) {
  const svg = mark.replace("<svg ", `<svg fill="${fill}" `);
  writeFileSync(new URL(`${theme}/tab.svg`, dir), svg.replace(/^ +$/gm, "").trim() + "\n");
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 64 } }).render().asPng();
  writeFileSync(new URL(`${theme}/tab.png`, dir), png);
}

render("light/apple-touch-icon.png", 180, 0.76, true);
render("dark/apple-touch-icon.png", 180, 0.76);
render("icon-192.png", 192, 0.76);
render("icon-512.png", 512, 0.76);
render("maskable-512.png", 512, 0.66);
