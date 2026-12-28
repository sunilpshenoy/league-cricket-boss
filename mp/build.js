// Builds the published multiplayer game from the readable source in mp/src.
//   node mp/build.js
// Edit mp/src only. Never edit LeagueCricketBoss_MP_v1.5.html by hand.
const fs = require("fs"), path = require("path"), vm = require("vm");
const at = f => path.join(__dirname, f), read = f => fs.readFileSync(at(f), "utf8");
const BUILD = read("BUILD.txt").trim();
const app = read("src/10-app.js"), slot = "  // @MATCH-CODE@\n";
if (app.split(slot).length !== 2) throw new Error("insertion point not found");
const js = read("src/00-lib.js") + app.replace(slot, () => read("src/20-engine.js") + read("../look/look.js") + read("src/25-look.js") + read("src/30-live.js")).replace("  // @ROSTER27@\n", () => read("../look/roster27.js")).replace("@BUILD@", () => BUILD);
if (js.includes("@ROSTER27@")) throw new Error("2027 list missing");
if (js.includes("@BUILD@")) throw new Error("build marker missing");
if (/<\/script/i.test(js)) throw new Error("source contains a closing script tag");
new vm.Script(js); // syntax check
const out = read("shell.head.html").replace("/*@LOOK-CSS@*/\n", () => read("../look/look.css")).replace(/\s*$/, "\n") + "  <script>\n" + js.trimEnd() + "\n" + read("shell.tail.html");
if (!out.includes("<script>\n" + js.slice(0, 50))) throw new Error("game script is not inside the page");
const target = at("../LeagueCricketBoss_MP_v1.5.html");
if (process.argv.includes("--check")) {
  const same = fs.readFileSync(target, "utf8") === out;
  console.log(same ? "published file matches the source" : "published file does NOT match mp/src - run: node mp/build.js");
  process.exit(same ? 0 : 1);
}
fs.writeFileSync(target, out);
console.log("built", BUILD, Math.round(out.length / 1024) + " KB");
