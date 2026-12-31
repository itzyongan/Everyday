import { spawn, execFileSync } from "node:child_process";
import { watch } from "node:fs";

function build() {
  execFileSync(process.execPath, ["scripts/build.mjs"], { stdio: "inherit" });
}

build();
const server = spawn("python", [
  "-u", "-m", "http.server", "5173", "--bind", "127.0.0.1", "--directory", "dist",
], { stdio: "inherit" });
server.on("exit", code => process.exit(code ?? 0));
process.on("SIGINT", () => server.kill());
process.on("SIGTERM", () => server.kill());

let timer;
for (const folder of ["src", "public"]) {
  watch(folder, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        build();
      } catch (error) {
        console.error(error.message);
      }
    }, 100);
  });
}
