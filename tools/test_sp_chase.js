// Single player: a chase must stop the moment the target is reached.
// Runs the real over-by-over code from the published page with scripted balls.
const fs = require("fs"), path = require("path");
const src = fs.readFileSync(process.argv[2] || path.join(__dirname, "../LeagueCricketBoss_SP_v2.2.html"), "utf8");
const cut = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i); if (i < 0 || j < 0) throw new Error("not found: " + a); return src.slice(i, j) };
const code = cut("function Ey(", "function fr(") + cut("function fr(", "function Cy(");
let bad = 0; const ok = (c, t) => { if (!c) bad++; console.log((c ? "ok    " : "WRONG ") + t) };
const side = n => Array.from({ length: 11 }, (_, i) => ({ name: n + i }));
const chase = (balls, target) => { let i = 0; const zy = () => { const r = balls[i++ % balls.length]; return r === "W" ? { r, runs: 0 } : { r: String(r), runs: r } };
  return new Function("zy", "wo", "rd", code + ";return fr")(zy, x => x, (x, u, n) => x[n % 2])(side("a"), side("b"), 2, null, target) };
const n = x => x.overHistory.reduce((s, o) => s + o.balls.length, 0);
let r = chase([1], 7); ok(r.total === 7 && n(r) === 7, `singles, target 7: finished ${r.total} after ${n(r)} balls (want 7 after 7)`);
r = chase([1], 6); ok(r.total === 6 && r.overs === 1, `target reached on the last ball of an over: ${r.total} in ${r.overs} over (want 6 in 1)`);
r = chase([4], 6); ok(r.total === 8 && n(r) === 2, `fours, target 6: ${r.total} after ${n(r)} balls (want 8 after 2)`);
r = chase([1, 0, 0, 0, 0, 0], 21); ok(r.total === 20 && n(r) === 120, `one short of the target is a full 20 overs: ${r.total} after ${n(r)} balls`);
r = chase([1], null); ok(r.total === 120 && n(r) === 120, "the first innings is unaffected");
ok(/fr\([^;]*?,2,j,ge\.total\+1,/.test(src) && /fr\([^;]*?,2,u,f\.total\+1\)/.test(src) && /x\(b,p,2,O\.total\+1,/.test(src), "all three ways of starting a chase set the target to score + 1");
ok(!/target!==null&&[^;,)}]*[^=]>S\.target/.test(src) && !/ae!==null&&fa>ae/.test(src), "over-by-over and ball-by-ball play both stop at the target");
process.exit(bad ? 1 : 0);
