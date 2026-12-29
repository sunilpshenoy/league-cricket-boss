// Single player: a chase must stop the moment the target is reached.
// Runs the real over-by-over code from the published page with scripted balls.
const fs = require("fs"), path = require("path");
const src = require("./sp_code.js").read(process.argv[2]);
const cut = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i); if (i < 0 || j < 0) throw new Error("not found: " + a); return src.slice(i, j) };
const code = "var OVERS=7,FACES=15,aiIntent=()=>0;" + cut("function Ey(", "function fr(") + cut("function fr(", "function Cy(");
let bad = 0; const ok = (c, t) => { if (!c) bad++; console.log((c ? "ok    " : "WRONG ") + t) };
const side = n => Array.from({ length: 11 }, (_, i) => ({ name: n + i }));
const chase = (balls, target) => { let i = 0; const zy = () => { const r = balls[i++ % balls.length]; return r === "W" ? { r, runs: 0 } : { r: String(r), runs: r } };
  return new Function("zy", "wo", "rd", code + ";return fr")(zy, x => x, (x, u, n) => x[n % 2])(side("a"), side("b"), 2, null, target) };
const n = x => x.overHistory.reduce((s, o) => s + o.balls.length, 0);
let r = chase([1], 7); ok(r.total === 7 && n(r) === 7, `singles, target 7: finished ${r.total} after ${n(r)} balls (want 7 after 7)`);
r = chase([1], 6); ok(r.total === 6 && r.overs === 1, `target reached on the last ball of an over: ${r.total} in ${r.overs} over (want 6 in 1)`);
r = chase([4], 6); ok(r.total === 8 && n(r) === 2, `fours, target 6: ${r.total} after ${n(r)} balls (want 8 after 2)`);
r = chase([1, 0, 0, 0, 0, 0], 8); ok(r.total === 7 && n(r) === 42, `one short of the target is a full 7 overs: ${r.total} after ${n(r)} balls`);
r = chase([1], null); ok(r.total === 42 && n(r) === 42, "the first innings is unaffected");
const faced = x => { const f = {}; x.overHistory.forEach(o => o.balls.forEach(b => f[b.batter] = (f[b.batter] || 0) + 1)); return f };
r = chase([0], null); const f = faced(r); ok(Object.values(f).join() === "15,15,12" || Math.max(...Object.values(f)) <= 15 && r.wickets === 0, `nobody bats past 15 balls, and it is not a wicket: ${Object.values(f)}`);
r = chase(["W"], null); ok(r.wickets === 10 && n(r) === 10, "ten wickets still end an innings");
r = chase([0, "W", "W", 0, 0, 0], null); ok(Math.max(...Object.values(faced(r))) <= 15, "nor with wickets falling around him");
ok(/fr\([^;]*?,2,j,ge\.total\+1,/.test(src) && /fr\([^;]*?,2,u,f\.total\+1\)/.test(src) && /x\(b,p,2,O\.total\+1,/.test(src), "all three ways of starting a chase set the target to score + 1");
ok(!/target!==null&&[^;,)}]*[^=]>S\.target/.test(src) && !/ae!==null&&fa>ae/.test(src), "over-by-over and ball-by-ball play both stop at the target");
ok(/dew\?\.85:1/.test(src) && !/dew&&!v\?0/.test(src), "wickets can fall at every ground, dew or not");
process.exit(bad ? 1 : 0);
