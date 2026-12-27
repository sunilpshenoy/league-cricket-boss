// Single player: Champions League results must count, and only there.
// (Full playthroughs: tools/e2e/sp-champions-league.js)
const fs = require("fs"), path = require("path");
const src = fs.readFileSync(process.argv[2] || path.join(__dirname, "../LeagueCricketBoss_SP_v2.2.html"), "utf8");
let bad = 0; const ok = (c, t, x = "") => { if (!c) bad++; console.log((c ? "ok    " : "WRONG ") + t, c ? "" : JSON.stringify(x)) };
const a = src.indexOf("function lcbVisitor("), z = src.indexOf("function mv({", a);
if (a < 0) { ok(false, "played Champions League matches are not handled"); process.exit(1) }
const { V, H, K } = new Function('var cr={A:["IPL_CHAMP","DVI","TKR","RJW"],B:["SCO","SEC","PZA","MINY"]};' + src.slice(a, z) + ";return{V:lcbVisitor,H:lcbGroupHigher,K:lcbKnockout}")();
ok(V({ coach: "Adam Vogess", players: [1] }, "SCO").coach.name === "Adam Vogess", "a visiting coach has a name the match screen can show");
const w = (t1, t2, winner) => ({ t1, t2, winner, result: "x" });
const res = { A: { a: w("IPL_CHAMP", "DVI", "IPL_CHAMP"), b: w("IPL_CHAMP", "TKR", null) }, B: { a: w("SCO", "SEC", "SEC"), b: w("SEC", "PZA", "SEC") } };
ok(H("MUM", "SCO", res, "MUM") === "MUM" && H("SCO", "MUM", res, "MUM") === "MUM", "a tied knockout goes to the higher group finisher");
ok(H("MUM", "SEC", res, "MUM") === "SEC", "both won their group: more points goes through", H("MUM", "SEC", res, "MUM"));
const e = w(null, null, null); let b = K({ sf1: e, sf2: e, final: e }, "sf1", w("MUM", "SEC", "MUM")); ok(!b.final.t1, "no final after one semi-final");
b = K(b, "sf2", w("SCO", "DVI", "DVI")); ok(b.final.t1 === "MUM" && b.final.t2 === "DVI", "the final is set after both");
b = K(b, "final", w("MUM", "DVI", "MUM")); ok(b.final.winner === "MUM", "the final keeps its result");
ok(src.includes('g!=="final"&&H&&$&&(C.final={'), "simulating the final keeps its result");
ok(src.includes('Ze?.id==="IPL_CHAMP"?i:Ze?.id'), "my team enters the semi-finals as itself, with its players");
ok(src.includes("if(R.clMatch)return lcbFinishCL(S);") && src.includes('R.clMatch?lcbLeaveCL():t("season")'), "finishing or leaving a match returns to the tournament");
ok(src.includes('e==="clbriefing"||e==="clgroup"||e==="clbracket")&&i&&d)') && src.includes("Wl,Se,F]"), "the tournament saves itself after every result");
ok(src.includes("S.clScreen&&S.clTeams&&S.clBracket?S.clScreen:"), "a saved tournament is reopened where it was left");
process.exit(bad ? 1 : 0);
