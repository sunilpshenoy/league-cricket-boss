// Multiplayer auction rules: who can still act, when a player is sold, and what
// the computer teams pay. Runs the published page's own code.
const fs = require("fs"), path = require("path"), { Q } = require("./load_engine.js");
const src = fs.readFileSync(process.argv[2] || path.join(__dirname, "../LeagueCricketBoss_MP_v1.5.html"), "utf8");
let bad = 0; const ok = (c, t, x = "") => { if (!c) bad++; console.log((c ? "ok    " : "WRONG ") + t, c ? "" : JSON.stringify(x)) };
const a = src.indexOf("// === AUCTION RULES"), z = src.indexOf("// === END AUCTION RULES");
if (a < 0) { ok(false, "Pass does nothing in this version"); process.exit(1) }
const cut = (from, to) => { const i = src.indexOf(from); return src.slice(i, src.indexOf(to, i)) };
const G = new Function("mt", "Za", cut("function Ct(t)", "// Invite links") + cut("function Ka(t)", "function Em(") + cut("var Mm = {", "// === AUCTION RULES") + src.slice(a, z) + ";return{LOT_MS,lotState,settleAI,aiMax,aiKeen,nextBid,Vl}")(Object.keys(Q), 120);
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
let hi = 0, wrong = 0; for (let i = 0; i < 2000; i++) { const x = G.settleAI(lot({}), star, Object.keys(Q).filter(t => !H.includes(t)), S); if (!x.bidder || H.includes(x.bidder) || x.bid > G.aiMax(x.bidder, star, S[x.bidder]) || x.bid > 120) wrong++; if (G.aiKeen(x, star, Object.keys(Q).filter(t => !H.includes(t)), S).length) wrong++; hi = Math.max(hi, x.bid) }
ok(!wrong && hi > 2, "computer teams never exceed their limit and stop only when nobody wants more", [wrong, hi]);
const u = G.settleAI(lot({ bid: .2 }), cheap, Object.keys(Q).filter(t => !H.includes(t)), S); ok(u.bidder === null, "a player nobody wants goes unsold", u);
process.exit(bad ? 1 : 0);
