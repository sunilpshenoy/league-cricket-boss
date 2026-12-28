// YEAR=2027 in the environment uses the 2027 list.
// Loads the real game engine and the real player list straight from the source.
const fs = require("fs"), vm = require("vm"), path = require("path"), D = path.join(__dirname, "../mp/src/");
const app = fs.readFileSync(D + "10-app.js", "utf8");
const data = app.slice(app.indexOf("  var zm = {"), app.indexOf("  function Ct(t)")).replace(/^  var /, "var ");
module.exports = vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../look/roster27.js"), "utf8") + data + fs.readFileSync(D + "20-engine.js", "utf8") + ";if(YEAR===2027)mt.forEach(t=>Q[t]={...Q[t],players:EDITION27.teams[t].p.map(([name,role,bat,bowl,form,price])=>({name,role,bat,bowl,form,price}))});({ENG,Q,mt,EDITION27})", { console, Math, Object, Set, YEAR: +process.env.YEAR || 2026 });
