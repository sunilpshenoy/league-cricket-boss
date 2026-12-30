  // Multiplayer screens drawn in the new look. Drawings and sounds are in look/look.js.
  // Everything the auction screen shows. The bidding itself lives in _m().
  function AuctionView(P) {
    const { n, S, a, v, price, leader, nextPrice, canBid, leaderName, message, status, away, over, passed, host } = P, team = S.team;
    const [asking, ask] = R.useState(false), left = (n.pool || []).length - (n.idx || 0);
    const seen = R.useRef(null), total = (n.pool || []).length;
    R.useEffect(() => {
      const was = seen.current; seen.current = { idx: n.idx, name: S.name };
      if (!was || n.idx !== was.idx + 1) return;
      const sale = (n.log || []).filter(x => x.name === was.name).pop();
      LOOK.SND.hammer();
      if (sale && sale.team === a) { LOOK.boom("SOLD!", Q[a].color, "#FFC83D"); LOOK.SND.horn(); LOOK.SND.cheer(.4); LOOK.buzz([40, 60, 60]) }
      else LOOK.ribbon(sale ? `${was.name} to ${Q[sale.team].name}, \u20B9${sale.price}Cr` : `${was.name} is unsold`, sale ? Q[sale.team].dark : "#5A3FA0")
    }, [n.idx]);
    const old = R.useRef(null);
    R.useEffect(() => { const k = n.idx + ":" + price; if (old.current && old.current !== k && old.current.split(":")[0] === String(n.idx)) LOOK.SND.bid(); old.current = k }, [n.idx, price]);
    const role = P.spinner ? "Spinner" : { WKB: "Keeper-batter", WK: "Keeper", AR: "All-rounder", BOWL: "Fast bowler" }[S.role] || "Batter";
    const meter = (l, x, c) => lk("div", "lk-stat", l, lk("div", "lk-meter", H("i", { style: { width: x + "%", background: c } })), x);
    const recent = [...n.log || []].reverse().slice(0, 6), mine = v.players || [];
    return H("div", { style: { ...B.app, height: "calc(100dvh - 32px)", display: "flex", flexDirection: "column", position: "relative" } }, H(Stadium, { team: a }),
      H("div", { style: { ...B.hdr, flexShrink: 0, padding: "8px 14px 10px" } },
        H("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
          H("div", null, H("div", { style: B.label }, `MEGA AUCTION \xB7 ${(n.idx || 0) + 1}/${total}`), lk("div", "lk-d lk-h", "War Room")),
          H("div", { style: { textAlign: "right" } }, H("div", { className: "lk-d lk-h", style: { color: v.purse < 20 ? d.red : d.green } }, crore(v.purse)), H("div", { style: { fontSize: 12, color: d.soft } }, `purse \xB7 ${mine.length} players`))),
        H("div", { style: { display: "flex", gap: 10, alignItems: "flex-end" } }, H("div", { style: { flex: 1, minWidth: 0 } }, H(AuctionClock, { at: n.bidAt, paused: n.paused })),
          H("button", { onClick: () => { LOOK.SND.tap(); P.onPause() }, "aria-label": n.paused ? "Resume the auction" : "Pause the auction", style: { ...B.btn(n.paused ? d.green : d.card, d.text), width: "auto", margin: "0 0 2px", padding: "4px 12px", fontSize: 15 } }, n.paused ? "\u25B6 Resume" : "\u23F8 Pause"))),
      H("div", { style: { flex: 1, overflowY: "auto", padding: "12px 14px 16px" } },
        H("div", { className: "lk-paper lk-lot", key: n.idx },
          H("div", { className: "lk-stage", style: { "--k": Q[team].color, "--k2": Q[team].dark } },
            H("svg", { viewBox: "0 20 200 210", "aria-hidden": true, dangerouslySetInnerHTML: LOOK.face(S.name, team, S.role) }),
            lk("div", "lk-tag", role), P.overseas ? lk("div", "lk-tag two", "Overseas") : null, lk("div", "lk-tag right", "ON THE BLOCK")),
          lk("div", "lk-who", H("h2", { className: "lk-d" }, S.name), lk("div", "lk-sub", `Base \u20B9${S.baseP}Cr \xB7 ${Q[team].name}`),
            lk("div", "lk-stats", meter("Bat", S.bat, "#FF7A1F"), (S.bowl || 0) >= 45 ? meter("Bowl", S.bowl, "#1F8BFF") : null, meter("Form", (S.form || 5) * 10, "#35B24A")))),
        H("div", { className: "lk-paper lk-bid" }, H("div", { className: "lk-d lk-price", key: price }, crore(price)),
          H("div", { className: "lk-lead" }, leader ? H("span", null, "Leading: ", H("strong", null, leaderName)) : "No bids yet", message ? H("div", { className: "lk-msg", role: "status" }, message) : null),
          leader ? H(Crest, { id: leader, size: 50 }) : H("svg", { viewBox: "0 0 44 44", width: 44, height: 44, "aria-hidden": true, dangerouslySetInnerHTML: LOOK.badge("") })),
        n.paused ? H("div", { className: "lk-paper lk-pause", role: "status" }, lk("div", "lk-d lk-h", "Auction paused"), H("div", null, `${P.pausedBy} stopped the clock. Take your time: nobody can bid or be sold until someone resumes.`),
          H("button", { onClick: () => { LOOK.SND.tap(); P.onPause() }, style: { ...B.btn(d.green, "#000"), margin: "10px 0 4px" } }, "\u25B6 Resume the auction")) : H("div", { style: { display: "flex", gap: 10 } },
          H("button", { onClick: () => { LOOK.buzz(20); P.onBid() }, disabled: !canBid, style: { ...B.btn(d.red, "#fff", canBid ? 1 : .55), flex: 2.1, fontSize: 22, minHeight: 58 } }, leader === a ? "Leading" : H("span", null, "Bid ", crore(nextPrice))),
          H("button", { onClick: () => { LOOK.SND.tap(); P.onPass() }, disabled: passed || leader === a, style: { ...B.btn(d.card, d.soft, passed || leader === a ? .55 : 1), flex: 1, fontSize: 19 } }, passed ? "\u2713 Passed" : "Pass")),
        ...[away, n.paused ? "" : status, over ? `${over} unsold ${over === 1 ? "player" : "players"} so far. The computer teams get them at the end.` : ""].filter(Boolean).map((t, i) => H("div", { key: i, className: "lk-note" }, t)),
        // Host only, and never on a single tap: it cannot be undone.
        host && !n.paused ? asking && !P.resting ? H("div", { className: "lk-paper lk-pause", role: "alertdialog", "aria-label": "Confirm auto-complete" }, lk("div", "lk-d lk-h", "Finish the auction now?"),
          H("div", null, `The ${left} ${left === 1 ? "player" : "players"} still to go, including ${S.name}, will be shared out among all ten teams, yours and your friends\u2019 too. Nobody can bid after this, and it can\u2019t be undone.`),
          H("div", { style: { display: "flex", gap: 10, marginTop: 10 } }, H("button", { onClick: () => { LOOK.SND.tap(); ask(false) }, style: { ...B.btn(d.card, d.text), flex: 1 } }, "Keep bidding"),
            H("button", { onClick: () => { ask(false); P.onRest() }, style: { ...B.btn(d.red, "#fff"), flex: 1 } }, "Yes, finish it"))) : H("button", { onClick: () => { LOOK.SND.tap(); ask(true) }, disabled: P.resting, style: { ...B.btn(d.purple, "#fff", P.resting ? .6 : 1), fontSize: 16 } }, P.resting ? "\u23E9 Auto-completing\u2026" : "\u23E9 Auto-Complete Rest of Auction") : null,
        H("div", { style: B.card }, H("div", { style: { ...B.label, marginBottom: 8 } }, "AUTO-BID (THIS PLAYER ONLY)"),
          H("div", { style: { display: "flex", gap: 10, alignItems: "center" } }, H("input", { type: "number", inputMode: "decimal", placeholder: "Max (\u20B9Cr)", "aria-label": "Highest auto-bid in crore", value: P.max, onChange: P.onMax, style: { ...B.input, flex: 1, minWidth: 0 } }),
            H("button", { onClick: P.onAuto, style: { ...B.btn(P.autoOn ? d.green : d.blue, "#fff"), width: "auto", marginBottom: 4, padding: "9px 16px" } }, P.autoOn ? "\u26A1 ON" : "\u26A1 Set")),
          P.autoOn ? H("div", { style: { fontSize: 13, color: d.gold, marginTop: 6 } }, `Auto-bidding up to \u20B9${P.max}Cr`) : null),
        recent.length ? H("div", { style: B.card }, H("div", { style: { ...B.label, marginBottom: 6 } }, `RECENT SALES \xB7 ${n.log.length} sold`),
          ...recent.map(x => H("div", { key: x.name, className: "lk-row", style: { color: x.team === a ? d.gold : d.text } }, H(Pt, { id: x.team, size: 28 }), lk("span", "grow", x.name), H("b", null, crore(x.price))))) : null,
        H("div", { style: B.card }, H("div", { style: { ...B.label, marginBottom: 6 } }, `YOUR SQUAD (${mine.length})`),
          ...(mine.length ? mine.slice().reverse().map(x => H("div", { key: x.name, className: "lk-row" }, lk("span", "grow", x.name), H("b", { style: { color: d.gold } }, crore(x.paid)))) : [H("div", { key: 0, style: { color: d.soft, fontSize: 14 } }, "No players yet")]))))
  }

  const SHOT_LOOK = { defensive: ["#9BE15D", 1, "M20 2l13 4q1 15-13 20Q6 21 7 6z"], nudge: ["#4FC3FF", 2, "M5 14h30M5 14l7-7M5 14l7 7M35 14l-7-7M35 14l-7 7"], balanced: ["#FFF4D9", 3, "M20 4v20M10 24h20M6 8h28M6 8l-4 9h9zM34 8l-5 9h9z"], aggressive: ["#FF9A3D", 4, "M23 2L10 16h9l-3 10 15-15h-9z"], loft: ["#FF6B6B", 5, "M3 25Q14 0 30 8M33 9l2-3 2 3-2 3z"] };
  function ShotTiles({ shots, onPick }) {
    return lk("div", "lk-shots", ...shots.map(s => { const [c, risk, path] = SHOT_LOOK[s.key] || ["#FFF4D9", 3, "M4 14h32"];
      return H("button", { key: s.key, className: "lk-tile", style: { background: c }, onClick: () => onPick(s.key) }, H("svg", { viewBox: "0 0 40 28", "aria-hidden": true }, H("path", { d: path, fill: s.key === "nudge" || s.key === "loft" ? "none" : "#fff", stroke: LOOK.INK, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" })), H("span", null, s.label),
        H("span", { className: "lk-risk", role: "img", "aria-label": `Risk ${risk} of 5` }, ...[1, 2, 3, 4, 5].map(k => H("i", { key: k, className: k <= risk ? "on" : "" })))) }))
  }
