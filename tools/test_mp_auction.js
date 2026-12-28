// Multiplayer auction rules: who can still act, when a player is sold, and what
// the computer teams pay. Runs the published page's own code.
const fs = require("fs"), path = require("path"), { Q } = require("./load_engine.js");
const src = fs.readFileSync(process.argv[2] || path.join(__dirname, "../LeagueCricketBoss_MP_v1.5.html"), "utf8");
let bad = 0; const ok = (c, t, x = "") => { if (!c) bad++; console.log((c ? "ok    " : "WRONG ") + t, c ? "" : JSON.stringify(x)) };
const a = src.indexOf("// === AUCTION RULES"), z = src.indexOf("// === END AUCTION RULES");
if (a < 0) { ok(false, "Pass does nothing in this version"); process.exit(1) }
const cut = (from, to) => { const i = src.indexOf(from); return src.slice(i, src.indexOf(to, i)) };
const G = new Function("mt", "Za", cut("function Ct(t)", "// Invite links") + cut("function Ka(t)", "function Em(") + cut("var Mm = {", "// === AUCTION RULES") + src.slice(a, z) + ";return{LOT_MS,lotState,settleAI,aiMax,aiKeen,nextBid,Vl,unsold,shareOut,squadsFrom,sellLot,completeRest,withReserves,runners,pauseLot,resumeLot}")(Object.keys(Q), 120);
const star = { name: "x", bat: 90, bowl: 10, price: 16, baseP: 2 }, cheap = { name: "y", bat: 50, bowl: 10, price: .3, baseP: .2 };
const H = ["MUM", "CHN"], on = () => false, S = {}, lot = o => ({ idx: 0, bid: 2, bidder: null, bidAt: 1000, ...o }), st = (o, now = 1000, p = star, sq = S, away = on) => G.lotState(lot(o), p, H, sq, away, now);
ok(G.LOT_MS === 120000 && st({}).wait === 120000, "two minutes to decide");
ok(st({}, 61000).wait === 60000, "one minute left after one minute");
ok(st({ passed: { MUM: true } }).wait === 120000, "one coach passing does not rush the other");
let r = st({ passed: { MUM: true, CHN: true } }); ok(r.wait < 1000 && r.settle, "both pass: settled at once", r);
r = st({ bidder: "MUM", bid: 14.5, passed: { CHN: true } }); ok(r.wait < 1000 && !r.settle, "last coach standing gets the player at once", r);
r = st({ bidder: "MUM", bid: 3, passed: { CHN: true } }); ok(r.wait === 120000, "but not while a computer team would still bid", r);
r = st({ bidder: "MUM", bid: 14.5 }, 1000, star, { CHN: { purse: 5 } }); ok(r.wait < 1000, "a coach who cannot afford it holds nobody up", r);
r = st({ passed: { MUM: true } }, 1000, star, S, t => t === "CHN"); ok(r.wait === 12000, "an offline coach gets a short wait only", r);
r = G.lotState(lot({ passed: { MUM: true } }), star, H, S, t => t === "CHN", 1000, () => -20000); ok(r.wait < 1000 && r.settle, "a coach away for longer holds up nobody", r);
let hi = 0, wrong = 0; for (let i = 0; i < 2000; i++) { const x = G.settleAI(lot({}), star, Object.keys(Q).filter(t => !H.includes(t)), S); if (!x.bidder || H.includes(x.bidder) || x.bid > G.aiMax(x.bidder, star, S[x.bidder]) || x.bid > 120) wrong++; if (G.aiKeen(x, star, Object.keys(Q).filter(t => !H.includes(t)), S).length) wrong++; hi = Math.max(hi, x.bid) }
ok(!wrong && hi > 2, "computer teams never exceed their limit and stop only when nobody wants more", [wrong, hi]);
const u = G.settleAI(lot({ bid: .2 }), cheap, Object.keys(Q).filter(t => !H.includes(t)), S); ok(u.bidder === null, "a player nobody wants goes unsold", u);
const all = Object.values(Q).flatMap(t => t.players), AI = Object.keys(Q).filter(t => !H.includes(t));
ok(new Set(all.map(p => p.name)).size === all.length, "no player is listed twice");
ok(Object.values(Q).every(t => t.players.length >= 18), "every club still lists at least 18");
const pool = all.map(p => ({ ...p, baseP: G.Vl(p) }));
ok(G.unsold({ pool: [star, star, cheap], idx: 3, log: [{ name: "y" }] }).length === 1, "an older auction with a double entry hands it out once");
ok(G.unsold({ pool: [star, cheap], idx: 1, log: [] }).length === 1, "players still to come are not counted as unsold");
let off = 0; for (let i = 0; i < 300; i++) {
  const left = pool.filter(() => Math.random() < i / 300), start = {}; // from nothing unsold to nearly everyone
  pool.filter(p => !left.includes(p)).forEach(p => { const t = AI[Math.floor(Math.random() * 8)], q = start[t] = start[t] || { players: [], purse: 40 }; q.players.push({ ...p, paid: 0 }) });
  const before = JSON.stringify(start), o = G.shareOut(left, AI, start), got = Object.values(o.squads).flatMap(q => q.players);
  if (got.length !== pool.length || new Set(got.map(p => p.name)).size !== pool.length || o.log.length !== left.length || JSON.stringify(start) !== before) off++;
  if (Object.keys(o.squads).some(t => H.includes(t)) || Object.values(o.squads).some(q => !(q.purse >= 0))) off++;
  for (const t of AI) { const was = start[t] ? start[t].purse : 120, paid = o.log.filter(l => l.team === t).reduce((n, l) => n + l.price, 0); if (Math.abs(was - paid - o.squads[t].purse) > .06 * (1 + o.log.length)) off++ }
}
ok(!off, "unsold players all go to computer teams, once each, and nobody overspends", off);
const e = G.shareOut(pool, AI, {}).squads, n = Object.values(e).map(q => q.players.length);
ok(Math.max(...n) - Math.min(...n) <= 2 && Object.values(e).every(q => q.players.some(p => /^WK/.test(p.role)) && q.players.filter(p => p.role === "BOWL" || p.bowl >= 55).length >= 5), "shared evenly, each team with a keeper and bowlers", n);
ok(!G.shareOut(pool, [], {}).log.length, "ten coaches and no computer team: nothing breaks");
// whole auctions: a random part is played, then Auto-Complete, then the share-out
let broke = 0, uneven = 0; for (let i = 0; i < 200; i++) {
  let a = { idx: 0, bid: pool[0].baseP, pool, bidAt: 1 }; const stop = Math.floor(Math.random() * 186);
  while (a.idx < stop) { const m = Math.random(), p = pool[a.idx], sq = G.squadsFrom(a); a = m < .3 && sq.MUM.purse > 3 ? G.sellLot({ ...a, bid: G.nextBid(a, p), bidder: "MUM" }, p, false, AI) : G.sellLot(a, p, true, AI) }
  const passer = { MUM: true }, block = pool[a.idx]; a = a.idx < pool.length ? G.completeRest({ ...a, passed: passer }) : a;
  if (block && (a.log || []).find(x => x.name === block.name).team === "MUM") broke++;
  a = { ...a, log: [...(a.log || []), ...G.shareOut(G.unsold(a), AI, G.squadsFrom(a)).log] };
  const again = G.shareOut(G.unsold(a), AI, G.squadsFrom(a)).log.length, sq = G.withReserves(G.squadsFrom(a)), real = Object.values(sq).flatMap(q => q.players).filter(p => !/Reserve/.test(p.name));
  if (again || real.length !== pool.length || new Set(real.map(p => p.name)).size !== pool.length || real.some(p => !p.role) || Object.values(sq).some(q => q.purse < 0 || q.players.length < 18)) broke++;
}
ok(!broke, `200 whole auctions: ${pool.length} players, one team each, no overspending, squads of 18 or more`, broke);
ok(G.runners("CHN", ["MUM", "CHN", "DEL"], on).join() === "CHN,MUM,DEL", "the host's phone runs the auction");
ok(G.runners("CHN", ["MUM", "CHN", "DEL"], t => t === "CHN").join() === "MUM,DEL,CHN", "the next coach's phone takes over when the host is away");
{
  const now = Date.now(), run = { idx: 0, bid: 2, bidder: "MUM", bidAt: now - 5e4, pool: [star], passed: { CHN: true } }, p = G.pauseLot(run, "CHN"), later = { ...p, paused: { ...p.paused, at: p.paused.at - 3e5 } }, r = G.resumeLot(later);
  ok(p.paused.by === "CHN" && p.bid === 2 && p.bidder === "MUM", "a pause keeps the bid and the leader");
  ok(Math.abs((Date.now() - r.bidAt) - (5e4 - 3e5 < 0 ? 5e4 - 3e5 : 0)) < 50 && !r.paused, "resuming gives back exactly the paused time", Date.now() - r.bidAt);
  ok(!G.pauseLot(p, "MUM") && !G.resumeLot(run) && !G.pauseLot({ ...run, done: true }, "MUM") && !G.pauseLot({ ...run, idx: 1 }, "MUM"), "a second pause, or one with nobody on the block, changes nothing");
}
process.exit(bad ? 1 : 0);
