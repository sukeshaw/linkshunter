const { spawnSync } = require("child_process");
const archiver = require("archiver");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const buildPath = path.join(root, "build-chrome");
const reactScripts = path.join(
  root,
  "node_modules",
  "react-scripts",
  "bin",
  "react-scripts.js"
);

const result = spawnSync(process.execPath, [reactScripts, "build"], {
  cwd: root,
  env: Object.assign({}, process.env, {
    NODE_ENV: "production",
    BABEL_ENV: "production",
    BUILD_PATH: "build-chrome",
  }),
  stdio: "inherit",
});

if (result.error) {
  console.error(`Build failed to start: ${result.error.message}`);
  process.exit(1);
}

if (result.status !== 0) {
  process.exit(result.status || 1);
}

const manifestPath = path.join(buildPath, "manifest.json");
let manifest;
try {
  manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
} catch (error) {
  console.error(`Could not read the built Chrome manifest: ${error.message}`);
  process.exit(1);
}

if (manifest.manifest_version !== 3 || typeof manifest.version !== "string") {
  console.error("Built Chrome manifest is invalid.");
  process.exit(1);
}

manifest.host_permissions = (manifest.host_permissions || []).filter(
  (permission) => permission !== "http://localhost:3000/*"
);
fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

const zipPath = path.join(root, `links-hunter-chrome-v${manifest.version}.zip`);
const output = fs.createWriteStream(zipPath);
const archive = archiver("zip", { zlib: { level: 9 } });

output.on("close", () => {
  console.log(
    `Created ${path.basename(zipPath)} (${archive.pointer()} bytes).`
  );
});
output.on("error", (error) => {
  console.error(`Could not write ${path.basename(zipPath)}: ${error.message}`);
  process.exitCode = 1;
});
archive.on("warning", (error) => {
  console.error(`Could not create ZIP archive: ${error.message}`);
  process.exitCode = 1;
});
archive.on("error", (error) => {
  console.error(`Could not create ZIP archive: ${error.message}`);
  process.exitCode = 1;
});

archive.pipe(output);
archive.directory(buildPath, false);
archive.finalize().catch((error) => {
  console.error(`Could not finalize ZIP archive: ${error.message}`);
  process.exitCode = 1;
});
