// Each published page must be exactly what its source builds.
let bad = 0;
for (const b of ["../mp/build.js", "../sp/build.js"]) {
  const r = require("child_process").spawnSync("node", [require("path").join(__dirname, b), "--check"], { encoding: "utf8" });
  process.stdout.write(r.stdout + r.stderr); bad |= r.status;
}
process.exit(bad);
