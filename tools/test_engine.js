// Checks the real match engine (mp/src/20-engine.js) over many whole matches.
const { ENG: E, Q, mt } = require("./load_engine");
let seed = 7; const rng = () => { seed = seed * 48271 % 2147483647; return seed / 2147483647 };
let bad = 0; const ok = (c, t) => { if (!c) bad++; console.log((c ? "ok    " : "WRONG ") + t) };
const all = mt.flatMap(t => Q[t].players), sum = (o, k) => Object.values(o || {}).reduce((s, x) => s + (x[k] || 0), 0);
ok(all.every(p => !/[.#$\/\[\]]/.test(p.name)), `none of ${all.length} player names contains a character Firebase refuses`);
const side = t => { const p = E.pickXI(Q[t].players); return E.buildSide(Q[t].players, p.order, p.impact) };
ok(mt.every(t => { const x = side(t).xi; return new Set(x.map(p => p.name)).size === 11 && x.some(E.isWK) && x.filter(E.canBowl).length >= 5 }), "automatic elevens: 11 different players, a keeper, five bowlers");
const N = 1500, F = [], w = { over: 0, sums: 0, legal: 0, result: 0, done: 0 }; let chases = 0, table = {};
for (let i = 0; i < N; i++) {
  const a = mt[i % 10], b = mt[(i + 1 + i % 9) % 10], m = E.simulate({ ...E.newMatch("m", a, b, rng), knockout: i % 5 === 0 }, side, rng);
  if (m.phase !== "done") { w.done++; continue }
  const A = E.total(m.inn1), B = E.total(m.inn2), chase = m.battingTeam;
  F.push(A);
  if (B > A + 6) w.over++;
  if (B > A ? m.winner !== chase || !/wicket/.test(m.result) : A > B ? m.winner !== m.bowlingTeam || !/run/.test(m.result) : m.winner !== (m.knockout ? m.home : "TIE")) w.result++;
  if (m.winner === chase) chases++;
  for (const n of [m.inn1, m.inn2]) {
    if (sum(n.bat, "r") !== E.total(n) || sum(n.bat, "b") !== E.balls(n) || sum(n.bowl, "b") !== E.balls(n) || sum(n.bowl, "w") !== E.wkts(n)) w.sums++;
    if (Object.values(n.bowl).some(x => x.b > 24) || E.balls(n) > 120 || E.wkts(n) > 10) w.legal++;
  }
  if (i < 70) table[i] = { home: a, away: b, result: m.result, winner: m.winner, score: E.record(m).score };
}
ok(!w.done, `${N} matches all finished`);
ok(!w.over, "every chase stops as soon as the target is passed");
ok(!w.result, "winner and wording are right (wickets / runs / tie / knockout tie)");
ok(!w.sums, "batting and bowling figures add up to the score in every innings");
ok(!w.legal, "never over 4 overs a bowler, 20 overs or 10 wickets");
F.sort((x, y) => x - y); const med = F[N >> 1];
ok(med > 135 && med < 165, `typical first innings ${med}`);
ok(chases / N > .42 && chases / N < .58, `chasing side wins ${Math.round(100 * chases / N)}%`);
const m = E.newMatch("x", "MUM", "CHN", rng); E.toss(m, true); m.sides = { MUM: side("MUM"), CHN: side("CHN") };
ok(["battingDecision", "bowlerChoice", "bowlerDelivery"].every(k => { const c = { ...JSON.parse(JSON.stringify(m)), battingDecision: "balanced", bowlerChoice: side(m.bowlingTeam).xi[9].name, bowlerDelivery: "seam_up" }; c[k] = null; return !E.ball(c, rng) }), "a ball is never bowled until both sides have decided");
const T = E.table({ a: { home: "MUM", away: "CHN", result: "x", winner: "MUM", score: { MUM: { r: 160, q: 120 }, CHN: { r: 100, q: 120 } } }, b: { home: "CHN", away: "MUM", result: "t", winner: "TIE", score: { MUM: { r: 100, q: 120 }, CHN: { r: 100, q: 120 } } } }, mt);
ok(T[0].id === "MUM" && T[0].pts === 3 && T[0].nrr === 1.5 && T.find(x => x.id === "CHN").nrr === -1.5, "points and net run rate match a hand-worked example");
ok(E.table(table, mt).reduce((s, x) => s + x.pts, 0) === 140, "70 matches always share out 140 points");
const br = E.bracket({ seeds: ["A", "B", "C", "D"], res: { qf1: { winner: "B" }, eli: { winner: "D" }, qf2: { winner: "A" } } });
ok(br.qf2.t1 === "A" && br.qf2.t2 === "D" && [br.final.t1, br.final.t2].join() === "A,B", "playoff bracket sends the right teams through");
process.exit(bad ? 1 : 0);
