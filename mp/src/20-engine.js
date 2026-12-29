  // ===== CRICKET ENGINE ======================================================
  // Pure rules: no screens, no database. A match is one plain object; every
  // function changes the copy it is given and says whether anything happened.
  // Human matches, AI-v-AI matches and playoffs all run through here.
  const ENG = (() => {
    const DELIVERIES = {
      yorker: {
        label: "Yorker",
        emoji: "\ud83c\udfaf",
        pace: true,
        wicket: 1.45,
        boundary: .55,
        dot: 1.35,
        risk: {
          threshold: 68,
          misfire: {
            boundary: 2.1,
            wicket: .4
          }
        }
      },
      short_pitch: {
        label: "Short Pitch",
        emoji: "\ud83d\udca5",
        pace: true,
        wicket: 1.3,
        boundary: 1.4,
        dot: .85,
        risk: {
          threshold: 62,
          misfire: {
            boundary: 1.8,
            wicket: .7
          }
        }
      },
      outswing: {
        label: "Outswing",
        emoji: "\ud83c\udf00",
        pace: true,
        wicket: 1.25,
        boundary: .8,
        dot: 1.2,
        risk: {
          threshold: 60,
          misfire: {
            boundary: 1.3,
            wicket: .8
          }
        }
      },
      seam_up: {
        label: "Seam Up",
        emoji: "\u26a1",
        pace: true,
        wicket: 1.1,
        boundary: .9,
        dot: 1.1,
        risk: {
          threshold: 55,
          misfire: {
            boundary: 1.1,
            wicket: .95
          }
        }
      },
      tossed_up: {
        label: "Tossed Up",
        emoji: "\ud83d\udd04",
        pace: false,
        wicket: 1.35,
        boundary: 1.2,
        dot: .9,
        risk: {
          threshold: 60,
          misfire: {
            boundary: 1.5,
            wicket: .6
          }
        }
      },
      flat: {
        label: "Flat & Fast",
        emoji: "\u27a1\ufe0f",
        pace: false,
        wicket: .8,
        boundary: .75,
        dot: 1.3,
        risk: {
          threshold: 55,
          misfire: {
            boundary: 1,
            wicket: .9
          }
        }
      },
      googly: {
        label: "Googly",
        emoji: "\ud83c\udfb2",
        pace: false,
        skillReq: 72,
        wicket: 1.6,
        boundary: .7,
        dot: 1.15,
        risk: {
          threshold: 72,
          misfire: {
            boundary: 1.8,
            wicket: .5
          }
        }
      },
      arm_ball: {
        label: "Arm Ball",
        emoji: "\u2197\ufe0f",
        pace: false,
        wicket: 1.15,
        boundary: .85,
        dot: 1.1,
        risk: {
          threshold: 60,
          misfire: {
            boundary: 1.2,
            wicket: .9
          }
        }
      }
    };
    const SHOT_TYPES = {
      defensive: {
        label: "Defensive",
        emoji: "\ud83d\udee1\ufe0f",
        wicket: .5,
        boundary: .4,
        runBoost: .75,
        risk: null
      },
      nudge: {
        label: "Nudge / Rotate",
        emoji: "\u2194\ufe0f",
        wicket: .75,
        boundary: .6,
        runBoost: .9,
        risk: null
      },
      balanced: {
        label: "Balanced",
        emoji: "\u2696\ufe0f",
        wicket: 1,
        boundary: 1,
        runBoost: 1,
        risk: null
      },
      aggressive: {
        label: "Aggressive",
        emoji: "\ud83d\udcaa",
        wicket: 1.3,
        boundary: 1.5,
        runBoost: 1.25,
        risk: {
          threshold: 65,
          misfire: {
            wicket: 1.7,
            boundary: 1.9
          }
        }
      },
      loft: {
        label: "Loft / Six Hit",
        emoji: "\ud83d\ude80",
        wicket: 1.8,
        boundary: 2.2,
        runBoost: 1.55,
        risk: {
          threshold: 70,
          misfire: {
            wicket: 2.4,
            boundary: 2.8
          }
        }
      }
    };

    const SPIN = () => typeof g1 !== "undefined" ? g1 : new Set();
    // The match rules. A match gets them at the toss (m.ov), so one that began under
    // the old 20-over rules can still be finished under those.
    const OVERS = 7, FACES = 15, DOUBLES = 2;
    const maxOvers = m => m.ov || 20;
    const faces = m => m.ov ? FACES : Infinity;
    const ballsLeft = (m, inn) => maxOvers(m) * 6 - balls(inn);
    // Overs this player may still bowl: any two of the eleven can bowl 2, the rest 1.
    function oversLeft(m, name) {
      const done = curInn(m).bowlerOvers || {}, n = done[name] || 0;
      if (!m.ov) return 4 - n;
      const two = Object.values(done).filter(x => x > 1).length < DOUBLES;
      return Math.max(0, (two ? 2 : 1) - n);
    }
    const isWK = p => p.role === "WK" || p.role === "WKB";
    const canBowl = p => p.bowl >= 52 || p.role === "BOWL";
    const other = (m, t) => t === m.home ? m.away : m.home;
    const curInn = m => m.inn2 || m.inn1;
    const balls = inn => inn ? (inn.overs || 0) * 6 + (inn.curBallInOver || 0) : 0;
    const total = inn => inn ? (inn.total || 0) + (inn.curOverRuns || 0) : 0;
    const wkts = inn => inn ? (inn.wickets || 0) + (inn.curOverWkts || 0) : 0;
    const oversText = inn => Math.floor(balls(inn) / 6) + "." + balls(inn) % 6;
    const slim = p => ({ name: p.name, role: p.role, bat: p.bat || 40, bowl: p.bowl || 10 });
    const newInn = () => ({ total: 0, wickets: 0, overs: 0, curBallInOver: 0, curOverRuns: 0, curOverWkts: 0 });

    // A sensible balanced eleven: keeper, batters, all-rounders, bowlers.
    function pickXI(squad, injured) {
      const all = (squad || []).filter(Boolean);
      const fit = all.filter(p => !(injured && injured[p.name]));
      const pool = fit.length >= 11 ? fit : all;
      const xi = [], add = (list, n) => list.filter(p => !xi.includes(p)).slice(0, n).forEach(p => xi.length < 11 && xi.push(p));
      const byBat = [...pool].sort((x, y) => y.bat - x.bat), byBowl = [...pool].sort((x, y) => y.bowl - x.bowl);
      const best = [...pool].sort((x, y) => Math.max(y.bat, y.bowl) - Math.max(x.bat, x.bowl));
      add(byBat.filter(isWK), 1);
      add(byBat.filter(p => p.role === "BAT"), 4);
      add(byBowl.filter(p => p.role === "BOWL"), 4);
      add(best.filter(p => p.role === "AR"), 2);
      const short = 5 - xi.filter(canBowl).length;
      if (short > 0) add(byBowl, short);
      add(best, 11);
      const order = [...xi].sort((x, y) => y.bat - x.bat);
      return { order: order.map(p => p.name) };
    }
    function buildSide(squad, order, captain) {
      const find = n => (squad || []).find(p => p.name === n);
      return { xi: order.map(find).filter(Boolean).map(slim), captain: captain || null };
    }
    function newMatch(id, home, away, rng) {
      return { id, home, away, phase: "toss", tossWinner: rng() < .5 ? home : away, inn1: newInn() };
    }
    // Only matches begun under the old rules can still have an impact player.
    const sideNow = (m, team) => {
      const s = m.sides && m.sides[team];
      if (!s) return [];
      return m.inn2 && s.impact ? [...s.xi, s.impact] : s.xi || [];
    };
    const ready = m => !!(m.sides && m.sides[m.home] && m.sides[m.away]);

    function toss(m, bat) {
      if (m.phase !== "toss") return false;
      m.battingTeam = bat ? m.tossWinner : other(m, m.tossWinner);
      m.bowlingTeam = other(m, m.battingTeam);
      m.tossChoice = bat ? "bat" : "bowl";
      m.phase = "playing";
      m.ov = OVERS;
      return true;
    }
    function bowlers(m) {
      const inn = curInn(m), side = sideNow(m, m.bowlingTeam);
      const legal = p => p.name !== inn.lastOverBowler && oversLeft(m, p.name) > 0;
      if (m.ov) return side.filter(legal); // anyone in the eleven may bowl
      const main = side.filter(p => canBowl(p) && legal(p));
      if (main.length) return main;
      // Specialists all bowled out: the best part-timers have to fill in.
      return side.filter(legal).sort((x, y) => y.bowl - x.bowl).slice(0, 3);
    }
    const deliveriesFor = b => Object.entries(DELIVERIES).filter(([, v]) => v.pace === !SPIN().has(b && b.name) && (!v.skillReq || b.bowl >= v.skillReq)).map(([key, v]) => ({ key, ...v }));
    const shots = () => Object.entries(SHOT_TYPES).map(([key, v]) => ({ key, ...v }));
    const byName = (list, n) => list.find(p => p.name === n);
    const striker = m => curInn(m).striker || (sideNow(m, m.battingTeam)[0] || {}).name;
    const nonStriker = m => curInn(m).nonStriker || (sideNow(m, m.battingTeam)[1] || {}).name;

    function weighted(opts, rng) {
      let r = rng() * opts.reduce((s, o) => s + o[1], 0);
      for (const o of opts) if ((r -= o[1]) <= 0) return o[0];
      return opts[opts.length - 1][0];
    }
    const NEED = [13, 16]; // runs an over the computer bats for when setting a target
    const CHASE = 4;
    function aiShot(m, rng) {
      const inn = curInn(m), left = ballsLeft(m, inn), down = wkts(inn);
      const bat = (byName(sideNow(m, m.battingTeam), striker(m)) || {}).bat || 50;
      const going = faces(m) - (((inn.bat || {})[striker(m)] || {}).b || 0);
      let need = m.target ? (m.target - total(inn)) / Math.max(1, left) * 6 : m.ov ? left <= 12 ? NEED[1] : NEED[0] : left < 30 ? 11 : left > 84 ? 8.5 : 7.5;
      // Seven overs leave no time to pace a chase.
      if (m.ov && m.target && need > 5) need += CHASE;
      // His last few balls before he must retire: nothing to protect.
      if (m.ov && going <= 3 && need > 6) need += 3;
      const push = Math.max(0, Math.min(1, (need - 5) / 9)) * (down >= 7 && left > maxOvers(m) * 1.2 ? .45 : 1);
      return weighted([
        ["defensive", bat < 40 ? 2 : .5 * (1 - push)],
        ["nudge", 2.2 * (1 - push) + .3],
        ["balanced", 3],
        ["aggressive", bat < 65 ? .3 : 3 * push + .4],
        ["loft", bat < 70 ? .1 : 1.5 * push * push]
      ], rng);
    }
    function aiBowler(m, rng) {
      const l = bowlers(m).sort((x, y) => y.bowl - x.bowl).slice(0, 4);
      return weighted(l.map((p, i) => [p.name, 5 - i]), rng);
    }
    function aiDelivery(m, rng) {
      const b = byName(sideNow(m, m.bowlingTeam), m.bowlerChoice) || { bowl: 60 };
      return weighted(deliveriesFor(b).map(x => [x.key, x.risk && b.bowl < x.risk.threshold ? .2 : 1]), rng);
    }
    // Wickets are cheap in a short match, so big shots carry more risk there.
    // Otherwise hitting every ball in the air would beat any other plan.
    const RISK = 2.2, LIVELY = 1.15;
    function resolveBall(batter, bowler, shotKey, deliveryKey, rng, short) {
      const batSkill = (batter?.bat || 60) / 100,
        bowlSkill = (bowler?.bowl || 60) / 100;
      let dWicket = 1,
        dBoundary = 1;
      if (deliveryKey && DELIVERIES[deliveryKey]) {
        const d0 = DELIVERIES[deliveryKey],
          misfire = d0.risk && bowler.bowl < d0.risk.threshold;
        dWicket = misfire ? d0.risk.misfire.wicket : d0.wicket;
        dBoundary = misfire ? d0.risk.misfire.boundary : d0.boundary
      }
      let sWicket = 1,
        sBoundary = 1,
        runBoost = 1;
      if (shotKey && SHOT_TYPES[shotKey]) {
        const s0 = SHOT_TYPES[shotKey],
          smisfire = s0.risk && (batter?.bat || 60) < s0.risk.threshold;
        sWicket = smisfire ? s0.risk.misfire.wicket : s0.wicket;
        sBoundary = smisfire ? s0.risk.misfire.boundary : s0.boundary;
        runBoost = s0.runBoost
      }
      const boundaryMult = dBoundary * sBoundary;
      // Tuned against thousands of simulated games so a normal innings lands
      // near the pitch reports (150-180), not 86 all out as it used to.
      const wicketChance = Math.min(.45, (.004 + bowlSkill * .042) * Math.pow(dWicket, 1.55) * Math.pow(sWicket, short ? RISK : 1.55) * (1.35 - batSkill * .5));
      if (rng() < wicketChance) return {
        runs: 0,
        r: "W"
      };
      const edge = batSkill * (1.3 - bowlSkill * .5) * Math.sqrt(runBoost), reach = Math.pow(boundaryMult, .8) * (short ? LIVELY : 1);
      const four = .19 * edge * reach, six = .09 * edge * edge * reach, dot = Math.max(.1, .5 - .25 * edge);
      const roll = rng(), rest = Math.max(.1, 1 - four - six - dot);
      const runs = roll < six ? 6 : roll < six + four ? 4 : roll < six + four + dot ? 0 : (roll - six - four - dot) / rest < .8 ? 1 : (roll - six - four - dot) / rest < .98 ? 2 : 3;
      return {
        runs,
        r: runs === 4 ? "4" : runs === 6 ? "6" : runs === 0 ? "\u00b7" : String(runs)
      }
    }
    // Resolves one ball. Only ever runs when BOTH sides have decided.
    function ball(m, rng) {
      if (m.phase !== "playing" || !m.battingDecision || !m.bowlerChoice || !m.bowlerDelivery) return false;
      const inn = curInn(m), batSide = sideNow(m, m.battingTeam), bowlSide = sideNow(m, m.bowlingTeam);
      const lift = (p, team, k) => p.name === m.sides[team].captain ? { ...p, [k]: p[k] + 4 } : p;
      const bt = byName(batSide, striker(m)) || batSide[0], bw = byName(bowlSide, m.bowlerChoice) || bowlSide[0];
      let st = striker(m), ns = nonStriker(m), next = inn.nextBatIdx || 2;
      const res = resolveBall(lift(bt, m.battingTeam, "bat"), lift(bw, m.bowlingTeam, "bowl"), m.battingDecision, m.bowlerDelivery, rng, !!m.ov);
      const out = res.r === "W";
      const bs = { r: 0, b: 0, f: 0, s: 0, ...((inn.bat || {})[bt.name]) }, bf = { b: 0, r: 0, w: 0, ...((inn.bowl || {})[bw.name]) };
      bs.b++; bf.b++;
      if (out) { bs.out = true; bf.w++ } else {
        bs.r += res.runs; bf.r += res.runs;
        if (res.runs === 4) bs.f++;
        if (res.runs === 6) bs.s++
      }
      inn.bat = { ...inn.bat, [bt.name]: bs };
      inn.bowl = { ...inn.bowl, [bw.name]: bf };
      inn.curOverRuns = (inn.curOverRuns || 0) + res.runs;
      inn.curOverWkts = (inn.curOverWkts || 0) + (out ? 1 : 0);
      inn.curBallInOver = (inn.curBallInOver || 0) + 1;
      // Fifteen balls and he makes way for the next batter. It is not a wicket.
      const retired = !out && bs.b >= faces(m);
      if (retired) bs.ret = true;
      const last = { r: res.r, bat: bt.name, bowl: bw.name, ...(retired ? { ret: true } : {}) };
      inn.log = [...(inn.log || []), last];
      inn.lastBall = last;
      const down = wkts(inn), allOut = down >= 10 || (out || retired) && next >= batSide.length;
      if (out && !allOut) st = batSide[next++].name;
      else {
        if (retired && !allOut) st = batSide[next++].name;
        if (res.runs % 2) [st, ns] = [ns, st]
      }
      const chased = !!m.target && total(inn) >= m.target;
      const overDone = inn.curBallInOver >= 6;
      if (overDone) {
        inn.overs++;
        inn.total += inn.curOverRuns;
        inn.wickets += inn.curOverWkts;
        inn.lastOver = inn.log;
        inn.lastOverBowler = bw.name;
        inn.bowlerOvers = { ...inn.bowlerOvers, [bw.name]: ((inn.bowlerOvers || {})[bw.name] || 0) + 1 };
        inn.log = null;
        inn.curBallInOver = inn.curOverRuns = inn.curOverWkts = 0;
        [st, ns] = [ns, st];
        m.bowlerChoice = null
      }
      inn.striker = st; inn.nonStriker = ns; inn.nextBatIdx = next;
      m.battingDecision = null; m.bowlerDelivery = null;
      if (!(allOut || chased || inn.overs >= maxOvers(m))) return true;
      inn.allOut = allOut;
      m.bowlerChoice = null;
      if (!m.inn2) {
        m.target = total(inn) + 1;
        m.inn2 = newInn();
        [m.battingTeam, m.bowlingTeam] = [m.bowlingTeam, m.battingTeam]
      } else finish(m, rng);
      return true
    }
    function finish(m, rng) {
      const chase = m.battingTeam, def = m.bowlingTeam, a = total(m.inn1), b = total(m.inn2), nm = t => typeof Q !== "undefined" ? Q[t].name : t;
      m.phase = "done";
      if (b > a) {
        const w = 10 - wkts(m.inn2);
        m.winner = chase; m.result = `${nm(chase)} won by ${w} wicket${w === 1 ? "" : "s"}`
      } else if (a > b) {
        m.winner = def; m.result = `${nm(def)} won by ${a - b} run${a - b === 1 ? "" : "s"}`
      } else if (m.knockout) {
        m.winner = m.home; m.result = `Match tied \u2014 ${nm(m.home)} go through (higher league finish)`
      } else { m.winner = "TIE"; m.result = "Match tied" }
      // Occasional injury, decided once here so every phone agrees on it.
      m.hurt = {};
      [m.home, m.away].forEach(t => {
        if (rng() < .16) {
          const l = m.sides[t].xi, v = l[Math.floor(rng() * l.length)];
          m.hurt[t] = { name: v.name, games: 1 + Math.floor(rng() * 2) }
        }
      })
    }
    // Moves a match along as far as possible without a human decision, one over
    // at most. auto(team) = nobody is there to decide for that team;
    // side(team) = that team's automatic eleven.
    function advance(m, auto, side, rng) {
      let did = false;
      if (m.phase === "toss") return auto(m.tossWinner) ? toss(m, rng() < .5) : false;
      if (m.phase !== "playing") return false;
      [m.home, m.away].forEach(t => {
        if (!(m.sides && m.sides[t]) && auto(t)) {
          const s = side(t);
          if (s && s.xi.length >= 11) { m.sides = { ...m.sides, [t]: s }; did = true }
        }
      });
      if (!ready(m)) return did;
      const inn = m.inn2 ? 2 : 1, over = curInn(m).overs;
      while (m.phase === "playing" && (m.inn2 ? 2 : 1) === inn && curInn(m).overs === over) {
        if (auto(m.bowlingTeam)) {
          if (!m.bowlerChoice) { m.bowlerChoice = aiBowler(m, rng); did = true }
          if (!m.bowlerDelivery) { m.bowlerDelivery = aiDelivery(m, rng); did = true }
        }
        if (auto(m.battingTeam) && !m.battingDecision) { m.battingDecision = aiShot(m, rng); did = true }
        if (!ball(m, rng)) break;
        did = true
      }
      return did
    }
    function simulate(m, side, rng) {
      for (let i = 0; i < 60 && m.phase !== "done"; i++) advance(m, () => true, side, rng);
      return m
    }
    // --- what gets saved after a match -------------------------------------
    function record(m) {
      const inn = t => {
        const first = m.inn1, chaser = m.battingTeam, i = t === chaser ? m.inn2 : first;
        return { r: total(i), w: wkts(i), b: balls(i), q: i.allOut ? maxOvers(m) * 6 : balls(i) }
      };
      const bat = [], bowl = [];
      [[m.inn1, m.bowlingTeam], [m.inn2, m.battingTeam]].forEach(([i, t]) => {
        const o = other(m, t);
        Object.entries(i.bat || {}).forEach(([n, s]) => bat.push({ n, t, r: s.r, b: s.b, f: s.f, s: s.s, o: s.out ? 1 : 0 }));
        Object.entries(i.bowl || {}).forEach(([n, s]) => bowl.push({ n, t: o, w: s.w, r: s.r, b: s.b }))
      });
      return { score: { [m.home]: inn(m.home), [m.away]: inn(m.away) }, stats: { bat, bowl } }
    }
    // The league table is always worked out from the results themselves, so it
    // can never drift out of step with them.
    function table(fixtures, teams) {
      const T = {};
      teams.forEach(t => T[t] = { id: t, p: 0, w: 0, l: 0, d: 0, pts: 0, nrr: 0, _: [0, 0, 0, 0] });
      Object.values(fixtures || {}).forEach(x => {
        if (!x || !x.result) return;
        [[x.home, x.away], [x.away, x.home]].forEach(([t, o]) => {
          const R = T[t];
          R.p++;
          if (x.winner === t) { R.w++; R.pts += 2 } else if (x.winner === "TIE") { R.d++; R.pts++ } else R.l++;
          if (x.score) [x.score[t].r, x.score[t].q, x.score[o].r, x.score[o].q].forEach((v, i) => R._[i] += v)
        })
      });
      return Object.values(T).map(({ _: s, ...R }) => ({ ...R, nrr: s[1] && s[3] ? Math.round((s[0] / s[1] - s[2] / s[3]) * 6000) / 1000 : 0 }))
        .sort((x, y) => y.pts - x.pts || y.w - x.w || y.nrr - x.nrr || (x.id < y.id ? -1 : 1))
    }
    function leaders(stats) {
      const B = {}, W = {}, sum = (D, x, ks) => { const e = D[x.t + x.n] = D[x.t + x.n] || { name: x.n, team: x.t, m: 0 }; e.m++; ks.forEach(k => e[k] = (e[k] || 0) + (x[k] || 0)) };
      Object.values(stats || {}).forEach(s => {
        Object.values(s.bat || {}).forEach(x => sum(B, x, ["r", "b", "f", "s", "o"]));
        Object.values(s.bowl || {}).forEach(x => sum(W, x, ["w", "r", "b"]))
      });
      return {
        bat: Object.values(B).sort((x, y) => y.r - x.r || x.b - y.b),
        bowl: Object.values(W).sort((x, y) => y.w - x.w || x.r / x.b - y.r / y.b)
      }
    }
    function bracket(po) {
      const s = po && po.seeds, r = po && po.res || {};
      if (!s) return null;
      const L = (k, a, b) => r[k] ? r[k].winner === a ? b : a : null, rank = (a, b) => a && b ? s.indexOf(a) < s.indexOf(b) ? [a, b] : [b, a] : [a, b];
      const q2 = rank(L("qf1", s[0], s[1]), r.eli ? r.eli.winner : null);
      const fi = rank(r.qf1 ? r.qf1.winner : null, r.qf2 ? r.qf2.winner : null);
      const mk = (label, [t1, t2], x) => ({ label, t1, t2, winner: x ? x.winner : null, result: x ? x.result : null });
      return { qf1: mk("Qualifier 1", [s[0], s[1]], r.qf1), eli: mk("Eliminator", [s[2], s[3]], r.eli), qf2: mk("Qualifier 2", q2, r.qf2), final: mk("Final \u{1F3C6}", fi, r.final) }
    }
    return { OVERS, FACES, maxOvers, faces, ballsLeft, oversLeft, DELIVERIES, SHOT_TYPES, isWK, canBowl, curInn, balls, total, wkts, oversText, pickXI, buildSide, newMatch, sideNow, ready, toss, bowlers, deliveriesFor, shots, striker, nonStriker, ball, advance, simulate, record, table, leaders, bracket, other }
  })();
