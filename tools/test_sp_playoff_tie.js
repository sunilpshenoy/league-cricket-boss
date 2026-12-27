// Single player: a tied playoff must always produce a winner (the higher league
// finisher), and brackets already saved without one must be repaired.
const fs = require("fs"), path = require("path");
const src = fs.readFileSync(process.argv[2] || path.join(__dirname, "../LeagueCricketBoss_SP_v2.2.html"), "utf8");
let bad = 0; const ok = (c, t, x = "") => { if (!c) bad++; console.log((c ? "ok    " : "WRONG ") + t, c ? "" : JSON.stringify(x)) };
const i = src.indexOf("function lcbSettle("), e = src.indexOf("return[q,stage]}", i);
if (i < 0) { ok(false, "no rule for tied playoffs"); process.exit(1) }
const settle = new Function(src.slice(i, e + 16) + ";return lcbSettle")();
const O = ["A", "B", "C", "D"], nm = x => x, m = (t1 = null, t2 = null, winner = null, result = null) => ({ t1, t2, winner, result });
const go = (p, s) => settle(p, s, O, nm), tie = "Match tied", N = null;
const w = q => [q.qf1.winner, q.eli.winner, q.qf2.t1, q.qf2.t2, q.qf2.winner, q.final.t1, q.final.t2, q.final.winner].join();
const chk = (t, p, s, want, stage) => { const [q, x] = go(p, s); ok(w(q) === want && x === stage, t, [w(q), x]); const [r, y] = go(q, x); ok(w(r) === want && y === stage, "   and stays settled", [w(r), y]) };
chk("untouched: nothing played", { qf1: m("A", "B"), eli: m("C", "D"), qf2: m(), final: m() }, "QF1", [N, N, N, N, N, N, N, N].join(), "QF1");
const full = { qf1: m("A", "B", "B", "x"), eli: m("C", "D", "D", "x"), qf2: m("A", "D", "D", "x"), final: m("B", "D", "D", "x") };
const [same, st] = go(full, "DONE"); ok(JSON.stringify(same) === JSON.stringify(full) && st === "DONE", "a normal finished bracket is not changed", same);
chk("Qualifier 1 tied", { qf1: m("A", "B", N, tie), eli: m("C", "D"), qf2: m(), final: m() }, "ELI", ["A", N, N, N, N, N, N, N].join(), "ELI");
chk("saved stuck after a tied Eliminator", { qf1: m("A", "B", "B", "x"), eli: m("C", "D", N, tie), qf2: m("A", N), final: m() }, "QF2", ["B", "C", "A", "C", N, N, N, N].join(), "QF2");
chk("saved stuck after a tied Qualifier 2", { qf1: m("A", "B", "B", "x"), eli: m("C", "D", "D", "x"), qf2: m("A", "D", N, tie), final: m("B", N) }, "FINAL", ["B", "D", "A", "D", "A", "B", "A", N].join(), "FINAL");
chk("saved stuck after a tied Final", { ...full, final: m("B", "D", N, tie) }, "DONE", ["B", "D", "A", "D", "D", "B", "D", "B"].join(), "DONE");
chk("saved stuck after a tied Qualifier 1: the right team gets the second chance", { qf1: m("A", "B", N, tie), eli: m("C", "D", "C", "x"), qf2: m("A", "C", "C", "x"), final: m(N, "C") }, "FINAL", ["A", "C", "B", "C", N, N, N, N].join(), "QF2");
ok(src.includes("lcbWin(V,X,Cy(V,X,M[V].ground))") && src.includes("X=lcbWin(z.t1id,z.t2id,X),ce(X.winner,X.result),B(X)"), "simulated and played playoffs both use the rule");
process.exit(bad ? 1 : 0);
