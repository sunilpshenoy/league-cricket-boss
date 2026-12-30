  // ===== SCREENS FOR A MATCH, SHARED HELPERS =================================
  const H = (tag, props, ...kids) => (0, f.jsxs)(tag, { ...props, children: kids.length > 1 ? kids : kids[0] }, props && props.key);
  const REPLY_GRACE = 12e3; // how long a dropped opponent gets before the computer covers for them
  const matchRef = (code, id) => Kn(`sessions/${code}/matches/${id}`);

  // Like Nt(), but can tell "still loading" apart from "nothing there".
  function useLive(path) {
    const [s, set] = R.useState({ path: null, ok: false, v: null });
    R.useEffect(() => {
      if (!path) return;
      const ref = Kn(path), cb = x => set({ path, ok: true, v: x.val() });
      ref.on("value", cb);
      return () => ref.off("value", cb)
    }, [path]);
    return s.path === path ? s : { path, ok: false, v: null }
  }
  // Never write plainly (set/update) to data that is also changed by transactions
  // (the auction, a match). If the two overlap on one phone, the Firebase library
  // can keep a refused save for good: that phone then sees a wrong copy, and all
  // its later saves end in "maxretry". Only a reload clears it, and the game
  // reopens where it was. At most one reload a minute, so it can never loop.
  function report(err) {
    console.error(err);
    if (err && err.message === "maxretry") try {
      if (Date.now() - (+sessionStorage.getItem("lcb_reloaded") || 0) > 6e4) {
        sessionStorage.setItem("lcb_reloaded", Date.now());
        return location.reload()
      }
    } catch {}
    window.dispatchEvent(new CustomEvent("lcb:writeError", { detail: { message: err && err.message || String(err) } }))
  }
  // Every change to a match goes through here. The database applies it to the
  // newest copy exactly once, so two phones can never play the same ball twice.
  function changeMatch(code, id, fn) {
    return matchRef(code, id).transaction(cur => {
      if (cur === null) return null;
      const m = JSON.parse(JSON.stringify(cur));
      return fn(m) ? JSON.parse(JSON.stringify(m)) : undefined
    }).catch(report)
  }
  const playedBy = (fixtures, res, t) => Object.values(fixtures || {}).filter(x => x && x.result && (x.home === t || x.away === t)).length +
    Object.values(res || {}).filter(x => x && (x.home === t || x.away === t)).length;
  // injuries/{team}/{name} = the number of games the team must have played before he is back
  function injuredNow(inj, played) {
    const o = {};
    Object.entries(inj || {}).forEach(([n, until]) => { if (until > played) o[n] = until - played });
    return o
  }
  function autoSide(squad, injured) {
    const p = ENG.pickXI(squad, injured);
    return ENG.buildSide(squad, p.order)
  }
  // Everything one finished match changes, as a single all-or-nothing save.
  function resultUpdate(m, played) {
    const { score, stats } = ENG.record(m), u = {};
    const row = { result: m.result, winner: m.winner, score };
    if (m.knockout) u[`playoffs/res/${m.id}`] = { ...row, home: m.home, away: m.away };
    else Object.entries(row).forEach(([k, v]) => u[`fixtures/${m.fixtureId}/${k}`] = v);
    u[`stats/${m.id}`] = stats;
    Object.entries(m.hurt || {}).forEach(([t, h]) => u[`injuries/${t}/${h.name}`] = played[t] + 1 + h.games);
    return u
  }
  async function readSeason(code) {
    const get = p => Kn(`sessions/${code}/${p}`).get().then(s => s.val() || {});
    const [fixtures, squads, injuries, playoffs] = await Promise.all(["fixtures", "squads", "injuries", "playoffs"].map(get));
    const played = {};
    mt.forEach(t => played[t] = playedBy(fixtures, playoffs.res, t));
    return { fixtures, squads, injuries, playoffs, played, side: t => autoSide((squads[t] || {}).players || Q[t].players, injuredNow(injuries[t], played[t])) }
  }
  async function simulateMatch(code, spec) {
    const S = await readSeason(code);
    const m = { ...ENG.newMatch(spec.id, spec.home, spec.away, Math.random), ...spec };
    ENG.simulate(m, S.side, Math.random);
    await Kn(`sessions/${code}`).update(resultUpdate(m, S.played));
    return m
  }
  // Starts a match and takes the human players in it (and nobody else) to it.
  async function startMatch(code, spec, humans, presence) {
    const S = await readSeason(code), ref = matchRef(code, spec.id), taken = [];
    for (const t of [spec.home, spec.away].filter(t => humans.has(t))) {
      // A finished match, or one left behind by someone offline, must not block
      // the others. The unfinished one is kept and can be picked up later.
      const old = (await Kn(`sessions/${code}/live/${t}`).get()).val();
      const stale = old && old !== spec.id && (presence[t] !== "ONLINE" || (await Kn(`sessions/${code}/matches/${old}/phase`).get()).val() === "done") ? old : null;
      const r = await Kn(`sessions/${code}/live/${t}`).transaction(cur => cur && cur !== spec.id && cur !== stale ? undefined : spec.id);
      if (!r.committed) {
        for (const x of taken) await Kn(`sessions/${code}/live/${x}`).set(null);
        throw new Error(`${Q[t].name} are still in another match. Try again when they finish, or play a different fixture.`)
      }
      taken.push(t)
    }
    const played = { [spec.home]: S.played[spec.home], [spec.away]: S.played[spec.away] };
    await ref.transaction(cur => cur ? undefined : { ...ENG.newMatch(spec.id, spec.home, spec.away, Math.random), ...spec, played })
  }

  function CoinToss({ m, myTeamId, choose }) {
    const [shown, setShown] = R.useState(false), [busy, setBusy] = R.useState(false);
    R.useEffect(() => { const t = setTimeout(() => setShown(true), 1200); return () => clearTimeout(t) }, []);
    const w = Q[m.tossWinner], go = bat => { if (!busy) { setBusy(true); choose(bat).then(() => setBusy(false)) } };
    R.useEffect(() => { shown && LOOK.SND.tap() }, [shown]);
    return H("div", { className: "lk-toss", style: B.app }, H(Stadium, { team: myTeamId }),
      H("div", { className: "lk-vs" }, H(Pt, { id: m.home, size: 74 }), lk("b", "lk-d lk-out", "v"), H(Pt, { id: m.away, size: 74 })),
      lk("div", "lk-d lk-out lk-tossh", "THE COIN TOSS"),
      H("div", { className: "lk-coin" + (shown ? "" : " spin") }, H("svg", { viewBox: "0 0 100 100", "aria-hidden": true }, H("circle", { cx: 50, cy: 50, r: 45, fill: "#FFC83D", stroke: LOOK.INK, strokeWidth: 6 }), H("circle", { cx: 50, cy: 50, r: 34, fill: "none", stroke: "#E08A00", strokeWidth: 4, strokeDasharray: "3 6" }), H("path", { d: "M44 72l-6-6 26-38q5-5 9-1t0 9z", fill: "#fff", stroke: LOOK.INK, strokeWidth: 4, strokeLinejoin: "round" }), H("circle", { cx: 35, cy: 40, r: 8, fill: "#E2382D", stroke: LOOK.INK, strokeWidth: 4 }))),
      !shown ? lk("div", "lk-note", "Flipping\u2026") : H("div", { className: "lk-paper lk-tossbox" },
        lk("div", "lk-d lk-h", `${w.name} won the toss`),
        m.tossWinner === myTeamId ? H("div", null, H("div", { style: { margin: "2px 0 12px" } }, "What will you do?"),
          H("div", { style: { display: "flex", gap: 10 } },
            H("button", { disabled: busy, onClick: () => go(true), style: { ...B.btn(d.gold, "#000", busy ? .6 : 1), marginBottom: 4 } }, "Bat First"),
            H("button", { disabled: busy, onClick: () => go(false), style: { ...B.btn(d.blue, "#fff", busy ? .6 : 1), marginBottom: 4 } }, "Bowl First")))
          : H("div", null, "Waiting for them to choose to bat or bowl\u2026")))
  }

  // The score as the crowd sees it: a new ball is played out on the ground first,
  // then the numbers change. If balls come quickly it simply shows the latest.
  function Scoreboard({ m, myTeamId, small }) {
    const [held, setHeld] = R.useState(m), svg = R.useRef(null), at = R.useRef(null), latest = R.useRef(m), stop = R.useRef(null), last = R.useRef(0);
    latest.current = m;
    const key = x => (x.inn2 ? 1e3 : 0) + ENG.balls(ENG.curInn(x)), k = key(m);
    R.useEffect(() => {
      const first = at.current === null, fresh = !first && at.current !== k; at.current = k;
      if (!fresh) { if (!stop.current) setHeld(m); return }
      const now = Date.now(), fast = now - last.current < 700 || document.hidden || LOOK.quiet(), lb = ENG.curInn(m).lastBall; last.current = now;
      if (stop.current) { stop.current(); stop.current = null }
      if (fast || !lb || !svg.current) { setHeld(m); return }
      const end = playBall(svg.current, lb.r, () => { stop.current = null; setHeld(latest.current) });
      stop.current = end; svg.current._end = end
    });
    R.useEffect(() => () => { svg.current && svg.current._end && svg.current._end() }, []);
    const h = held.inn2 || !m.inn2 ? held : m, inn = ENG.curInn(h), log = inn.log || [], left = ENG.ballsLeft(h, inn), t = ENG.total(inn), bat = h.battingTeam, bowl = h.bowlingTeam;
    const fig = n => { const s = (inn.bat || {})[n] || {}; return `${s.r || 0}(${s.b || 0}${h.ov ? "/" + ENG.FACES : ""})` };
    const bw = m.bowlerChoice, bf = (inn.bowl || {})[bw] || {}, st = ENG.striker(h), ns = ENG.nonStriker(h), lb = inn.lastBall;
    const art = R.useMemo(() => ({ __html: groundArt(bat, bowl) }), [bat, bowl]);
    const cell = (label, name, sub) => H("div", null, H("small", null, label), H("b", null, name || "\u2014"), H("span", null, sub));
    return H("div", null,
      H("div", { className: "lk-bug" }, H("div", { className: "t lk-d", style: { background: Q[bat].dark } }, bat),
        H("div", { className: "s" }, H("small", null, `${h.inn2 ? "2ND" : "1ST"} INNINGS \u00b7 ${Q[bat].name.toUpperCase()} BATTING`), lk("div", "lk-d", `${t}/${ENG.wkts(inn)}`, H("em", null, ` (${ENG.oversText(inn)}${h.ov ? "/" + h.ov : ""} ov)`))),
        h.target ? H("div", { className: "n" }, H("small", null, "Need"), H("b", { className: "lk-d" }, Math.max(0, h.target - t)), H("small", null, `off ${left}`)) : null),
      lk("div", "lk-trio", cell("STRIKER", st, fig(st)), cell("NON-STRIKER", ns, fig(ns)), cell("BOWLER", bw, bw ? `${bf.w || 0}/${bf.r || 0}` : "")),
      H("svg", { ref: svg, className: "lk-ground" + (small ? " small" : ""), viewBox: "-14 -16 388 312", "aria-hidden": true, dangerouslySetInnerHTML: art }),
      lk("div", "lk-over", ...[0, 1, 2, 3, 4, 5].map(i => H("i", { key: i, className: "lk-d " + (log[i] ? { W: "w", 4: "f", 6: "s" }[log[i].r] || "r" : "") }, log[i] ? log[i].r : ""))),
      H("div", { className: "lk-line", "aria-live": "polite" }, lb ? ballCommentary(lb.r, lb.bat, lb.bowl, ENG.balls(inn)) + (lb.ret ? ` ${lb.bat} has faced ${ENG.FACES} balls and retires.` : "") : `${Q[bat].name} are ready to bat.`))
  }

  function Scorecard({ m }) {
    const part = (inn, team) => {
      const bt = Object.entries(inn.bat || {}), bw = Object.entries(inn.bowl || {});
      const line = (k, a, b, c) => H("div", { key: k, style: { display: "flex", fontSize: 12, padding: "3px 0", color: c || d.soft } }, H("span", { style: { flex: 1 } }, a), H("span", { style: { fontWeight: 700 } }, b));
      return H("div", { key: team, style: { ...B.card, textAlign: "left" } },
        H("div", { style: { display: "flex", justifyContent: "space-between", fontWeight: 800, marginBottom: 6 } }, H("span", null, Q[team].name), H("span", { style: { color: d.gold } }, `${ENG.total(inn)}/${ENG.wkts(inn)} (${ENG.oversText(inn)})`)),
        ...bt.sort((x, y) => y[1].r - x[1].r).slice(0, 4).map(([n, s]) => line(n, n, `${s.r}${s.out ? "" : s.ret ? " ret" : "*"} (${s.b})`)),
        H("div", { style: { borderTop: `1px solid ${d.border}`, margin: "6px 0" } }),
        ...bw.sort((x, y) => y[1].w - x[1].w || x[1].r - y[1].r).slice(0, 3).map(([n, s]) => line("b" + n, n, `${s.w}/${s.r} (${Math.floor(s.b / 6)}.${s.b % 6})`, d.muted)))
    };
    return H("div", { style: { width: "100%" } }, part(m.inn1, m.bowlingTeam), part(m.inn2, m.battingTeam))
  }

  function LiveMatch({ code, id, myTeamId, players }) {
    const live = useLive(`sessions/${code}/matches/${id}`), m = live.v;
    const squads = useLive(`sessions/${code}/squads`), inj = useLive(`sessions/${code}/injuries`), lead = useLive(`sessions/${code}/lineups`);
    const lastXI = useLive(`sessions/${code}/lastXI/${myTeamId}`);
    const humans = new Set(Object.values(players).map(p => p.teamId));
    const opp = m ? ENG.other(m, myTeamId) : null, oppHuman = !!opp && humans.has(opp);
    const pres = useLive(oppHuman ? `sessions/${code}/presence/${opp}` : null);
    const decided = useLive(m && m.phase !== "done" ? `sessions/${code}/${m.knockout ? `playoffs/res/${id}` : `fixtures/${m.fixtureId}`}/result` : null);
    const offline = oppHuman && pres.ok && pres.v !== "ONLINE";
    const [gone, setGone] = R.useState(false), [, tick] = R.useState(0), [leaving, setLeaving] = R.useState(false), [retry, setRetry] = R.useState(0);
    R.useEffect(() => {
      if (!offline) { setGone(false); return }
      const t = setTimeout(() => setGone(true), REPLY_GRACE);
      return () => clearTimeout(t)
    }, [offline]);
    // Safety net: look again every few seconds even if nothing changed.
    R.useEffect(() => { const t = setInterval(() => tick(x => x + 1), 4e3); return () => clearInterval(t) }, []);
    const loaded = !!m && squads.ok && inj.ok && lead.ok;
    const flags = x => x.auto || {};
    const isAuto = (x, t) => !humans.has(t) || !!flags(x)[t] || (t === opp && gone);
    const injured = t => injuredNow((inj.v || {})[t], (m && m.played || {})[t] || 0);
    const squad = t => ((squads.v || {})[t] || {}).players || Q[t].players;
    const side = t => ({ ...autoSide(squad(t), injured(t)), captain: ((lead.v || {})[t] || {}).captain || null });
    const change = fn => changeMatch(code, id, fn);
    const settle = x => ENG.advance(x, t => isAuto(x, t), side, Math.random);
    // The one place where the computer acts for absent players.
    const busy = R.useRef(false);
    R.useEffect(() => {
      if (!loaded || m.phase === "done" || busy.current) return;
      if (!isAuto(m, m.home) && !isAuto(m, m.away)) return;
      const both = isAuto(m, m.home) && isAuto(m, m.away);
      if (!settle(JSON.parse(JSON.stringify(m)))) return; // it is a human's turn
      const t = setTimeout(() => {
        busy.current = true;
        change(settle).then(done => setTimeout(() => { busy.current = false; tick(x => x + 1) }, done ? 0 : 3e3))
      }, m.phase === "toss" ? 2600 : both ? 90 : 0);
      return () => clearTimeout(t)
    });
    // Each new step starts at the top, so the score is never scrolled out of sight.
    const step = m && (m.phase !== "playing" ? m.phase : m.sides && m.sides[myTeamId] ? "play" + (m.inn2 ? 2 : 1) : "xi");
    R.useEffect(() => { step && window.scrollTo(0, 0) }, [step]);
    // A match that ends while this coach is watching gets its big moment.
    const phase = R.useRef(null);
    R.useEffect(() => {
      const was = phase.current; phase.current = m ? m.phase : null;
      if (was !== "playing" || !m || m.phase !== "done") return;
      if (m.winner === myTeamId) { LOOK.boom("WIN!", Q[myTeamId].color, "#FFC83D", true, 1800); LOOK.SND.horn(); LOOK.SND.cheer(.8) } else if (m.winner !== "TIE") LOOK.SND.groan()
    }, [m && m.phase]);
    // Save the result. Safe to repeat, so it survives a phone dying at the end.
    R.useEffect(() => {
      if (!m || m.phase !== "done" || m.saved) return;
      const save = async () => {
        // This phone may be showing a last ball the server has not accepted yet, so
        // ask for the accepted copy and record that one.
        const r = await matchRef(code, id).transaction(x => x), v = r.snapshot.val();
        if (!v || v.phase !== "done" || v.saved) return;
        const slot = v.knockout ? `playoffs/res/${id}` : `fixtures/${v.fixtureId}`;
        // Already decided elsewhere (e.g. simmed while this coach was away): keep that result.
        if (!(await Kn(`sessions/${code}/${slot}/result`).get()).val()) await Kn(`sessions/${code}`).update(resultUpdate(v, v.played));
        await matchRef(code, id).transaction(x => x ? x.saved ? undefined : { ...x, saved: true } : x)
      };
      save().catch(e => { report(e); setTimeout(() => setRetry(x => x + 1), 3e3) })
    }, [m && m.phase, m && m.saved, retry]);
    // One tap = one decision, tied to the exact ball it was made for.
    const decide = (key, val) => {
      const at = ENG.balls(ENG.curInn(m)), second = !!m.inn2;
      return change(x => {
        if (x.phase !== "playing" || !!x.inn2 !== second || ENG.balls(ENG.curInn(x)) !== at || x[key]) return false;
        x[key] = val;
        settle(x);
        ENG.ball(x, Math.random) && settle(x);
        return true
      })
    };
    const setAuto = on => change(x => { x.auto = { ...flags(x), [myTeamId]: on }; return true });
    const page = (...kids) => H("div", { style: { ...B.app, padding: "10px 14px 20px", position: "relative" } }, H(Stadium, { team: myTeamId }), ...kids);
    if (live.ok && !m) return page(H("div", { style: { textAlign: "center", paddingTop: 60, color: d.soft } }, "This match is no longer available."),
      H("button", { style: { ...B.btn(d.cardHi, d.text), marginTop: 16 }, onClick: () => Kn(`sessions/${code}/live/${myTeamId}`).set(null).catch(report) }, "Back to season"));
    const leave = () => Kn(`sessions/${code}/live/${myTeamId}`).set(null).catch(report);
    if (m && m.phase !== "done" && decided.v) return page(H("div", { style: { textAlign: "center", paddingTop: 60 } }, H("div", { style: { fontSize: 16, fontWeight: 800, marginBottom: 8 } }, "This match was finished while you were away"), H("div", { style: { color: d.soft, marginBottom: 20 } }, decided.v), H("button", { style: B.btn(`linear-gradient(135deg,${d.gold},${d.goldDim})`, "#000"), onClick: leave }, "Continue \u2192")));
    if (!loaded) return page(H("div", { style: { textAlign: "center", paddingTop: 80, color: d.muted } }, "Loading match\u2026"));
    if (m.phase === "toss") return H(CoinToss, { m, myTeamId, choose: bat => change(x => x.tossWinner === myTeamId && ENG.toss(x, bat)) });
    if (m.phase === "done") {
      const won = m.winner === myTeamId, tie = m.winner === "TIE";
      return page(H("div", { style: { textAlign: "center", paddingTop: 16 } },
        H("div", { className: "lk-vs" }, H(Pt, { id: m.home, size: 60 }), lk("b", "lk-d lk-out", "v"), H(Pt, { id: m.away, size: 60 })),
        H("div", { className: "lk-d lk-out lk-result", style: { color: won ? d.gold : "#fff" } }, won ? "YOU WON!" : tie ? "Match Tied" : "Match Over"),
        H("div", { className: "lk-note", style: { marginBottom: 12 } }, m.result),
        H(Scorecard, { m }),
        ...Object.entries(m.hurt || {}).filter(([t]) => t === myTeamId).map(([t, h]) => H("div", { key: t, style: { fontSize: 13, color: d.red, marginBottom: 12 } }, `\u{1F915} ${h.name} is injured \u2014 out for ${h.games} match${h.games > 1 ? "es" : ""}`)),
        H("button", { disabled: leaving || !m.saved, style: { ...B.btn(`linear-gradient(135deg,${d.gold},${d.goldDim})`, "#000", m.saved ? 1 : .6), marginTop: 8 }, onClick: () => { setLeaving(true); Kn(`sessions/${code}/live/${myTeamId}`).set(null).catch(e => { setLeaving(false); report(e) }) } },
          m.saved ? id === "final" ? "Season awards \u2192" : m.knockout ? "Back to Playoffs \u2192" : "Continue to Season \u2192" : "Saving result\u2026")))
    }
    if (!(m.sides && m.sides[myTeamId]) && !flags(m)[myTeamId]) return lastXI.ok ? H(PreMatchOrder, {
      key: id, squad: squad(myTeamId), injured: injured(myTeamId), last: lastXI.v, ground: TEAM_GROUND[m.home],
      onSave: async order => {
        await change(x => { x.sides = { ...x.sides, [myTeamId]: ENG.buildSide(squad(myTeamId), order, ((lead.v || {})[myTeamId] || {}).captain) }; settle(x); return true });
        Kn(`sessions/${code}/lastXI/${myTeamId}`).set({ order }).catch(report)
      }
    }) : page("Loading\u2026");
    const oppName = oppHuman ? Object.values(players).find(p => p.teamId === opp).name : Q[opp].name;
    const note = offline ? H("div", { style: { ...B.card, color: d.gold, fontSize: 12 } }, gone ? `${oppName} has dropped out \u2014 the computer is playing for them until they return.` : `${oppName} lost connection. Giving them a few seconds\u2026`) : null;
    if (!ENG.ready(m)) return page(note, H("div", { style: { textAlign: "center", paddingTop: 80 } }, H("div", { style: { fontSize: 40, marginBottom: 12 } }, "\u23F3"), H("div", { style: { color: d.soft } }, `Waiting for ${oppName} to pick their XI\u2026`)));
    const mineAuto = !!flags(m)[myTeamId], batting = m.battingTeam === myTeamId;
    const quick = H("button", { onClick: () => setAuto(true), style: { ...B.btn(d.faint, d.soft), marginTop: 14, fontSize: 13 } }, "\u23E9 Quick Sim Rest of Match");
    const hint = (t, c) => H("div", { key: t, style: { color: c } }, t);
    const opt = (key, click, left, right) => H("button", { key, onClick: () => { LOOK.SND.tap(); click() }, style: { ...B.btn(d.cardHi, d.text), marginBottom: 10, fontSize: 17, padding: "9px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left" } }, H("span", null, left), H("span", { style: { fontSize: 13, fontFamily: "Baloo", fontWeight: 800, color: "#5A3FA0", textAlign: "right", whiteSpace: "nowrap" } }, right));
    let ask;
    if (mineAuto) ask = H("div", { style: { textAlign: "center" } },
      H("div", { className: "lk-note" }, "\u23E9 Quick Sim is playing for you\u2026"),
      H("button", { onClick: () => setAuto(false), style: { ...B.btn(d.cardHi, d.text), fontSize: 13 } }, "Take back control"));
    else if (batting && !m.battingDecision) ask = H("div", null,
      lk("div", "lk-ask", "Choose your shot for this ball"),
      H(ShotTiles, { shots: ENG.shots(), onPick: k => { LOOK.SND.tap(); decide("battingDecision", k) } }), quick);
    else if (!batting && !m.bowlerChoice) {
      ask = H("div", null, lk("div", "lk-ask", `Pick bowler \u2014 over ${ENG.curInn(m).overs + 1}${m.ov ? ` of ${m.ov}` : ""}`),
        m.ov ? lk("div", "lk-note", "Anyone can bowl. Two players can bowl 2 overs, the rest 1 each.") : null,
        ...ENG.bowlers(m).sort((x, y) => y.bowl - x.bowl).map(p => opt(p.name, () => decide("bowlerChoice", p.name), `${p.name}${p.name === m.sides[myTeamId].captain ? " (C)" : ""}`, `BWL ${p.bowl} \u00b7 ${(n => `${n} over${n === 1 ? "" : "s"} left`)(ENG.oversLeft(m, p.name))}`)), quick)
    } else if (!batting && !m.bowlerDelivery) {
      const b = ENG.sideNow(m, myTeamId).find(p => p.name === m.bowlerChoice) || { bowl: 60 };
      ask = H("div", null, lk("div", "lk-ask", "Choose this ball\u2019s delivery"),
        ...ENG.deliveriesFor(b).map(x => { const bad = x.risk && b.bowl < x.risk.threshold; return opt(x.key, () => decide("bowlerDelivery", x.key), `${x.emoji} ${x.label}`, bad ? hint("\u26a0\ufe0f may misfire", "#C2261C") : [x.wicket > 1.2 && hint("\u2191 wicket", "#177A34"), x.boundary > 1.2 && hint("\u2191 boundary", "#C2261C"), x.boundary < .8 && hint("\u2193 boundary", "#1458A8")]) }), quick)
    } else ask = H("div", { style: { textAlign: "center" } }, H("div", { className: "lk-note" }, `Waiting for ${oppName}\u2026`), quick);
    return page(note, H(Scoreboard, { m, myTeamId, small: !batting }), ask)
  }

  function CapsTable({ code }) {
    const s = useLive(`sessions/${code}/stats`), L = ENG.leaders(s.v);
    const list = (title, color, rows, val) => H("div", { style: B.card }, H("div", { style: { ...B.label, color, marginBottom: 8 } }, title),
      ...(rows.length ? rows.slice(0, 10).map((x, i) => H("div", { key: x.team + x.name, style: { display: "flex", gap: 8, fontSize: 13, padding: "5px 0", borderBottom: `1px solid ${d.border}` } }, H("span", { style: { width: 18, color: d.muted } }, i + 1), H("span", { style: { flex: 1 } }, x.name, H("span", { style: { color: d.muted, fontSize: 13 } }, " " + x.team)), H("span", { style: { fontWeight: 700, color } }, val(x)))) : [H("div", { key: 0, style: { fontSize: 13, color: d.muted } }, "No matches played yet")]));
    return H("div", null, list("\u{1F7E7} Orange Cap \u2014 most runs", d.gold, L.bat, x => `${x.r} \u00b7 SR ${Math.round(100 * x.r / Math.max(1, x.b))}`), list("\u{1F7EA} Purple Cap \u2014 most wickets", d.purple, L.bowl, x => `${x.w} \u00b7 Econ ${(6 * x.r / Math.max(1, x.b)).toFixed(1)}`))
  }
  function ExitBar({ code, onExit }) {
    return H("div", { style: { maxWidth: 480, margin: "0 auto", height: 32, padding: "0 9px", gap: 6, whiteSpace: "nowrap", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12.5, color: d.muted, background: d.bg, fontFamily: "Baloo,system-ui", fontWeight: 700 } },
      H("span", null, "Game ", H("b", { style: { color: d.soft, letterSpacing: .3 } }, code)),
      H("a", { href: reportLink(), onClick: e => { e.currentTarget.href = reportLink() }, target: "_blank", rel: "noopener noreferrer", style: { marginLeft: "auto", color: d.soft, fontSize: 12.5 } }, "Report a problem"), H(MuteToggle),
      H("button", { onClick: () => window.confirm("Leave this game? It is saved \u2014 you can come back from the main screen.") && onExit(), style: { background: "none", border: `2px solid ${d.faint}`, borderRadius: 9, color: d.soft, fontSize: 12.5, padding: "2px 9px", fontFamily: "inherit" } }, "Exit game"))
  }
