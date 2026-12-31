import { cpSync, rmSync } from "node:fs";

const output = new URL("../dist/", import.meta.url);
rmSync(output, { recursive: true, force: true });
for (const folder of ["public", "src"]) {
  cpSync(new URL(`../${folder}/`, import.meta.url), output, { recursive: true });
}
console.log("Built dist/");
