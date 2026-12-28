// Auto-Complete from the very start must share the real players evenly.
// Runs the published page's own code.
const fs = require("fs"), path = require("path"), { Q } = require("./load_engine.js");
const src = fs.readFileSync(path.join(__dirname, "../LeagueCricketBoss_MP_v1.5.html"), "utf8");
const cut = (a, b) => { const i = src.indexOf(a); return src.slice(i, src.indexOf(b, i)) };
const G = new Function("mt", "Za", cut("function Ct(t)", "// Invite links") + cut("function Ka(t)", "function Em(") + cut("var Mm = {", "// === END AUCTION RULES") + ";return{completeRest,squadsFrom,Vl}")(Object.keys(Q), 120);
const pool = Object.values(Q).flatMap(t => t.players).map(p => ({ ...p, baseP: G.Vl(p) }));
const n = Object.entries(G.squadsFrom(G.completeRest({ idx: 0, bid: 1, pool }))).map(([t, q]) => [t, q.players.length]);
console.log(n.map(x => x.join(" ")).join(", "));
const c = n.map(x => x[1]);
if (Math.max(...c) - Math.min(...c) > 1 || c.reduce((a, b) => a + b) !== pool.length) { console.log("WRONG not even"); process.exit(1) }
