// The published page must be exactly what the source builds.
const r = require("child_process").spawnSync("node", [require("path").join(__dirname, "../mp/build.js"), "--check"], { encoding: "utf8" });
process.stdout.write(r.stdout + r.stderr);
process.exit(r.status);
