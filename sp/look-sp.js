  // Single-player screens drawn in the new look. Drawings and sounds are in look/look.js.
  // No game rules and no saving in this file.
  const crest = (id, size) => H(Crest, { id, size });

  function Start({ app, btn, build, onStart, onHelp }) {
    return H(StartScreen, { app, btn, build, onStart, onHelp })
  }
  function StartScreen({ app, btn, build, onStart, onHelp }) {
    const [team] = R.useState(() => LOOK.pick(mt));
    return H("div", { style: { ...app, position: "relative", display: "flex", flexDirection: "column", alignItems: "center", padding: "10px 20px 14px" } }, H(Stadium, { team }), H("div", { className: "lk-corner" }, H(MuteToggle)),
      H(TitleArt, { team }),
      lk("div", "lk-note", "Win 2 T20 Leagues. Conquer the world."),
      H("button", { style: { ...btn("#E2382D"), fontSize: 23, padding: "13px 16px", marginBottom: 14 }, onClick: () => { LOOK.SND.horn(); onStart() } }, "\u{1F3CF} START SEASON"),
      H("button", { style: { ...btn("#FFC83D"), marginBottom: 12 }, onClick: () => { LOOK.SND.tap(); onHelp() } }, "How to Play \xB7 Game Flow"),
      H("div", { style: { color: "#fff", fontSize: 12, textAlign: "center", textShadow: "0 2px 0 #1D1030" } }, "3 seasons \xB7 Fictional squads \xB7 Champions League", H("br"), "BUILD " + build, H("br"), "\xA9 2026 Sunil Shenoy"))
  }

  const pickTeam = (teams, onPick) => H("div", { style: { padding: "14px 14px 20px" } }, H(Stadium, { team: mt[0] }),
    lk("div", "lk-teams sp", ...teams.map(t => H("button", { key: t.id, className: "lk-team", style: clubStyle(t.id), onClick: () => { LOOK.SND.tap(); onPick(t.id) } }, H(Crest, { id: t.id, size: 58 }),
      lk("div", "nm", H("span", null, t.name), H("small", null, LOOK.nick(t.id)), t.coach ? H("em", null, `${t.coach.name.split(" ").pop()} \xB7 ${t.coach.rating}`) : null)))));

  // The player on the block. The bidding itself lives in the auction screen.
  const Lot = props => H(LotCard, props);
  function LotCard({ p, idx, pool, me, bid, bidder, baseP, log, group, about, mood, last }) {
    const was = R.useRef(null), team = (Object.values(Q).find(t => (t.players || []).some(x => x.name === p.name)) || Q[me]).id;
    R.useEffect(() => {
      const w = was.current; was.current = { idx, name: p.name, bid };
      if (!w) return;
      if (idx === w.idx) { w.bid !== bid && LOOK.SND.bid(); return }
      if (idx !== w.idx + 1) return;
      const sale = log.find(x => x.name === w.name); LOOK.SND.hammer();
      if (sale && sale.you) { LOOK.boom("SOLD!", Q[me].color, "#FFC83D"); LOOK.SND.horn(); LOOK.SND.cheer(.4); LOOK.buzz([40, 60, 60]) }
      else LOOK.ribbon(sale ? `${w.name} to ${Q[sale.team].name}, \u20B9${sale.price}Cr` : `${w.name} is unsold`, sale ? Q[sale.team].dark : "#5A3FA0")
    }, [idx, bid]);
    const meter = (l, x, c) => lk("div", "lk-stat", l, lk("div", "lk-meter", H("i", { style: { width: x + "%", background: c } })), x);
    return H("div", { className: "lk-block" }, H("div", { className: "lk-paper lk-lot sp", key: idx },
        H("div", { className: "lk-stage", style: { "--k": Q[team].color, "--k2": Q[team].dark } }, H("svg", { viewBox: "0 20 200 210", "aria-hidden": true, dangerouslySetInnerHTML: LOOK.face(p.name, team, p.role) }),
          lk("div", "lk-tag", group.replace(/^\S+ /, "").replace(/S$/, "").toLowerCase().replace(/^./, c => c.toUpperCase()).replace("Batsmen", "Batter")), p.overseas ? lk("div", "lk-tag two", "Overseas") : null),
        lk("div", "lk-who", H("h2", { className: "lk-d" }, p.name), lk("div", "lk-sub", `On the block \xB7 base \u20B9${baseP}Cr`),
          lk("div", "lk-stats", meter("Bat", p.bat, "#FF7A1F"), (p.bowl || 0) >= 45 ? meter("Bowl", p.bowl, "#1F8BFF") : null, meter("Form", (p.form || 5) * 10, "#35B24A")),
          about ? H("div", { style: { fontSize: 12.5, marginTop: 3 } }, about) : null,
          last ? H("div", { style: { fontSize: 12.5, marginTop: 3 } }, "Last season: " + last) : null)),
      H("div", { className: "lk-paper lk-bid" }, H("div", { className: "lk-d lk-price", key: bid }, crore(bid)),
        H("div", { className: "lk-lead" }, bidder ? H("span", null, "Leading: ", H("strong", null, Q[bidder].name)) : "No bids yet. Opening price", mood ? H("div", { style: { fontSize: 12.5 } }, mood) : null),
        bidder ? H(Crest, { id: bidder, size: 50 }) : null))
  }

  // The ground. When an over is simulated it replays that over's best ball;
  // in ball-by-ball it plays each one. The result is already decided and shown.
  const best = b => b.find(x => x.r === "W") || b.find(x => x.r === "6") || b.find(x => x.r === "4") || b[b.length - 1];
  function Ground({ bat, bowl, me, innings, overs, ball, byBall, small }) {
    const svg = R.useRef(null), seen = R.useRef(null), stop = R.useRef(null), wasByBall = R.useRef(false), art = R.useMemo(() => ({ __html: groundArt(Q[bat] ? bat : me, Q[bowl] ? bowl : me) }), [bat, bowl]);
    const n = ball ? ball.balls.length : overs.length;
    R.useEffect(() => {
      const w = seen.current, skip = wasByBall.current; seen.current = n; wasByBall.current = !!byBall;
      if (w === null || n !== w + 1 || skip && !ball || LOOK.quiet() || document.hidden) return;
      if (small) svg.current.closest("[data-sheet]")?.scrollTo(0, 0);
      const b = ball ? ball.balls[n - 1] : best(overs[n - 1].balls); if (!b) return;
      stop.current && stop.current(); stop.current = playBall(svg.current, String(b.r), () => { stop.current = null })
    }, [n, byBall]);
    R.useEffect(() => () => { stop.current && stop.current() }, []);
    return H("svg", { ref: svg, className: "lk-ground sp" + (small ? " small" : ""), viewBox: "-14 -16 388 312", "aria-hidden": true, dangerouslySetInnerHTML: art })
  }

  function useResult(won, winner, me) {
    R.useEffect(() => { if (won) { LOOK.boom("WIN!", Q[me].color, "#FFC83D", true, 1800); LOOK.SND.horn(); LOOK.SND.cheer(.8) } else if (winner) LOOK.SND.groan() }, [])
  }
  // every screen opens at its top
  const useTop = screen => R.useLayoutEffect(() => { window.scrollTo(0, 0) }, [screen]);
  return { useTop, YearPick, Crest, Stadium, crest, Start, pickTeam, Lot, Ground, useResult }
