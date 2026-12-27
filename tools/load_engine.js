// Loads the real game engine and the real player list straight from the source.
const fs = require("fs"), vm = require("vm"), path = require("path"), D = path.join(__dirname, "../mp/src/");
const app = fs.readFileSync(D + "10-app.js", "utf8");
const data = app.slice(app.indexOf("  var zm = {"), app.indexOf("  function Ct(t)")).replace(/^  var /, "var ");
module.exports = vm.runInNewContext(data + fs.readFileSync(D + "20-engine.js", "utf8") + ";({ENG,Q,mt})", { console, Math, Object, Set });
