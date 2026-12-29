// Whoever has bowled, there is always somebody allowed to bowl the next over.
const { read } = require("./sp_code.js"), src = read(process.argv[2]);
const cut = n => { const i = src.indexOf("function " + n + "("); if (i < 0) return ""; let d = 0, j = src.indexOf("{", i); for (let k = j;; k++) { if (src[k] === "{") d++; if (src[k] === "}" && !--d) return src.slice(i, k + 1) } };
const fresh = cut("bowlChoices"), G = new Function(cut("sd") + cut("oversLeft") + "var OVERS=7;" + fresh + ";return " + (fresh ? "bowlChoices" : "(x,o,l)=>sd(x,o).filter(p=>p.name!==l)"))();
let few = 0, empty = 0, twice = 0, over = 0, n = 0;
for (let g = 0; g < 4000; g++) {
  const k = g % 10, xi = Array.from({ length: 11 }, (_, i) => ({ name: "p" + i, role: i < k ? "BOWL" : "BAT", bowl: i < k ? 60 + i : 10 })), overs = {}; let last;
  for (let o = 0; o < 7; o++) {
    const c = G(xi, overs, last); n++;
    if (!c.length) { empty++; break } if (!o && c.length !== 11) few++;
    const b = c[g % 3 ? Math.floor(Math.random() * c.length) : 0]; if (b.name === last) twice++; overs[b.name] = (overs[b.name] || 0) + 1; if (overs[b.name] > 2 || Object.values(overs).filter(x => x > 1).length > 2) over++; last = b.name
  }
}
console.log(empty ? `WRONG in ${empty} of 4000 innings nobody could bowl and the match froze` : "ok    4000 innings: somebody can always bowl the next over");
console.log(twice || over ? "WRONG " + [twice, over] : "ok    nobody bowls two in a row or more than 2 overs, and only two bowl 2"); console.log(few ? "WRONG some players were not offered" : "ok    any of the eleven can bowl"); process.exit(few || empty || twice || over ? 1 : 0);
