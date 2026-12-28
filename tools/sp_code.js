// The published single-player page with the spaces between code removed, so the
// tests can look for a piece of code however it is laid out.
const fs = require("fs"), path = require("path");
const word = c => /[\w$]/.test(c || "");
function squeeze(s) {
  let o = "", i = 0; const last = () => o[o.length - 1];
  const quoted = q => { let j = i + 1; while (s[j] !== q) j += s[j] === "\\" ? 2 : 1; o += s.slice(i, j + 1); i = j + 1 };
  const code = until => {
    let depth = 0;
    while (i < s.length) {
      const c = s[i];
      if (until && c === "}" && !depth) return;
      if (c === "{") depth++; if (c === "}") depth--;
      if (c === '"' || c === "'") quoted(c);
      else if (c === "`") { o += c; i++; while (s[i] !== "`") { if (s[i] === "\\") { o += s.slice(i, i + 2); i += 2 } else if (s[i] === "$" && s[i + 1] === "{") { o += "${"; i += 2; code(true); o += "}"; i++ } else o += s[i++] } o += "`"; i++ }
      else if (c === "/" && s[i + 1] === "/") { while (i < s.length && s[i] !== "\n") i++ }
      else if (c === "/" && s[i + 1] === "*") { i = s.indexOf("*/", i) + 2 }
      else if (c === "/" && (/[(,=:[!&|?{};+\n]/.test(last()) || /return$/.test(o))) { let j = i + 1, set = false; while (s[j] !== "/" || set) { if (s[j] === "\\") j++; else if (s[j] === "[") set = true; else if (s[j] === "]") set = false; j++ } o += s.slice(i, j + 1); i = j + 1 }
      else if (/\s/.test(c)) { while (/\s/.test(s[i] || "")) i++; if (word(last()) && word(s[i]) || "+-".includes(last() || "x") && last() === s[i]) o += " " }
      else { o += c; i++ }
    }
  };
  code(false); return o
}
exports.read = file => { const h = fs.readFileSync(file || path.join(__dirname, "../LeagueCricketBoss_SP_v2.2.html"), "utf8"), at = h.lastIndexOf("\n  <script>\n") + 12; return squeeze(h.slice(at, h.lastIndexOf("</script>"))) };
