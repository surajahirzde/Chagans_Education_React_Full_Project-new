const { spawn } = require("node:child_process");
const api = spawn(process.execPath, ["server/index.js"], {
  stdio: "inherit",
  env: { ...process.env, API_ONLY: "1" },
});
const client = spawn(
  process.platform === "win32" ? "npm.cmd" : "npm",
  ["run", "dev", "-w", "client"],
  { stdio: "inherit", shell: process.platform === "win32" },
);
function stop() {
  api.kill();
  client.kill();
}
process.on("SIGINT", () => {
  stop();
  process.exit();
});
process.on("SIGTERM", () => {
  stop();
  process.exit();
});
api.on("exit", stop);
client.on("exit", stop);
