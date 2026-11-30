const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const reactScripts = path.join(
  root,
  "node_modules",
  "react-scripts",
  "bin",
  "react-scripts.js"
);

const result = spawnSync(process.execPath, [reactScripts, "build"], {
  cwd: root,
  env: process.env,
  stdio: "inherit",
});

if (result.error) {
  console.error(`Build failed to start: ${result.error.message}`);
  process.exit(1);
}

if (result.status !== 0) {
  process.exit(result.status || 1);
}

const firefoxManifest = path.join(root, "build", "manifest.firefox.json");
const activeManifest = path.join(root, "build", "manifest.json");

if (!fs.existsSync(firefoxManifest)) {
  console.error(`Firefox manifest not found: ${firefoxManifest}`);
  process.exit(1);
}

fs.copyFileSync(firefoxManifest, activeManifest);
console.log("Firefox manifest copied to build/manifest.json.");
