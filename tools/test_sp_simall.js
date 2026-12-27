// Single player, Champions League: "Sim All" saves 12 results in one go. Every
// one must survive, though each save is made from the same older snapshot.
const fs = require("fs"), path = require("path");
const src = fs.readFileSync(process.argv[2] || path.join(__dirname, "../LeagueCricketBoss_SP_v2.2.html"), "utf8");
const m = src.match(/onUpdateResults:(\(S,U\)=>G\(.*?\)),onPlayMatch:/);
let bad = 0; const ok = (c, t) => { if (!c) bad++; console.log((c ? "ok    " : "WRONG ") + t) };
let state = { A: { mine: { winner: "me" } }, B: {} }; const old = state;
const save = new Function("G", "return " + m[1])(f => { state = f(state) });
for (const g of ["A", "B"]) for (let i = 0; i < 6; i++) if (g === "B" || i) save(g, { ...old[g], ["m" + i]: { winner: "x" } });
const n = Object.keys(state.A).length + Object.keys(state.B).length;
ok(n === 12, `one tap of Sim All keeps ${n} of 12 results`);
ok(state.A.mine.winner === "me", "a match you already played keeps its result");
ok(/BUILD \d{4}-\d\d-\d\d-[A-Z] /.test(src), "the start screen shows a build marker");
process.exit(bad ? 1 : 0);
