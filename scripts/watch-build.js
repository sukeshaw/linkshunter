const { spawn } = require("child_process");
const path = require("path");
const chokidar = require("chokidar");

const root = path.resolve(__dirname, "..");
const buildScript = path.join(root, "scripts", "build-firefox.js");

let building = false;
let rebuildQueued = false;
let rebuildTimer;

function runBuild() {
  if (building) {
    rebuildQueued = true;
    return;
  }

  building = true;
  console.log("\nBuilding...");

  const child = spawn(process.execPath, [buildScript], {
    cwd: root,
    env: process.env,
    stdio: "inherit",
  });

  child.once("error", (error) => {
    console.error(`Build failed to start: ${error.message}`);
    building = false;
  });

  child.once("close", (code) => {
    building = false;

    if (code === 0) {
      console.log("Build complete. Watching for changes...");
    } else {
      console.error(`Build failed with exit code ${code}.`);
    }

    if (rebuildQueued) {
      rebuildQueued = false;
      runBuild();
    }
  });
}

const watcher = chokidar.watch(
  ["src", "public", "package.json", ".env", ".env.local", ".env.development", ".env.production"],
  {
    cwd: root,
    ignoreInitial: true,
  }
);

watcher.on("ready", () => {
  console.log("Watching src/, public/, package.json, and environment files...");
  runBuild();
});

watcher.on("all", (_event, changedPath) => {
  clearTimeout(rebuildTimer);
  console.log(`Changed: ${changedPath}`);
  rebuildTimer = setTimeout(runBuild, 300);
});

process.on("SIGINT", () => {
  watcher.close();
  process.exit();
});
