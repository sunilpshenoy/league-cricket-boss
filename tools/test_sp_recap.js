// Single player: the recap before a new auction must describe the season that
// just ended, so the final table is kept before the new season wipes it.
const fs = require("fs"), path = require("path");
const src = fs.readFileSync(process.argv[2] || path.join(__dirname, "../LeagueCricketBoss_SP_v2.2.html"), "utf8");
let bad = 0; const ok = (c, t) => { if (!c) bad++; console.log((c ? "ok    " : "WRONG ") + t) };
const keep = src.indexOf("setLcbPrev({table:A,champion:Ee?.champion,finalist:Ee?.finalist})"), wipe = src.indexOf("nn(ee),w(So())");
ok(keep > 0 && keep < wipe && wipe - keep < 80, "last season's table, champion and finalist are kept just before the wipe");
ok(/lastTable:fe>1&&lcbPrev\?\.table\|\|null,lastChampion:fe>1&&lcbPrev\?\.champion\|\|null,lastFinalist:fe>1&&lcbPrev\?\.finalist\|\|null/.test(src), "the recap reads the kept copy, not the new empty table");
process.exit(bad ? 1 : 0);
