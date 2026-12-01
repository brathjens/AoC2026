#!/usr/bin/env node

import { program } from "commander";

program
  .version("1.0.0")
  .description("My Node CLI")
  .option("-t, --task <type>", "Select task to run")
  .option("-d, --debug", "Run in debug mode")
  .action((options) => {
    if (options.task) {
      import(`./tasks/${options.task}/index.js`)
        // compiled CJS tasks arrive as { default: { default: fn } } via ESM import, tsx gives { default: fn }
        .then((task) => (task.default?.default ?? task.default)(options.debug))
        .catch((err) => {
          console.error(`Task "${options.task}" failed: ${err.message}`);
          process.exitCode = 1;
        });
    } else {
        console.log("no task defined");
    }
  });

program.parse(process.argv);
