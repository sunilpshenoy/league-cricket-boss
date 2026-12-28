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
  function report(err) {
    console.error(err);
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
    return ENG.buildSide(squad, p.order, p.impact)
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
    return H("div", { style: { ...B.app, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, textAlign: "center" } },
      H("div", { style: { fontSize: 13, color: d.soft, marginBottom: 18, fontWeight: 700 } }, `${Q[m.home].name} v ${Q[m.away].name}`),
      H("div", { style: { fontSize: 12, letterSpacing: 2, color: d.muted, marginBottom: 8 } }, "THE COIN TOSS"),
      H("div", { style: { fontSize: 64, marginBottom: 16, animation: shown ? "none" : "coinFlip .4s linear infinite" } }, "\u{1FA99}"),
      H("style", null, "@keyframes coinFlip{to{transform:rotateY(360deg)}}"),
      !shown ? H("div", { style: { fontSize: 15, color: d.soft } }, "Flipping\u2026") : H("div", { style: { width: "100%", maxWidth: 340 } },
        H("div", { style: { fontSize: 18, fontWeight: 800, color: d.gold, marginBottom: 6 } }, `${w.name} won the toss`),
        m.tossWinner === myTeamId ? H("div", null,
          H("div", { style: { fontSize: 13, color: d.soft, marginBottom: 18 } }, "What will you do?"),
          H("div", { style: { display: "flex", gap: 10 } },
            H("button", { disabled: busy, onClick: () => go(true), style: B.btn(`linear-gradient(135deg,${d.gold},${d.goldDim})`, "#000", busy ? .6 : 1) }, "\u{1F3CF} Bat First"),
            H("button", { disabled: busy, onClick: () => go(false), style: B.btn(`linear-gradient(135deg,${d.blue},#2355A8)`, "#fff", busy ? .6 : 1) }, "\u{1F3AF} Bowl First")))
          : H("div", { style: { fontSize: 14, color: d.soft } }, "Waiting for them to choose to bat or bowl\u2026")))
  }

  const chipColor = r => r === "W" ? d.red : r === "4" || r === "6" ? d.gold : d.cardHi;
  function Scoreboard({ m }) {
    const inn = ENG.curInn(m), log = inn.log || [], left = 120 - ENG.balls(inn), t = ENG.total(inn);
    const fig = (n) => { const s = (inn.bat || {})[n] || {}; return `${s.r || 0}(${s.b || 0})` };
    const bw = m.bowlerChoice, bf = (inn.bowl || {})[bw] || {}, st = ENG.striker(m), ns = ENG.nonStriker(m);
    const col = (label, name, sub, align, c) => H("div", { style: { textAlign: align, flex: 1, minWidth: 0 } },
      H("div", { style: { fontSize: 10, color: d.muted } }, label),
      H("div", { style: { fontSize: 13, fontWeight: 700, color: c } }, name || "\u2014"),
      H("div", { style: { fontSize: 11, color: d.soft } }, sub));
    const row = (x, i) => H("div", { key: i, style: { fontSize: 12, color: d.soft, marginBottom: 4, display: "flex", gap: 8 } },
      H("span", { style: { color: chipColor(x.r) === d.cardHi ? d.muted : chipColor(x.r), fontWeight: 700, minWidth: 16 } }, x.r), H("span", null, ballCommentary(x.r, x.bat, x.bowl, i)));
    const lb = inn.lastBall;
    return H("div", null,
      H("div", { style: { fontSize: 11, color: d.muted, letterSpacing: 1, marginBottom: 4 } }, `${m.inn2 ? "2ND" : "1ST"} INNINGS \u00b7 ${Q[m.battingTeam].name.toUpperCase()} BATTING`),
      H("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 } },
        H("div", { style: { fontSize: 26, fontWeight: 800, color: d.gold } }, `${t}/${ENG.wkts(inn)} (${ENG.oversText(inn)} ov)`),
        m.target ? H("div", { style: { fontSize: 13, color: d.text, fontWeight: 700 } }, `Need ${Math.max(0, m.target - t)} off ${left}`) : null),
      H("div", { style: { display: "flex", gap: 6, marginBottom: 14 } },
        ...[0, 1, 2, 3, 4, 5].map(i => H("div", { key: i, style: { width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, background: log[i] ? chipColor(log[i].r) : "transparent", border: log[i] ? "none" : `1px dashed ${d.border}`, color: log[i] && chipColor(log[i].r) !== d.cardHi ? "#000" : d.text } }, log[i] ? log[i].r : ""))),
      H("div", { style: { ...B.card, background: d.cardHi, display: "flex", gap: 8, marginBottom: 14 } },
        col("STRIKER", st, fig(st), "left", d.gold), col("NON-STRIKER", ns, fig(ns), "center", d.soft), col("BOWLER", bw, bw ? `${bf.w || 0}/${bf.r || 0}` : "", "right", d.text)),
      lb ? H("div", { style: { ...B.card, marginBottom: 14, display: "flex", alignItems: "center", gap: 12, background: lb.r === "W" ? `${d.red}1A` : chipColor(lb.r) === d.gold ? `${d.gold}1A` : d.card, border: `1px solid ${lb.r === "W" ? d.red : d.border}` } },
        H("div", { style: { fontSize: 28, fontWeight: 900, minWidth: 34, textAlign: "center", color: chipColor(lb.r) === d.cardHi ? d.text : chipColor(lb.r) } }, lb.r),
        H("div", { style: { fontSize: 13, color: d.soft, lineHeight: 1.4 } }, ballCommentary(lb.r, lb.bat, lb.bowl, ENG.balls(inn)))) : null,
      inn.lastOver && log.length < 1 ? H("div", { style: { ...B.card, marginBottom: 14 } }, H("div", { style: { ...B.label, marginBottom: 8 } }, "Last over"), ...inn.lastOver.map(row)) : null)
  }

  function Scorecard({ m }) {
    const part = (inn, team) => {
      const bt = Object.entries(inn.bat || {}), bw = Object.entries(inn.bowl || {});
      const line = (k, a, b, c) => H("div", { key: k, style: { display: "flex", fontSize: 12, padding: "3px 0", color: c || d.soft } }, H("span", { style: { flex: 1 } }, a), H("span", { style: { fontWeight: 700 } }, b));
      return H("div", { key: team, style: { ...B.card, textAlign: "left" } },
        H("div", { style: { display: "flex", justifyContent: "space-between", fontWeight: 800, marginBottom: 6 } }, H("span", null, Q[team].name), H("span", { style: { color: d.gold } }, `${ENG.total(inn)}/${ENG.wkts(inn)} (${ENG.oversText(inn)})`)),
        ...bt.sort((x, y) => y[1].r - x[1].r).slice(0, 4).map(([n, s]) => line(n, n, `${s.r}${s.out ? "" : "*"} (${s.b})`)),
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
    // Save the result. Safe to repeat, so it survives a phone dying at the end.
    R.useEffect(() => {
      if (!m || m.phase !== "done" || m.saved) return;
      const slot = m.knockout ? `playoffs/res/${id}` : `fixtures/${m.fixtureId}`;
      Kn(`sessions/${code}/${slot}/result`).get().then(x =>
        // Already decided elsewhere (e.g. simmed while this coach was away): keep that result.
        Kn(`sessions/${code}`).update({ ...(x.val() ? {} : resultUpdate(m, m.played)), [`matches/${id}/saved`]: true })).catch(e => { report(e); setTimeout(() => setRetry(x => x + 1), 3e3) })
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
    const page = (...kids) => H("div", { style: { ...B.app, padding: 20 } }, ...kids);
    if (live.ok && !m) return page(H("div", { style: { textAlign: "center", paddingTop: 60, color: d.soft } }, "This match is no longer available."),
      H("button", { style: { ...B.btn(d.cardHi, d.text), marginTop: 16 }, onClick: () => Kn(`sessions/${code}/live/${myTeamId}`).set(null).catch(report) }, "Back to season"));
    const leave = () => Kn(`sessions/${code}/live/${myTeamId}`).set(null).catch(report);
    if (m && m.phase !== "done" && decided.v) return page(H("div", { style: { textAlign: "center", paddingTop: 60 } }, H("div", { style: { fontSize: 16, fontWeight: 800, marginBottom: 8 } }, "This match was finished while you were away"), H("div", { style: { color: d.soft, marginBottom: 20 } }, decided.v), H("button", { style: B.btn(`linear-gradient(135deg,${d.gold},${d.goldDim})`, "#000"), onClick: leave }, "Continue \u2192")));
    if (!loaded) return page(H("div", { style: { textAlign: "center", paddingTop: 80, color: d.muted } }, "Loading match\u2026"));
    if (m.phase === "toss") return H(CoinToss, { m, myTeamId, choose: bat => change(x => x.tossWinner === myTeamId && ENG.toss(x, bat)) });
    if (m.phase === "done") {
      const won = m.winner === myTeamId, tie = m.winner === "TIE";
      return page(H("div", { style: { textAlign: "center", paddingTop: 16 } },
        H("div", { style: { fontSize: 52 } }, won ? "\u{1F3C6}" : "\u{1F3CF}"),
        H("div", { style: { fontSize: 24, fontWeight: 800, color: won ? d.gold : d.text, margin: "6px 0" } }, won ? "\u{1F389} YOU WON!" : tie ? "Match Tied" : "Match Over"),
        H("div", { style: { fontSize: 15, color: d.soft, marginBottom: 16 } }, m.result),
        H(Scorecard, { m }),
        ...Object.entries(m.hurt || {}).filter(([t]) => t === myTeamId).map(([t, h]) => H("div", { key: t, style: { fontSize: 13, color: d.red, marginBottom: 12 } }, `\u{1F915} ${h.name} is injured \u2014 out for ${h.games} match${h.games > 1 ? "es" : ""}`)),
        H("button", { disabled: leaving || !m.saved, style: { ...B.btn(`linear-gradient(135deg,${d.gold},${d.goldDim})`, "#000", m.saved ? 1 : .6), marginTop: 8 }, onClick: () => { setLeaving(true); Kn(`sessions/${code}/live/${myTeamId}`).set(null).catch(e => { setLeaving(false); report(e) }) } },
          m.saved ? m.knockout ? "Back to Playoffs \u2192" : "Continue to Season \u2192" : "Saving result\u2026")))
    }
    if (!(m.sides && m.sides[myTeamId]) && !flags(m)[myTeamId]) return lastXI.ok ? H(PreMatchOrder, {
      key: id, squad: squad(myTeamId), injured: injured(myTeamId), last: lastXI.v, ground: TEAM_GROUND[m.home],
      onSave: async (order, impact) => {
        await change(x => { x.sides = { ...x.sides, [myTeamId]: ENG.buildSide(squad(myTeamId), order, impact, ((lead.v || {})[myTeamId] || {}).captain) }; settle(x); return true });
        Kn(`sessions/${code}/lastXI/${myTeamId}`).set({ order, impact }).catch(report)
      }
    }) : page("Loading\u2026");
    const oppName = oppHuman ? Object.values(players).find(p => p.teamId === opp).name : Q[opp].name;
    const note = offline ? H("div", { style: { ...B.card, color: d.gold, fontSize: 12 } }, gone ? `${oppName} has dropped out \u2014 the computer is playing for them until they return.` : `${oppName} lost connection. Giving them a few seconds\u2026`) : null;
    if (!ENG.ready(m)) return page(note, H("div", { style: { textAlign: "center", paddingTop: 80 } }, H("div", { style: { fontSize: 40, marginBottom: 12 } }, "\u23F3"), H("div", { style: { color: d.soft } }, `Waiting for ${oppName} to pick their XI\u2026`)));
    const mineAuto = !!flags(m)[myTeamId], batting = m.battingTeam === myTeamId;
    const quick = H("button", { onClick: () => setAuto(true), style: { ...B.btn(d.faint, d.soft), marginTop: 14, fontSize: 13 } }, "\u23E9 Quick Sim Rest of Match");
    const hint = (t, c) => H("div", { key: t, style: { color: c } }, t);
    const opt = (key, click, left, right) => H("button", { key, onClick: click, style: { ...B.btn(d.cardHi, d.text), fontSize: 14, padding: "11px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left" } }, H("span", null, left), H("span", { style: { fontSize: 10, color: d.muted, textAlign: "right" } }, right));
    let ask;
    if (mineAuto) ask = H("div", { style: { textAlign: "center" } },
      H("div", { style: { fontSize: 13, color: d.soft, margin: "10px 0" } }, "\u23E9 Quick Sim is playing for you\u2026"),
      H("button", { onClick: () => setAuto(false), style: { ...B.btn(d.cardHi, d.text), fontSize: 13 } }, "Take back control"));
    else if (batting && !m.battingDecision) ask = H("div", null,
      H("div", { style: { ...B.label, color: d.gold, marginBottom: 8 } }, "Choose your shot for this ball"),
      ...ENG.shots().map(s => opt(s.key, () => decide("battingDecision", s.key), `${s.emoji} ${s.label}`, [s.wicket > 1.2 && hint("\u2191 risk", d.red), s.boundary > 1.2 && hint("\u2191 reward", d.gold), s.boundary < .8 && hint("\u2193 risk", d.blue)])), quick);
    else if (!batting && !m.bowlerChoice) {
      const done = ENG.curInn(m).bowlerOvers || {};
      ask = H("div", null, H("div", { style: { ...B.label, color: d.blue, marginBottom: 8 } }, `Pick bowler \u2014 over ${ENG.curInn(m).overs + 1}`),
        ...ENG.bowlers(m).sort((x, y) => y.bowl - x.bowl).map(p => opt(p.name, () => decide("bowlerChoice", p.name), `${p.name}${p.name === m.sides[myTeamId].captain ? " (C)" : ""}`, `BWL ${p.bowl} \u00b7 ${done[p.name] || 0}/4 overs`)), quick)
    } else if (!batting && !m.bowlerDelivery) {
      const b = ENG.sideNow(m, myTeamId).find(p => p.name === m.bowlerChoice) || { bowl: 60 };
      ask = H("div", null, H("div", { style: { ...B.label, color: d.blue, marginBottom: 8 } }, "Choose this ball\u2019s delivery"),
        ...ENG.deliveriesFor(b).map(x => { const bad = x.risk && b.bowl < x.risk.threshold; return opt(x.key, () => decide("bowlerDelivery", x.key), `${x.emoji} ${x.label}`, bad ? hint("\u26a0\ufe0f may misfire", d.red) : [x.wicket > 1.2 && hint("\u2191 wkt", d.green), x.boundary > 1.2 && hint("\u2191 bdry", d.red), x.boundary < .8 && hint("\u2193 bdry", d.blue)]) }), quick)
    } else ask = H("div", { style: { textAlign: "center" } }, H("div", { style: { fontSize: 13, color: d.muted, margin: "14px 0" } }, `Waiting for ${oppName}\u2026`), quick);
    return page(note, H(Scoreboard, { m }), ask)
  }

  function CapsTable({ code }) {
    const s = useLive(`sessions/${code}/stats`), L = ENG.leaders(s.v);
    const list = (title, color, rows, val) => H("div", { style: B.card }, H("div", { style: { ...B.label, color, marginBottom: 8 } }, title),
      ...(rows.length ? rows.slice(0, 10).map((x, i) => H("div", { key: x.team + x.name, style: { display: "flex", gap: 8, fontSize: 13, padding: "5px 0", borderBottom: `1px solid ${d.border}` } }, H("span", { style: { width: 18, color: d.muted } }, i + 1), H("span", { style: { flex: 1 } }, x.name, H("span", { style: { color: d.muted, fontSize: 11 } }, " " + x.team)), H("span", { style: { fontWeight: 700, color } }, val(x)))) : [H("div", { key: 0, style: { fontSize: 13, color: d.muted } }, "No matches played yet")]));
    return H("div", null, list("\u{1F7E7} Orange Cap \u2014 most runs", d.gold, L.bat, x => `${x.r} \u00b7 SR ${Math.round(100 * x.r / Math.max(1, x.b))}`), list("\u{1F7EA} Purple Cap \u2014 most wickets", d.purple, L.bowl, x => `${x.w} \u00b7 Econ ${(6 * x.r / Math.max(1, x.b)).toFixed(1)}`))
  }
  function ExitBar({ code, onExit }) {
    return H("div", { style: { maxWidth: 480, margin: "0 auto", height: 32, padding: "0 14px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, color: d.muted, background: d.bg } },
      H("span", null, "Game ", H("b", { style: { color: d.soft, letterSpacing: 1 } }, code)),
      H("a", { href: reportLink(), onClick: e => { e.currentTarget.href = reportLink() }, target: "_blank", rel: "noopener noreferrer", style: { marginLeft: "auto", marginRight: 14, color: d.soft, fontSize: 11 } }, "Report a problem"),
      H("button", { onClick: () => window.confirm("Leave this game? It is saved \u2014 you can come back from the main screen.") && onExit(), style: { background: "none", border: `1px solid ${d.border}`, borderRadius: 8, color: d.soft, fontSize: 11, padding: "4px 10px", fontFamily: "inherit" } }, "Exit game"))
  }
