const fs = require("fs");
const path = require("path");
const webpack = require("webpack");

process.env.NODE_ENV = "development";
process.env.BABEL_ENV = "development";
process.env.BUILD_PATH = "build-dev";
process.env.FAST_REFRESH = "false";

require("react-scripts/config/env");

const paths = require("react-scripts/config/paths");
const configFactory = require("react-scripts/config/webpack.config");
const formatWebpackMessages = require("react-dev-utils/formatWebpackMessages");

paths.publicUrlOrPath = "./";

const config = configFactory(process.env.NODE_ENV);
config.output.path = paths.appBuild;
config.output.publicPath = "./";
config.optimization.minimize = false;

function copyDirectory(source, destination) {
  fs.mkdirSync(destination, { recursive: true });

  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const destinationPath = path.join(destination, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(sourcePath, destinationPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(sourcePath, destinationPath);
    }
  }
}

function emptyDirectory(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      emptyDirectory(entryPath);
      fs.rmdirSync(entryPath);
    } else {
      fs.unlinkSync(entryPath);
    }
  }
}

function build() {
  fs.mkdirSync(paths.appBuild, { recursive: true });
  emptyDirectory(paths.appBuild);
  copyDirectory(paths.appPublic, paths.appBuild);

  console.log("Creating an unoptimized development build...");
  const compiler = webpack(config);
  compiler.run((error, stats) => {
    const finish = (exitCode) => {
      compiler.close((closeError) => {
        if (closeError) {
          console.error(closeError);
          process.exitCode = 1;
          return;
        }
        process.exitCode = exitCode;
      });
    };

    if (error) {
      console.error(error);
      finish(1);
      return;
    }

    const messages = formatWebpackMessages(
      stats.toJson({ all: false, warnings: true, errors: true })
    );

    if (messages.errors.length > 0) {
      console.error(messages.errors.join("\n\n"));
      finish(1);
      return;
    }

    if (messages.warnings.length > 0) {
      console.warn(messages.warnings.join("\n\n"));
    }

    fs.copyFileSync(
      path.join(paths.appBuild, "manifest.firefox.json"),
      path.join(paths.appBuild, "manifest.json")
    );
    console.log("Development extension built in build-dev/ with Firefox manifest.");
    finish(0);
  });
}

build();
