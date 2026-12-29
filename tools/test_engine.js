// Checks the real match engine (mp/src/20-engine.js) over many whole matches.
const { ENG: E, Q, mt } = require("./load_engine");
let seed = 7; const rng = () => { seed = seed * 48271 % 2147483647; return seed / 2147483647 };
let bad = 0; const ok = (c, t) => { if (!c) bad++; console.log((c ? "ok    " : "WRONG ") + t) };
const all = mt.flatMap(t => Q[t].players), sum = (o, k) => Object.values(o || {}).reduce((s, x) => s + (x[k] || 0), 0);
ok(all.every(p => !/[.#$\/\[\]]/.test(p.name)), `none of ${all.length} player names contains a character Firebase refuses`);
const side = t => { const p = E.pickXI(Q[t].players); return E.buildSide(Q[t].players, p.order) };
ok(mt.every(t => { const x = side(t).xi; return new Set(x.map(p => p.name)).size === 11 && x.some(E.isWK) && x.filter(E.canBowl).length >= 5 }), "automatic elevens: 11 different players, a keeper, five bowlers");
const N = 1500, F = [], w = { over: 0, sums: 0, legal: 0, result: 0, done: 0, faces: 0 }; let retired = 0, chases = 0, table = {};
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
    const bw = Object.values(n.bowl).map(x => x.b), bt = Object.values(n.bat);
    if (bw.some(b => b > 12) || bw.filter(b => b > 6).length > 2 || E.balls(n) > 42 || E.wkts(n) > 10) w.legal++;
    if (bt.some(x => x.b > 15 || x.ret && (x.b !== 15 || x.out))) w.faces++;
    retired += bt.filter(x => x.ret).length;
  }
  if (i < 70) table[i] = { home: a, away: b, result: m.result, winner: m.winner, score: E.record(m).score };
}
ok(!w.done, `${N} matches all finished`);
ok(!w.over, "every chase stops as soon as the target is passed");
ok(!w.result, "winner and wording are right (wickets / runs / tie / knockout tie)");
ok(!w.sums, "batting and bowling figures add up to the score in every innings");
ok(!w.legal, "7 overs a side; two bowlers at most bowl 2 overs, the rest 1");
ok(!w.faces && retired > N, `nobody bats past 15 balls, and retiring is not a wicket (${(retired / 2 / N).toFixed(1)} an innings)`);
F.sort((x, y) => x - y); const med = F[N >> 1];
ok(med > 58 && med < 76, `typical first innings ${med}`);
ok(chases / N > .42 && chases / N < .58, `chasing side wins ${Math.round(100 * chases / N)}%`);
const m = E.newMatch("x", "MUM", "CHN", rng); E.toss(m, true); m.sides = { MUM: side("MUM"), CHN: side("CHN") };
ok(["battingDecision", "bowlerChoice", "bowlerDelivery"].every(k => { const c = { ...JSON.parse(JSON.stringify(m)), battingDecision: "balanced", bowlerChoice: side(m.bowlingTeam).xi[9].name, bowlerDelivery: "seam_up" }; c[k] = null; return !E.ball(c, rng) }), "a ball is never bowled until both sides have decided");
const T = E.table({ a: { home: "MUM", away: "CHN", result: "x", winner: "MUM", score: { MUM: { r: 80, q: 42 }, CHN: { r: 59, q: 42 } } }, b: { home: "CHN", away: "MUM", result: "t", winner: "TIE", score: { MUM: { r: 100, q: 42 }, CHN: { r: 100, q: 42 } } } }, mt);
ok(T[0].id === "MUM" && T[0].pts === 3 && T[0].nrr === 1.5 && T.find(x => x.id === "CHN").nrr === -1.5, "points and net run rate match a hand-worked example");
ok(E.table(table, mt).reduce((s, x) => s + x.pts, 0) === 140, "70 matches always share out 140 points");
{ // every player in the eleven is offered the ball; a batter who retires mid-over is replaced on the spot
  const g = E.newMatch("r", "MUM", "CHN", rng); E.toss(g, true); g.sides = { MUM: side("MUM"), CHN: side("CHN") };
  ok(E.bowlers(g).length === 11, "any of the eleven can bowl");
  const used = []; while (!g.inn2) { if (!g.bowlerChoice) { const c = E.bowlers(g); if (!c.length) break; g.bowlerChoice = (c.find(p => !used.includes(p.name)) || c[0]).name; used.push(g.bowlerChoice) } g.battingDecision = "balanced"; g.bowlerDelivery = "seam_up"; E.ball(g, () => .999) }
  ok(new Set(used).size === 7, "seven different players can bowl an over each");
  const h = Object.entries(g.inn1.bat); ok(h.filter(x => x[1].ret).length === 2 && h.every(x => x[1].b <= 15) && !E.wkts(g.inn1) && E.balls(g.inn1) === 42, "42 balls without a wicket: two batters retire at 15");
  // a match begun before the change finishes under its own rules
  const o = E.newMatch("o", "MUM", "CHN", rng); E.toss(o, true); delete o.ov; const x = E.simulate(o, side, rng);
  ok(x.phase === "done" && E.balls(x.inn1) > 42 && E.balls(x.inn1) <= 120 && Object.values(x.inn1.bat).every(b => !b.ret), "a 20-over match already under way finishes as one");
}
const br = E.bracket({ seeds: ["A", "B", "C", "D"], res: { qf1: { winner: "B" }, eli: { winner: "D" }, qf2: { winner: "A" } } });
ok(br.qf2.t1 === "A" && br.qf2.t2 === "D" && [br.final.t1, br.final.t2].join() === "A,B", "playoff bracket sends the right teams through");
process.exit(bad ? 1 : 0);
