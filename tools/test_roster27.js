// The 2027 player list: complete, playable, and used by whole auctions in both games.
const fs = require("fs"), path = require("path"), vm = require("vm"), at = f => path.join(__dirname, "..", f);
const { Q, EDITION27: E } = require("./load_engine.js");
let bad = 0; const ok = (c, t, x = "") => { console.log(c ? "ok   " : "WRONG", t, c ? "" : x); c || bad++ };
const T = Object.entries(E.teams), all = T.flatMap(([t, q]) => q.p.map(p => ({ t, name: p[0], role: p[1], bat: p[2], bowl: p[3], form: p[4], price: p[5] }))), names = all.map(p => p.name);
ok(T.map(x => x[0]).sort().join() === Object.keys(Q).sort().join(), "the same ten clubs");
ok(all.length === 249 && T.every(([, q]) => q.p.length >= 24 && q.p.length <= 25), "249 players, 24 or 25 a club", all.length);
ok(new Set(names).size === 249, "nobody is listed twice");
ok(!names.some(n => /[.#$/\[\]]/.test(n)), "no name contains a character Firebase refuses");
ok(all.every(p => /^(BAT|BOWL|AR|WK|WKB)$/.test(p.role) && [p.bat, p.bowl].every(x => x >= 5 && x <= 97) && p.form >= 0 && p.form <= 5 && p.price >= .3 && p.price <= 28), "every role, rating, form and price is in range");
ok(E.overseas.every(n => names.includes(n)) && E.spinners.every(n => names.includes(n)), "every overseas player and spinner is in the list");
ok(T.every(([, q]) => q.p.filter(p => E.overseas.includes(p[0])).length <= 8), "no club has more than 8 overseas players");
ok(T.every(([, q]) => q.p.some(p => p[0] === q.captain)), "every captain is in the squad");
ok(T.every(([, q]) => q.p.some(p => /WK/.test(p[1])) && q.p.filter(p => p[3] >= 55).length >= 6), "every club has a keeper and enough bowlers");

// Single player: the real auction rules, 60 whole auctions for each year.
const src = fs.readFileSync(at("sp/bundle.readable.js"), "utf8").replace("  // @ROSTER27@\n", () => fs.readFileSync(at("look/roster27.js"), "utf8"));
const cut = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i); if (i < 0 || j < 0) throw new Error("not found: " + a); return src.slice(i, j) };
const sp = vm.runInNewContext("(()=>{var " + cut("U1 = {\n", "  var gt = {") + cut("  var ca = 18,", "  function X1(e)") + ";return{M,useYear,or,Y1,K1,q1,dr,ua,nt,si,Et,Sn}})()", { console, Math, Object, Set, Array });
const personas = ["galacticos", "bargain", "needdriven", "balanced", "needdriven", "galacticos", "bargain", "balanced", "needdriven"];
[2026, 2027].forEach(y => {
  sp.useYear(y); sp.or();
  const pool = sp.Y1(); let min = 99, max = 0, wk = 99, bowl = 99, ov = 0, dup = 0, neg = 0, best = 0, good = 0;
  for (let g = 0; g < 60; g++) {
    const teams = Object.fromEntries(Object.keys(sp.M).map((t, i) => [t, { purse: sp.si, squad: [], persona: personas[i % 9] }]));
    let left = [];
    pool.forEach(p => {
      const b = sp.dr(p), z = Object.keys(teams).map(t => [t, sp.q1(teams[t], p)]).filter(x => x[1] >= b).sort((a, c) => c[1] - a[1]);
      if (!z.length) return left.push(p);
      const pay = sp.nt(Math.max(b, Math.min(z[0][1], sp.nt((z[1] ? z[1][1] : 0) + sp.ua(z[1] ? z[1][1] : 0))))), t = teams[z[0][0]];
      t.squad.push({ ...p, paid: pay }), t.purse = sp.nt(t.purse - pay)
    });
    left = sp.K1(teams, left, "MUM");
    Object.values(teams).forEach(t => { const e = sp.Et(t.squad); min = Math.min(min, t.squad.length), max = Math.max(max, t.squad.length), wk = Math.min(wk, e.wk), bowl = Math.min(bowl, e.bowl + e.ar), ov = Math.max(ov, e.ov), t.purse < 0 && neg++ });
    const got = Object.values(teams).flatMap(t => t.squad.map(p => p.name)); dup += got.length - new Set(got).size;
    good += left.filter(p => Math.max(p.bat, p.bowl) >= 78).length; best = Math.max(best, ...left.map(p => Math.max(p.bat, p.bowl)))
  }
  console.log(`      ${y}: ${pool.length} players; squads ${min}-${max}; ${(good / 60).toFixed(1)} players rated 78+ left over per auction, best ${best}`);
  ok(min >= 16 && max <= 20 && wk >= 1 && bowl >= 5 && ov <= 8 && !dup && !neg && good / 60 < 1, `single player ${y}: 60 auctions, every squad complete and legal`, JSON.stringify({ min, max, wk, bowl, ov, dup, neg }))
});
sp.useYear(2027); ok(sp.M.KOL.captain === E.teams.KOL.captain && sp.M.KOL.players.length === 25, "choosing 2027 changes squads and captains");
sp.useYear(undefined); ok(sp.M.KOL.captain === "Ajinkya Raahane" && sp.M.KOL.players[0].name === "Sunil Narayan", "a save with no year opens with the 2026 clubs");
process.exit(bad ? 1 : 0);
