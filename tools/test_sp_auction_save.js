// Single player: a saved auction must carry the whole career. Without it,
// resuming a Season 2 or 3 auction after a reload reset the career to Season 1.
// (Full reload playthroughs: tools/e2e/sp-auction-reload.js)
const fs = require("fs"), path = require("path");
const src = fs.readFileSync(process.argv[2] || path.join(__dirname, "../LeagueCricketBoss_SP_v2.2.html"), "utf8");
let bad = 0; const ok = (t, ...need) => { const c = need.every(x => src.includes(x)); if (!c) bad++; console.log((c ? "ok    " : "WRONG ") + t) };
ok("each auction save includes the career", "by({career:lcbCareer&&lcbCareer(),playerTeamId:e,", "lcbCareer:()=>({...Nn(),prev:lcbPrev})");
ok("the auction saves itself at every player and at the end", "q.idx=N,X();", "X(),fe(!1),R(!0)");
ok("continuing an auction puts the career back", "if(S.career&&!_l(S.career))return;setLcbPrev(S.career?.prev||null)");
ok("an old Season 2+ save is refused rather than resetting the career", "if(!S.career&&Object.values(S.teams||{}).some(U=>(U.retained||[]).length)){window.alert(");
ok("the auction save is kept until the season has started", "X1(h.current.teams),t()", '(n==="auction"||fe>1)&&(cv(),Ie(!1)),t("season")');
if (/[^a-zA-Z]setMsg\(/.test(src)) { bad++; console.log("WRONG the Save button calls something that does not exist") } else console.log("ok    the Save button can show its confirmation");
process.exit(bad ? 1 : 0);
