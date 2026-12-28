// Builds the published single-player game from the readable source in this folder.
//   node sp/build.js
// Edit bundle.readable.js, look-sp.js, look-sp.css, shell.head.html and ../look only. Never edit
// LeagueCricketBoss_SP_v2.2.html by hand.
const fs = require("fs"), path = require("path"), vm = require("vm");
const at = f => path.join(__dirname, f), read = f => fs.readFileSync(at(f), "utf8");
const put = (text, slot, value) => { if (text.split(slot).length !== 2) throw new Error("insertion point not found: " + slot); return text.replace(slot, () => value) };
// The shared drawings expect these names: teams, team ids, and React.
const look = "  const LCB = ((Q, mt, R, H) => {\n" + read("../look/look.js") + read("look-sp.js") + "  })(M, Object.keys(M), D, D.createElement);\n";
const js = put(put(put(read("bundle.readable.js"), "  // @ROSTER27@\n", read("../look/roster27.js")), "  // @LOOK-CODE@\n", look), "@BUILD@", read("BUILD.txt").trim());
if (/<\/script/i.test(js)) throw new Error("source contains a closing script tag");
new vm.Script(js); // syntax check
const out = put(read("shell.head.html"), "/*@LOOK-CSS@*/\n", read("../look/look.css") + read("look-sp.css")).replace(/\s*$/, "\n") + "  <script>\n" + js.trimEnd() + "\n" + read("shell.tail.html");
const targets = ["../LeagueCricketBoss_SP_v2.2.html", "LeagueCricketBoss_SP_v2.2.DEPLOY.html"];
if (process.argv.includes("--check")) {
  const same = targets.every(t => read(t) === out);
  console.log(same ? "published single-player file matches the source" : "published single-player file does NOT match sp/ - run: node sp/build.js");
  process.exit(same ? 0 : 1);
}
targets.forEach(t => fs.writeFileSync(at(t), out));
console.log("built", read("BUILD.txt").trim(), Math.round(out.length / 1024) + " KB");
