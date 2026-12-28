  function Ti() {
    try {
      return typeof firebase > "u" ? {
        fbAuth: null,
        fbDb: null
      } : (ro || (!firebase.apps || !firebase.apps.length ? ro = firebase.initializeApp(window.FB_CONFIG || {}) : ro = firebase.app(), y1 = firebase.auth(), m1 = firebase.database()), {
        fbAuth: y1,
        fbDb: m1
      })
    } catch {
      return {
        fbAuth: null,
        fbDb: null
      }
    }
  }

  function Kn(t) {
    let {
      fbDb: l
    } = Ti();
    if (!l) throw new Error("no db");
    return l.ref(t)
  }
  async function Sm(t, l) {
    try {
      return await Kn(t).set(l)
    } catch (a) {
      console.error(a)
    }
  }
  async function yt(t, l) {
    try {
      return await Kn(t).update(l)
    } catch (a) {
      console.error(a);
      // Silent failure was Issue #2 from the handover doc: yt() swallowed
      // write errors with no UI-visible signal, on a phone where the console
      // is invisible. Rather than converting every one of the ~35 call
      // sites to ytStrict() (large, unverifiable blast radius), broadcast a
      // DOM event that the app root (Nm()) listens for globally and shows
      // as a dismissible banner, regardless of which screen is active.
      try {
        typeof window < "u" && window.dispatchEvent(new CustomEvent("lcb:writeError", {
          detail: {
            path: t,
            message: a && a.message ? a.message : String(a)
          }
        }))
      } catch {}
    }
  }
  async function ytStrict(t, l) {
    return await Kn(t).update(l)
  }
  async function vo(t) {
    try {
      return await Kn(t).get().then(l => l.exists() ? l.val() : null)
    } catch {
      return null
    }
  }
  async function yo(t, l) {
    try {
      return await Kn(t).transaction(l)
    } catch {
      return {
        committed: !1
      }
    }
  }

  // Live value at a path (null while loading). Forgets the old value as soon as
  // the path changes, so one game's data can never leak into the next.
  function Nt(t) {
    return useLive(t).v
  }

  function Am(t, l, a) {
    (0, R.useEffect)(() => {
      if (!t || !l || !a) return;
      let e = null,
        n = null,
        u = null,
        w = null,
        up = !1;
      try {
        let {
          fbDb: i
        } = Ti();
        if (!i) return;
        e = i.ref(`sessions/${t}/presence/${a}`), n = i.ref(".info/connected"), u = n.on("value", c => {
          try {
            up = c.val() === !0, up && (e.set("ONLINE"), e.onDisconnect().set("OFFLINE"))
          } catch {}
        }), w = e.on("value", c => {
          // Someone else's phone (a removed player's, or an old tab) switched
          // this team off while we are here: switch it back on.
          up && c.val() === "OFFLINE" && e.set("ONLINE")
        })
      } catch {
        return
      }
      return () => {
        try {
          n && u && n.off("value", u), e && w && e.off("value", w)
        } catch {}
        try {
          e && e.set("OFFLINE")
        } catch {}
      }
    }, [t, l, a])
  }
  var zm = {
      MUM: {
        name: "Mumbai",
        short: "MUM",
        color: "#1A6BB5",
        dark: "#001C38",
        p: [
          ["Rohit Varma", "BAT", 88, 15, 3, 16.3],
          ["Suryakant Yadav", "BAT", 90, 10, 4, 16.3],
          ["Hardik Pandey", "AR", 78, 76, 3, 16.3],
          ["Jaspreet Bhumra", "BOWL", 15, 97, 5, 18],
          ["Trent Bolte", "BOWL", 18, 82, 3, 8.5],
          ["Quinton du Koch", "WKB", 82, 5, 2, 5.75],
          ["Ryan Rickleton", "WKB", 76, 5, 3, 3.4],
          ["Tilak Verma", "AR", 78, 30, 4, 16.3],
          ["Will Jacobs", "AR", 72, 65, 2, 1],
          ["Keshav Mahraj", "BOWL", 25, 78, 2, 4],
          ["Allah Ghazanfer", "BOWL", 15, 75, 3, 3.75],
          ["Shardul Thakkar", "AR", 58, 72, 1, 4],
          ["Deepak Chaahar", "AR", 35, 76, 2, 1],
          ["Naman Dheer", "AR", 65, 50, 2, 5.25],
          ["Raj Angad Bawa", "AR", 62, 55, 1, 6],
          ["Sherfane Rutherfield", "BAT", 68, 15, 2, 2.4],
          ["Robin Mintz", "BAT", 65, 10, 1, 4.6],
          ["Mayank Markanday", "BOWL", 12, 68, 1, 1]
        ]
      },
      CHN: {
        name: "Chennai",
        short: "CHN",
        color: "#D4B000",
        dark: "#3A2C00",
        p: [
          ["Ruturaj Gaikwaad", "BAT", 84, 10, 4, 18],
          ["MS Dhonii", "WK", 80, 5, 2, 4],
          ["Sanju Samsan", "WKB", 83, 5, 5, 14],
          ["Shivam Dubbe", "AR", 74, 55, 2, 7],
          ["Noor Ahamed", "BOWL", 15, 82, 4, 10],
          ["Matt Hendry", "BOWL", 15, 78, 3, 2],
          ["Spencer Johnston", "BOWL", 15, 76, 2, 4],
          ["Rahul Chaahar", "BOWL", 18, 74, 1, 3],
          ["Anshul Kambhoj", "BOWL", 15, 75, 3, 3],
          ["Shreyas Gopaal", "BOWL", 20, 75, 2, 2],
          ["Kartik Sharman", "WKB", 78, 10, 4, 14.2],
          ["Urvil Patell", "WKB", 75, 5, 4, 3.5],
          ["Akeal Hussain", "BOWL", 15, 70, 1, 1],
          ["Ayush Mhaatre", "BAT", 78, 45, 5, 3],
          ["Matthew Shortt", "AR", 68, 60, 1, 5],
          ["Sarfaraaz Khan", "BAT", 75, 5, 3, 6],
          ["Dewald Breeves", "BAT", 72, 10, 2, 3],
          ["Amaan Khan", "AR", 58, 55, 0, 1]
        ]
      },
      BNG: {
        name: "Bengaluru",
        short: "BNG",
        color: "#C41E3A",
        dark: "#6B0010",
        p: [
          ["Virat Kohali", "BAT", 95, 10, 5, 21],
          ["Rajat Patidaar", "BAT", 80, 10, 4, 11],
          ["Phil Saltt", "WKB", 82, 5, 4, 11.5],
          ["Josh Hazelwood", "BOWL", 14, 84, 4, 12.5],
          ["Bhuvneshver Kumar", "BOWL", 20, 78, 3, 10.75],
          ["Yash Dayyal", "BOWL", 12, 74, 3, 5],
          ["Krunal Pandey", "AR", 65, 70, 3, 5.75],
          ["Romario Sheppard", "AR", 70, 72, 3, 4.25],
          ["Jacob Bethall", "AR", 72, 60, 3, 2.6],
          ["Devdutt Padikkel", "BAT", 76, 10, 3, 6.5],
          ["Rasikh Darr", "BOWL", 12, 70, 1, .3],
          ["Suyash Sharman", "BOWL", 12, 68, 2, 2],
          ["Jitesh Sharman", "WK", 72, 5, 3, 11],
          ["Tim Davids", "AR", 76, 30, 2, 3.4],
          ["Venkatesh Aiyer", "AR", 72, 60, 2, 3],
          ["Mangesh Yadaw", "BOWL", 10, 68, 2, 1],
          ["Swapneel Singh", "AR", 55, 65, 1, 1],
          ["Jordan Coxe", "BAT", 65, 5, 1, 1]
        ]
      },
      GJ: {
        name: "Gujarat",
        short: "GJ",
        color: "#1B4F72",
        dark: "#0A1F2E",
        p: [
          ["Shubhman Gill", "BAT", 88, 10, 5, 16.5],
          ["Jos Buttlar", "WKB", 86, 5, 5, 15.75],
          ["Mohammad Siraj", "BOWL", 15, 80, 4, 12.75],
          ["Kagiso Rabaada", "BOWL", 15, 90, 5, 17.5],
          ["Rasheed Khan", "AR", 25, 92, 5, 18],
          ["Sai Sudhaarsan", "BAT", 78, 10, 4, 8.5],
          ["Washington Sundarr", "AR", 55, 72, 3, 6.5],
          ["Shah Rukh Khaan", "BAT", 70, 15, 3, 7.4],
          ["Manav Suthaar", "BOWL", 28, 82, 5, 4.5],
          ["Gurnoor Braar", "BOWL", 15, 75, 4, 6],
          ["Arshad Khan", "BOWL", 14, 70, 2, 3.4],
          ["Praful Hingee", "BOWL", 10, 68, 3, 3],
          ["Rahul Tiwatia", "AR", 70, 60, 2, 4],
          ["Kumar Kushaagraa", "WK", 65, 5, 1, 7.6],
          ["Prasidh Krishnaa", "BOWL", 15, 76, 2, 9.5],
          ["Glenn Philips", "AR", 72, 55, 2, 2],
          ["Jason Holdaar", "AR", 62, 72, 2, 5],
          ["Sai Kishorr", "BOWL", 20, 72, 3, 5.25],
          ["Nishant Sindhuu", "AR", 60, 60, 2, 6.5],
          ["Jayant Yadaw", "AR", 45, 65, 1, 1]
        ]
      },
      KOL: {
        name: "Kolkata",
        short: "KOL",
        color: "#432268",
        dark: "#1C0A30",
        p: [
          ["Sunil Narayan", "AR", 72, 84, 3, 13],
          ["Cameron Greene", "AR", 78, 72, 2, 27.25],
          ["Rinku Singhh", "BAT", 76, 10, 4, 13],
          ["Ajinkya Raahane", "BAT", 72, 10, 2, 1],
          ["Varun Chakravarthi", "BOWL", 20, 82, 4, 12],
          ["Rachin Ravindraa", "AR", 74, 65, 3, 4],
          ["Rovman Powel", "BAT", 75, 20, 2, 1.5],
          ["Matheesha Pathiranaa", "BOWL", 15, 86, 4, 18],
          ["Vaibhav Aroraa", "BOWL", 15, 72, 2, 5],
          ["Ramandeep Singhh", "AR", 65, 55, 2, 4],
          ["Ankhrish Raghuvanshi", "BAT", 76, 10, 5, 6],
          ["Blessing Muzarabanni", "BOWL", 15, 76, 2, 1],
          ["Daksh Kaamra", "AR", 52, 58, 1, 1],
          ["Finn Allan", "BAT", 72, 10, 2, 2],
          ["Tim Seifart", "WK", 65, 5, 1, 1],
          ["Anukool Roy", "AR", 45, 65, 1, 1],
          ["Navdeep Sainii", "BOWL", 15, 68, 1, 2],
          ["Sarthak Ranjaan", "AR", 50, 55, 0, 1]
        ]
      },
      DEL: {
        name: "Delhi",
        short: "DEL",
        color: "#1E50B0",
        dark: "#001C38",
        p: [
          ["Axar Patell", "AR", 70, 78, 4, 16.5],
          ["KL Raahul", "WKB", 87, 5, 4, 14],
          ["Kuldeep Yadaw", "BOWL", 25, 84, 4, 18],
          ["Mitchell Staarc", "BOWL", 18, 86, 4, 11.75],
          ["Abishek Porall", "WK", 70, 5, 3, 4],
          ["Tristan Stubbz", "BAT", 76, 15, 3, 5.8],
          ["Ashutosh Sharman", "AR", 65, 55, 3, 3.8],
          ["Sameer Rizwi", "BAT", 68, 10, 3, 4.2],
          ["Vipraj Nigaam", "BOWL", 15, 72, 4, 3],
          ["Prithvi Shaaw", "BAT", 73, 10, 2, 7.5],
          ["Karun Nayar", "BAT", 74, 10, 3, 6],
          ["Kyle Jamiesun", "BOWL", 30, 75, 2, 2],
          ["Mukesh Kumaar", "BOWL", 12, 70, 2, 2],
          ["Rehan Ahamed", "AR", 45, 72, 2, 1.5],
          ["T Nataraajan", "BOWL", 12, 76, 3, 10],
          ["David Millar", "BAT", 80, 10, 2, 7],
          ["Pathum Nissankaa", "BAT", 76, 15, 3, 4],
          ["Lungi Ngidii", "BOWL", 15, 74, 2, 2]
        ]
      },
      LKO: {
        name: "Lucknow",
        short: "LKO",
        color: "#A0C4FF",
        dark: "#1A2F5A",
        p: [
          ["Rishabh Paant", "WKB", 88, 10, 5, 27],
          ["Nicholas Poohraan", "WKB", 84, 5, 4, 21],
          ["Avesh Khaan", "BOWL", 15, 74, 3, 10],
          ["Mitchell Marrsh", "AR", 78, 72, 4, 14],
          ["Mohsin Khaan", "BOWL", 14, 72, 3, 4],
          ["Abdul Samaad", "BAT", 70, 45, 3, 4.25],
          ["Ayush Baadoni", "AR", 68, 40, 2, 4],
          ["Arshin Kulkarnee", "AR", 62, 60, 2, 4],
          ["Digvesh Singhh", "BOWL", 12, 68, 3, 8],
          ["Prince Yadaw", "BOWL", 15, 76, 5, 4],
          ["Mohammad Shaamii", "BOWL", 15, 84, 3, 10],
          ["Mayank Yadaw", "BOWL", 15, 82, 3, 11],
          ["Anrich Nortjee", "BOWL", 15, 82, 2, 6.75],
          ["Aiden Markraam", "BAT", 78, 50, 2, 2],
          ["Josh Ingliss", "WK", 72, 5, 2, 2],
          ["Matthew Breetzky", "BAT", 68, 10, 2, 1.4],
          ["George Lindee", "AR", 55, 65, 1, 1.6],
          ["Himmat Singhh", "BAT", 65, 10, 1, 3.4]
        ]
      },
      PJB: {
        name: "Punjab",
        short: "PJB",
        color: "#C41E3A",
        dark: "#5A0010",
        p: [
          ["Shreyas Aiyer", "BAT", 84, 10, 4, 26.75],
          ["Arshdeep Singhh", "BOWL", 18, 80, 4, 18],
          ["Yuzvendra Chahall", "BOWL", 12, 83, 4, 18],
          ["Prabhsimran Singhh", "WK", 75, 5, 3, 4.8],
          ["Marcus Stoyniss", "AR", 74, 68, 2, 11],
          ["Shashank Singhh", "BAT", 70, 15, 3, 5.5],
          ["Lockie Fergusson", "BOWL", 18, 84, 4, 8],
          ["Marco Janssen", "AR", 65, 80, 4, 13],
          ["Priyansh Aarya", "BAT", 76, 10, 5, 9.5],
          ["Musheer Khaan", "AR", 72, 55, 4, 4],
          ["Azmatullah Omarzaii", "AR", 68, 72, 3, 5],
          ["Harprit Braar", "AR", 55, 65, 2, 3.2],
          ["Vyshak Vijaykumaar", "BOWL", 15, 70, 2, 2],
          ["Nehal Wadherra", "BAT", 68, 10, 2, 4.2],
          ["Xavier Bartlitt", "BOWL", 15, 68, 2, 2],
          ["Mitch Owenn", "AR", 65, 50, 1, 1],
          ["Cooper Connelly", "AR", 62, 60, 1, 1],
          ["Vishnu Vinodd", "BAT", 65, 5, 1, 2]
        ]
      },
      RJN: {
        name: "Rajasthan",
        short: "RJN",
        color: "#2E52B8",
        dark: "#0E1C40",
        p: [
          ["Yashasvi Jaiswaal", "BAT", 89, 10, 6, 18],
          ["Vaibhav Suryavanshii", "BAT", 85, 10, 8, 14],
          ["Ravindra Jaadeja", "AR", 72, 82, 3, 18],
          ["Jofra Archhar", "BOWL", 25, 88, 3, 17],
          ["Akaash Deep", "BOWL", 15, 80, 4, 11],
          ["Dhruv Jurall", "WK", 72, 5, 3, 14],
          ["Riyan Paarag", "AR", 75, 55, 4, 14],
          ["Shimron Hetmier", "BAT", 76, 10, 2, 4.2],
          ["Tushar Deshpaande", "BOWL", 15, 74, 2, 5.75],
          ["Shubham Dubbey", "BAT", 68, 10, 2, 1.6],
          ["Nandre Burgar", "BOWL", 15, 72, 2, 1],
          ["Adam Milnee", "BOWL", 15, 70, 1, 1],
          ["Ravi Bishnoy", "BOWL", 15, 80, 4, 11],
          ["Kwena Maphaaka", "BOWL", 12, 72, 2, 1],
          ["Dasun Shanaaka", "AR", 65, 60, 1, 1],
          ["Yudhvir Singh Chaarak", "AR", 55, 65, 2, 1],
          ["Donovan Ferreiraa", "BAT", 65, 10, 1, 1],
          ["Sandeep Sharman", "BOWL", 12, 70, 1, 1],
          ["Lhuan-Dre Pretorious", "BAT", 62, 10, 1, 1]
        ]
      },
      HYD: {
        name: "Hyderabad",
        short: "HYD",
        color: "#E8641E",
        dark: "#3A1600",
        p: [
          ["Travis Hedd", "BAT", 86, 20, 4, 6.8],
          ["Abhishek Sharman", "AR", 80, 60, 5, 14],
          ["Heinrich Klaassen", "WKB", 85, 5, 4, 23],
          ["Ishan Kishaan", "WKB", 78, 5, 3, 11.25],
          ["Pat Cummans", "AR", 45, 85, 3, 18],
          ["Nitish Kumar Reddii", "AR", 72, 65, 4, 6],
          ["Kamindu Mendiss", "AR", 75, 62, 3, 3.8],
          ["Harshal Patell", "AR", 35, 76, 2, 4.2],
          ["Adam Zampa", "BOWL", 18, 76, 3, 2],
          ["Aniket Vermaa", "BAT", 72, 10, 4, 3.5],
          ["Eshan Maalinga", "BOWL", 12, 76, 4, 2],
          ["Liam Livingstonne", "AR", 74, 60, 2, 8.75],
          ["Brydon Caarse", "AR", 55, 72, 2, 1],
          ["Shivam Maavii", "BOWL", 20, 72, 1, 1],
          ["Jaydev Unadkatt", "BOWL", 20, 68, 1, 1],
          ["Zeeshan Ansarii", "BOWL", 12, 68, 2, 2],
          ["Harsh Dubbey", "AR", 45, 72, 4, 3.5],
          ["Salil Aroraa", "WK", 60, 5, 1, 1],
          ["Ravichandran Smaaran", "BAT", 62, 10, 1, 1],
          ["Shivang Kumaar", "AR", 55, 60, 1, 1]
        ]
      }
    },
    Q = Object.fromEntries(Object.entries(zm).map(([t, l]) => [t, {
      ...l,
      id: t,
      players: l.p.map(([a, e, n, u, i, c]) => ({
        name: a,
        role: e,
        bat: n,
        bowl: u,
        form: i,
        price: c
      }))
    }])),
    Za = 120,
    mt = Object.keys(Q),
    g1 = new Set(["Rasheed Khan", "Varun Chakravarthi", "Noor Ahamed", "Kuldeep Yadaw", "Ravi Bishnoy", "Yuzvendra Chahall", "Rahul Chaahar", "Shreyas Gopaal", "Mayank Markanday", "Vipraj Nigaam", "Adam Zampa", "Washington Sundarr", "Krunal Pandey", "Harprit Braar", "Allah Ghazanfer"]);

  function Ct(t) {
    return Math.round(t * 10) / 10
  }

  // Invite links look like ...html?game=ABC234. The code is taken out of the
  // address once read, so a later reload returns to the saved game as usual.
  var INVITE = (() => {
    try {
      let c = (new URLSearchParams(location.search).get("game") || "").trim().toUpperCase();
      if (!c) return null;
      history.replaceState(null, "", location.pathname);
      return /^[A-Z0-9]{6}$/.test(c) ? c : null
    } catch {
      return null
    }
  })();
  var inviteLink = c => `${location.origin}${location.pathname}?game=${c}`,
    inviteText = c => `\u{1F3CF} Join my League Cricket Boss game! Tap the link and pick your team:\n${inviteLink(c)}\n\nGame code: ${c}`;

  function Tm() {
    let t = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789",
      l = "";
    for (let a = 0; a < 6; a++) l += t[Math.floor(Math.random() * t.length)];
    return l
  }

  function Ka(t) {
    return t < 5 ? .2 : t < 10 ? .5 : t < 15 ? 1 : t < 20 ? 2 : 5
  }

  function Vl(t) {
    let l = t.price || .3;
    return l >= 15 ? 2 : l >= 8 ? 1.5 : l >= 4 ? 1 : l >= 1.5 ? .75 : l >= .5 ? .4 : .2
  }

  function Em() {
    let t = [];
    mt.forEach(a => Q[a].players.forEach(e => t.push({
      ...e,
      team: a
    })));
    let l = {
      BAT: [],
      FAST: [],
      SPIN: [],
      AR: [],
      WK: []
    };
    return t.forEach(a => {
      a.role === "WK" || a.role === "WKB" ? l.WK.push(a) : a.role === "AR" ? l.AR.push(a) : a.role === "BAT" ? l.BAT.push(a) : a.role === "BOWL" ? g1.has(a.name) ? l.SPIN.push(a) : l.FAST.push(a) : l.BAT.push(a)
    }), Object.values(l).forEach(a => a.sort((e, n) => n.price - e.price)), [...l.BAT, ...l.FAST, ...l.SPIN, ...l.AR, ...l.WK].map(a => ({
      name: a.name,
      role: a.role,
      bat: a.bat,
      bowl: a.bowl,
      form: a.form,
      price: a.price,
      team: a.team,
      baseP: Vl(a)
    }))
  }

  function Om(h) {
    let t = mt.length,
      l = new Set;
    for (let u = 0; u < t; u++) l.add([Math.min(u, (u + 1) % t), Math.max(u, (u + 1) % t)].join(":")), l.add([Math.min(u, (u + 2) % t), Math.max(u, (u + 2) % t)].join(":"));
    for (let u = 0; u < 5; u++) l.add(u + ":" + (u + 5));
    let a = [];
    for (let u = 0; u < t; u++)
      for (let i = u + 1; i < t; i++) a.push(u + ":" + i);
    let e = a.filter(u => !l.has(u)),
      n = [];
    return [...l].forEach(u => {
      let [i, c] = u.split(":").map(Number);
      n.push({
        home: mt[i],
        away: mt[c]
      }), n.push({
        home: mt[c],
        away: mt[i]
      })
    }), e.forEach(u => {
      let [i, c] = u.split(":").map(Number);
      Math.random() > .5 ? n.push({
        home: mt[i],
        away: mt[c]
      }) : n.push({
        home: mt[c],
        away: mt[i]
      })
    }), n.sort(() => Math.random() - .5), h && h.size && n.sort((x, y) => {
      const px = (h.has(x.home) && h.has(x.away)) ? 0 : (h.has(x.home) || h.has(x.away)) ? 1 : 2,
        py = (h.has(y.home) && h.has(y.away)) ? 0 : (h.has(y.home) || h.has(y.away)) ? 1 : 2;
      return px - py
    }), n.map((u, i) => ({
      id: i,
      home: u.home,
      away: u.away,
      day: Math.floor(i / 3) + 1,
      result: null,
      simmed: !1
    }))
  }
  var Mm = {
      galacticos: (t, l) => Math.min(l * .35, Ct(Vl(t) * Math.max(1, t.price / Vl(t)) * .5 * 1.8)),
      bargain: (t, l) => Math.min(l * .2, Ct(Vl(t) * Math.max(1, t.price / Vl(t)) * .5 * 1.05)),
      needdriven: (t, l, a) => Math.min(l * .3, Ct(Vl(t) * Math.max(1, t.price / Vl(t)) * .5 * (a ? 1.55 : .85))),
      balanced: (t, l) => Math.min(l * .25, Ct(Vl(t) * Math.max(1, t.price / Vl(t)) * .5 * 1.3))
    },
    h1 = ["galacticos", "bargain", "needdriven", "balanced", "needdriven", "galacticos", "bargain", "balanced", "needdriven", "balanced"];

  // === AUCTION RULES (no screens, no database; tested by tools/test_mp_auction.js) ===
  // Phones' clocks disagree, so the countdown runs on the server's.
  let clockOffset = 0;
  const srvNow = () => Date.now() + clockOffset;
  const LOT_MS = 12e4; // time to decide, restarted by every bid
  const AWAY_MS = 12e3; // how long a coach whose phone is offline can hold things up
  const nextBid = (lot, p) => Ct((lot.bid || p.baseP) + Ka(lot.bid || p.baseP));
  const purseOf = q => q && q.purse != null ? q.purse : Za;

  // The most a computer team will pay for this player.
  function aiMax(team, p, squad) {
    const few = ((squad || {}).players || []).filter(x => x.bowl >= 55 || x.role === "BOWL").length < 4;
    return Mm[h1[mt.indexOf(team) % h1.length]](p, purseOf(squad), few)
  }

  function aiKeen(lot, p, ai, squads) {
    const w = nextBid(lot, p);
    return ai.filter(t => t !== lot.bidder && w <= purseOf(squads[t]) && w <= aiMax(t, p, squads[t]))
  }

  // With every coach out, the computer teams finish the bidding at once.
  function settleAI(lot, p, ai, squads) {
    let bid = lot.bid || p.baseP,
      bidder = lot.bidder || null;
    for (let i = 0; i < 500; i++) {
      const keen = aiKeen({ bid, bidder }, p, ai, squads);
      if (!keen.length) break;
      bid = nextBid({ bid }, p), bidder = keen[Math.floor(Math.random() * keen.length)]
    }
    return { bid, bidder }
  }

  // Who can still act on this player, and how long until it is sold.
  function lotState(lot, p, humans, squads, isAway, now, since = () => lot.bidAt || now) {
    const ai = mt.filter(t => !humans.includes(t)),
      w = nextBid(lot, p),
      gone = Math.max(0, now - (lot.bidAt || now)),
      open = humans.filter(t => t !== lot.bidder && !(lot.passed || {})[t] && w <= purseOf(squads[t])),
      here = open.filter(t => !isAway(t));
    if (here.length) return { open, wait: Math.max(0, LOT_MS - gone), settle: !1 };
    // Only offline coaches are left: one short wait from when they dropped out,
    // not one for every player.
    const grace = Math.max(0, ...open.map(t => AWAY_MS - (now - since(t))));
    if (humans.includes(lot.bidder) && aiKeen(lot, p, ai, squads).length) return { open, wait: Math.max(0, LOT_MS - gone), settle: !1 };
    return { open, wait: Math.max(grace, 900), settle: !humans.includes(lot.bidder) }
  }
  // Players nobody bought. An auction already under way may still list a name twice.
  function unsold(auc) {
    const gone = new Set(Object.values(auc.log || []).map(x => x.name));
    return (auc.pool || []).slice(0, auc.idx).filter(p => !gone.has(p.name) && gone.add(p.name))
  }

  // Shares them among the computer teams at base price: first to a team short of
  // a keeper or bowlers, otherwise to the team with the fewest players.
  function shareOut(left, ai, squads) {
    const out = {}, log = [];
    if (!ai.length) return { squads: out, log };
    ai.forEach(t => out[t] = { players: [...((squads[t] || {}).players || [])], purse: purseOf(squads[t]) });
    const wk = p => p.role === "WK" || p.role === "WKB",
      bowls = p => p.role === "BOWL" || p.bowl >= 55,
      best = p => Math.max(p.bat, p.bowl);
    [...left].sort((a, b) => best(b) - best(a)).forEach(p => {
      const rank = t => {
        const sq = out[t].players;
        return (out[t].purse >= p.baseP ? 0 : 1e4) + (wk(p) && !sq.some(wk) || bowls(p) && sq.filter(bowls).length < 6 ? 0 : 1e3) + sq.length
      };
      const low = Math.min(...ai.map(rank)),
        can = ai.filter(t => rank(t) === low),
        team = can[Math.floor(Math.random() * can.length)],
        price = Ct(Math.min(p.baseP, out[team].purse));
      out[team].players.push({ ...p, paid: price }), out[team].purse = Ct(out[team].purse - price);
      log.push({ name: p.name, team, price, late: !0 })
    });
    return { squads: out, log }
  }
  // The sales log is the one record of the auction. Squads and purses are worked
  // out from it, so a phone dropping out mid-sale can never leave them disagreeing.
  function squadsFrom(auc) {
    const by = {}, out = Object.fromEntries(mt.map(t => [t, { players: [], purse: Za }]));
    (auc.pool || []).forEach(p => by[p.name] = by[p.name] || p);
    Object.values(auc.log || []).forEach(x => {
      out[x.team].players.push({ ...by[x.name], paid: x.price }), out[x.team].purse = Ct(out[x.team].purse - x.price)
    });
    return out
  }

  // Ends bidding on the current player and brings up the next.
  function sellLot(auc, p, settle, ai) {
    const won = settle ? settleAI(auc, p, ai, squadsFrom(auc)) : { bid: auc.bid, bidder: auc.bidder || null },
      next = auc.idx + 1;
    return {
      ...auc,
      idx: next,
      bid: auc.pool[next] ? auc.pool[next].baseP : null,
      bidder: null,
      bidAt: srvNow(),
      passed: null,
      closing: null,
      log: won.bidder ? [...Object.values(auc.log || []), { name: p.name, team: won.bidder, price: won.bid }] : auc.log || null
    }
  }

  // Auto-Complete: hands out everyone still to come, smallest squad first. The
  // player on the block goes to the leader, or never to a coach who passed.
  function completeRest(auc) {
    const squads = squadsFrom(auc), log = Object.values(auc.log || []);
    auc.pool.slice(auc.idx).forEach((p, i) => {
      const lead = i === 0 && auc.bidder,
        free = i === 0 ? mt.filter(t => !(auc.passed || {})[t]) : mt,
        can = free.filter(t => squads[t].purse >= p.baseP),
        from = can.length ? can : free.length ? free : mt,
        low = Math.min(...from.map(t => squads[t].players.length)),
        few = from.filter(t => squads[t].players.length === low),
        team = lead || few[Math.floor(Math.random() * few.length)],
        price = Ct(Math.min(lead ? auc.bid : p.baseP, squads[team].purse));
      squads[team].players.push(p), squads[team].purse = Ct(squads[team].purse - price);
      log.push({ name: p.name, team, price })
    });
    return { ...auc, idx: auc.pool.length, bid: null, bidder: null, passed: null, closing: null, log }
  }

  // Tops short squads up to 18.
  function withReserves(squads) {
    Object.keys(squads).forEach(t => {
      for (let n = 1; squads[t].players.length < 18; n++) squads[t].players.push({ name: `${t} Reserve ${n}`, role: "AR", bat: 55, bowl: 55, form: 1, price: .5, paid: 0 })
    });
    return squads
  }

  // Whose phone runs the auction: the host's, or the next coach's if the host is
  // away. The others stand by and step in if it goes quiet.
  function runners(hostTeam, humans, isAway) {
    const all = [hostTeam, ...mt].filter((t, i, l) => humans.includes(t) && l.indexOf(t) === i);
    return [...all.filter(t => !isAway(t)), ...all.filter(isAway)]
  }
  const STANDBY_MS = 6e3; // how long each stand-by phone waits before stepping in
  // === END AUCTION RULES ===


  // Redraws itself; the rest of the auction screen does not need to.
  function AuctionClock({
    at
  }) {
    const [, tick] = (0, R.useState)(0);
    (0, R.useEffect)(() => {
      const id = setInterval(() => tick(x => x + 1), 250);
      return () => clearInterval(id)
    }, []);
    const left = Math.min(LOT_MS, Math.max(0, LOT_MS - (srvNow() - (at || srvNow())))),
      secs = Math.ceil(left / 1e3),
      pct = left / LOT_MS * 100,
      col = pct > 50 ? d.green : pct > 25 ? d.gold : d.red;
    return (0, f.jsxs)("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginTop: 8
      },
      children: [(0, f.jsx)("div", {
        style: {
          flex: 1,
          height: 6,
          borderRadius: 3,
          background: d.faint,
          overflow: "hidden"
        },
        children: (0, f.jsx)("div", {
          "data-clock": "bar",
          style: {
            height: "100%",
            borderRadius: 3,
            background: col,
            width: pct + "%",
            transition: "width .25s linear"
          }
        })
      }), (0, f.jsx)("div", {
        "data-clock": "time",
        style: {
          fontSize: 15,
          fontWeight: 800,
          color: col,
          minWidth: 38,
          textAlign: "right"
        },
        children: `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`
      })]
    })
  }

  function b1(t, l) {
    let a = Q[t],
      e = Q[l],
      n = (a.players || []).reduce((p, r) => p + Math.max(r.bat || 50, r.bowl || 50) * (r.form || 1), 0) || 500,
      u = (e.players || []).reduce((p, r) => p + Math.max(r.bat || 50, r.bowl || 50) * (r.form || 1), 0) || 500,
      i = Math.random() < n / (n + u) ? t : l,
      c = 150 + Math.floor(Math.random() * 70),
      o = i === t ? c - (5 + Math.floor(Math.random() * 40)) : c + (5 + Math.floor(Math.random() * 40)),
      h = Math.random() > .5,
      g = `${Q[i].name} won by ${h?Math.abs(c-o)+" runs":Math.floor(Math.random()*8)+1+" wkts"}`;
    return {
      winner: i,
      result: g,
      home: t,
      away: l,
      t1runs: c,
      t2runs: Math.max(0, o)
    }
  }
  var d = {
      bg: "#05070E",
      card: "#0C1422",
      cardHi: "#111C30",
      border: "#1A2840",
      gold: "#F5A623",
      goldDim: "#B87B10",
      green: "#0FD99A",
      red: "#FF4D4D",
      blue: "#4F8EF7",
      purple: "#A855F7",
      muted: "#546480",
      text: "#E8EEF8",
      soft: "#8FA3BF",
      faint: "#2A3A52"
    },
    B = {
      app: {
        fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",
        background: d.bg,
        minHeight: "calc(100dvh - 32px)",
        color: d.text,
        maxWidth: 480,
        margin: "0 auto"
      },
      hdr: {
        background: "linear-gradient(180deg,#0B1020,#070C18)",
        padding: "14px 18px 10px",
        borderBottom: `1px solid ${d.border}`,
        position: "sticky",
        top: 0,
        zIndex: 20
      },
      card: {
        background: `linear-gradient(145deg,${d.cardHi},${d.card})`,
        border: `1px solid ${d.border}`,
        borderRadius: 16,
        padding: 14,
        marginBottom: 10
      },
      btn: (t, l, a = 1) => ({
        display: "block",
        width: "100%",
        padding: "13px 18px",
        borderRadius: 12,
        border: "none",
        cursor: a < 1 ? "not-allowed" : "pointer",
        fontSize: 16,
        fontWeight: 700,
        fontFamily: "inherit",
        background: t,
        color: l,
        opacity: a,
        marginBottom: 8
      }),
      input: {
        width: "100%",
        background: d.card,
        border: `1.5px solid ${d.border}`,
        borderRadius: 12,
        padding: "12px 16px",
        color: d.text,
        fontSize: 16,
        fontFamily: "inherit",
        outline: "none",
        boxSizing: "border-box"
      },
      label: {
        fontSize: 10,
        letterSpacing: 2.5,
        color: d.muted,
        fontWeight: 700,
        textTransform: "uppercase"
      },
      tag: t => ({
        background: t + "28",
        color: t,
        border: `1px solid ${t}55`,
        borderRadius: 8,
        padding: "3px 10px",
        fontSize: 12,
        fontWeight: 700,
        display: "inline-block"
      })
    };

  function Pt({
    id: t,
    size: l = 34,
    ring: a = !1
  }) {
    let e = Q[t];
    return e ? (0, f.jsx)("div", {
      style: {
        width: l,
        height: l,
        borderRadius: "50%",
        background: `radial-gradient(circle at 35% 35%,${e.color},${e.dark})`,
        border: `1.5px solid ${e.color}${a?"CC":"55"}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0
      },
      children: (0, f.jsx)("span", {
        style: {
          fontSize: Math.round(l * .33),
          fontWeight: 800,
          color: "#fff"
        },
        children: e.short
      })
    }) : null
  }

  function mo({
    label: t,
    value: l,
    color: a,
    max: e = 100
  }) {
    return (0, f.jsxs)("div", {
      style: {
        margin: "3px 0"
      },
      children: [(0, f.jsxs)("div", {
        style: {
          display: "flex",
          justifyContent: "space-between",
          fontSize: 10,
          color: d.muted,
          marginBottom: 2
        },
        children: [(0, f.jsx)("span", {
          children: t
        }), (0, f.jsx)("span", {
          style: {
            fontWeight: 700,
            color: d.text
          },
          children: l
        })]
      }), (0, f.jsx)("div", {
        style: {
          height: 4,
          background: "#1E293B",
          borderRadius: 2,
          overflow: "hidden"
        },
        children: (0, f.jsx)("div", {
          style: {
            height: "100%",
            width: `${Math.min(100,l/e*100)}%`,
            background: a,
            borderRadius: 2
          }
        })
      })]
    })
  }
  // Recent trouble on this phone, kept only here until the player sends it.
  const BUILD_ID = "@BUILD@", trouble = [], where = { code: null, screen: "start" };
  const noteTrouble = x => {
    trouble.push(new Date().toISOString().slice(11, 19) + " " + String(x && x.message || x).slice(0, 200)), trouble.length > 8 && trouble.shift()
  };
  window.addEventListener("error", ev => noteTrouble(ev.message));
  window.addEventListener("unhandledrejection", ev => noteTrouble(ev.reason));
  window.addEventListener("lcb:writeError", ev => noteTrouble(ev.detail && ev.detail.message));
  const reportLink = () => "https://wa.me/?text=" + encodeURIComponent(["League Cricket Boss problem report", "What happened: ", "", "BUILD " + BUILD_ID, `Game ${where.code || "none"}, screen: ${where.screen}`, navigator.onLine ? "Online" : "Offline", navigator.userAgent, ...trouble.length ? ["Recent errors (UTC):", ...trouble] : ["No errors recorded"]].join("\n"));

  var ho = class extends R.Component {
    componentDidCatch(l) {
      noteTrouble(l), this.forceUpdate()
    }
    constructor(l) {
      super(l), this.state = {
        err: null
      }
    }
    static getDerivedStateFromError(l) {
      return {
        err: l
      }
    }
    render() {
      return this.state.err ? (0, f.jsxs)("div", {
        style: {
          ...B.app,
          minHeight: "calc(100dvh - 32px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          textAlign: "center"
        },
        children: [(0, f.jsx)("div", {
          style: {
            fontSize: 40,
            marginBottom: 12
          },
          children: "\u26A0\uFE0F"
        }), (0, f.jsx)("div", {
          style: {
            fontSize: 18,
            fontWeight: 700,
            color: d.gold,
            marginBottom: 8
          },
          children: "Something glitched"
        }), (0, f.jsxs)("details", {
          children: [(0, f.jsx)("summary", {
            style: {
              color: d.muted,
              cursor: "pointer"
            },
            children: "Error details"
          }), (0, f.jsx)("div", {
            style: {
              fontFamily: "monospace",
              fontSize: 11,
              color: d.soft,
              marginTop: 8,
              wordBreak: "break-all"
            },
            children: String(this.state.err?.message || this.state.err)
          })]
        }), (0, f.jsx)("div", {
          style: { fontSize: 13, color: d.soft, marginTop: 10 },
          children: "Your game is saved. Reload to carry on."
        }), (0, f.jsx)("a", {
          href: reportLink(),
          target: "_blank",
          rel: "noopener noreferrer",
          style: { color: d.gold, fontSize: 14, marginTop: 14, display: "block" },
          children: "Send a report on WhatsApp"
        }), (0, f.jsx)("button", {
          onClick: () => location.reload(),
          style: {
            ...B.btn(`linear-gradient(135deg,${d.gold},#B87B10)`, "#000"),
            marginTop: 16,
            maxWidth: 200
          },
          children: "\u21BB Reload"
        })]
      }) : this.props.children
    }
  };

  function Bm({
    uid: t,
    onCreated: l
  }) {
    let [a, e] = (0, R.useState)("team"), [n, u] = (0, R.useState)(null), [i, c] = (0, R.useState)(""), [o, h] = (0, R.useState)(!1), [g, p] = (0, R.useState)("");
    async function r() {
      if (!i.trim()) {
        p("Enter your name");
        return
      }
      h(!0);
      try {
        let m = Tm();
        await Sm(`sessions/${m}`, {
          meta: {
            code: m,
            created: Date.now(),
            hostUid: t,
            v: 2,
            status: "lobby"
          },
          players: {
            [t]: {
              uid: t,
              name: i.trim(),
              teamId: n,
              ready: !1,
              isHost: !0,
              joinedAt: Date.now()
            }
          },
          teams: Object.fromEntries(mt.map(O => [O, {
            humanUid: O === n ? t : null
          }])),
          table: Object.fromEntries(mt.map(O => [O, {
            p: 0,
            w: 0,
            l: 0,
            pts: 0,
            nrr: 0
          }]))
        }), l(m, n)
      } catch (m) {
        p(m.message), h(!1)
      }
    }
    return a === "team" ? (0, f.jsxs)("div", {
      style: {
        ...B.app,
        minHeight: "calc(100dvh - 32px)",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, f.jsx)("div", {
        style: B.hdr,
        children: (0, f.jsx)("div", {
          style: B.label,
          children: "HOST \u2014 PICK YOUR TEAM"
        })
      }), (0, f.jsx)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "12px 16px"
        },
        children: (0, f.jsx)("div", {
          style: {
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 8
          },
          children: mt.map(m => {
            let O = Q[m],
              A = n === m;
            return (0, f.jsxs)("div", {
              onClick: () => u(m),
              style: {
                ...B.card,
                border: `2px solid ${A?O.color:O.color+"33"}`,
                background: `linear-gradient(145deg,${O.color}${A?"33":"1A"},${O.dark||d.card})`,
                boxShadow: A ? `0 0 0 1px ${O.color}55` : void 0,
                cursor: "pointer",
                textAlign: "center",
                padding: "14px 10px"
              },
              children: [(0, f.jsx)(Pt, {
                id: m,
                size: 40,
                ring: A
              }), (0, f.jsx)("div", {
                style: {
                  fontSize: 12,
                  fontWeight: 700,
                  color: A ? O.color : d.text,
                  marginTop: 6
                },
                children: O.name
              })]
            }, m)
          })
        })
      }), (0, f.jsx)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${d.border}`
        },
        children: (0, f.jsx)("button", {
          style: {
            ...B.btn(`linear-gradient(135deg,${d.gold},#B87B10)`, "#000", n ? 1 : .4)
          },
          onClick: () => n && e("name"),
          children: "Next \u2192"
        })
      })]
    }) : (0, f.jsxs)("div", {
      style: {
        ...B.app,
        minHeight: "calc(100dvh - 32px)",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, f.jsx)("div", {
        style: B.hdr,
        children: (0, f.jsxs)("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 10
          },
          children: [(0, f.jsx)(Pt, {
            id: n,
            size: 32,
            ring: !0
          }), (0, f.jsxs)("div", {
            children: [(0, f.jsx)("div", {
              style: B.label,
              children: "HOST A GAME"
            }), (0, f.jsx)("div", {
              style: {
                fontSize: 16,
                fontWeight: 700,
                color: Q[n].color,
                marginTop: 2
              },
              children: Q[n].name
            })]
          })]
        })
      }), (0, f.jsxs)("div", {
        style: {
          flex: 1,
          padding: "24px 16px"
        },
        children: [(0, f.jsxs)("div", {
          style: B.card,
          children: [(0, f.jsx)("div", {
            style: {
              ...B.label,
              marginBottom: 10
            },
            children: "YOUR NAME"
          }), (0, f.jsx)("input", {
            style: B.input,
            placeholder: "e.g. Sunil\u2026",
            maxLength: 20,
            value: i,
            onChange: m => c(m.target.value),
            autoFocus: !0
          })]
        }), g && (0, f.jsx)("div", {
          style: {
            color: d.red,
            fontSize: 13
          },
          children: g
        })]
      }), (0, f.jsxs)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${d.border}`,
          display: "flex",
          gap: 10
        },
        children: [(0, f.jsx)("button", {
          style: {
            ...B.btn(d.card, d.soft),
            flex: "0 0 80px",
            fontSize: 14
          },
          onClick: () => e("team"),
          children: "\u2190 Back"
        }), (0, f.jsx)("button", {
          style: {
            ...B.btn(`linear-gradient(135deg,${d.gold},#B87B10)`, "#000", i.trim() && !o ? 1 : .4),
            flex: 1
          },
          onClick: r,
          children: o ? "Creating\u2026" : "\u{1F3DF} Create Game"
        })]
      })]
    })
  }

  function xm({
    uid: t,
    onJoined: l,
    invite: inv,
    onBack: back
  }) {
    let [a, e] = (0, R.useState)("code"), [n, u] = (0, R.useState)(inv || ""), [i, c] = (0, R.useState)(null), [o, h] = (0, R.useState)(null), [g, p] = (0, R.useState)(""), [r, m] = (0, R.useState)(""), [O, A] = (0, R.useState)(!1);
    // Opened from an invite link: look the game up straight away.
    (0, R.useEffect)(() => {
      inv && x()
    }, []);
    async function x() {
      let v = n.trim().toUpperCase();
      if (v.length < 6) {
        m("Need 6 characters");
        return
      }
      A(!0), m("");
      try {
        let b = await Kn(`sessions/${v}`).get();
        if (!b.exists()) {
          m("Game not found. Check the code with your friend."), A(!1);
          return
        }
        let M = b.val();
        if ((M.meta.v || 1) < 2) {
          m("That game was made with an older version. Please host a new one."), A(!1);
          return
        }
        if (M.players && M.players[t]) {
          l(v, M.players[t].teamId, !0);
          return
        }
        if (M.meta.status !== "lobby") {
          m("This game has already started, so new players can\u2019t join it."), A(!1);
          return
        }
        c(M), e("team")
      } catch (b) {
        m(b.message)
      }
      A(!1)
    }
    async function y() {
      if (!g.trim()) {
        m("Enter name");
        return
      }
      A(!0);
      try {
        let v = n.trim().toUpperCase();
        let claim = await Kn(`sessions/${v}/teams/${o}/humanUid`).transaction(q => q && q !== t ? void 0 : t);
        if (!claim.committed) {
          let fresh = (await Kn(`sessions/${v}`).get()).val();
          c(fresh), e("team"), h(null), m("Someone just took that team \u2014 pick another"), A(!1);
          return
        }
        await ytStrict(`sessions/${v}/players/${t}`, {
          uid: t,
          name: g.trim(),
          teamId: o,
          ready: !1,
          isHost: !1,
          joinedAt: Date.now()
        }), l(v, o)
      } catch (v) {
        m(v.message), A(!1)
      }
    }
    let s = new Set(Object.values(i?.players || {}).map(v => v.teamId).filter(Boolean));
    return a === "code" ? (0, f.jsxs)("div", {
      style: {
        ...B.app,
        minHeight: "calc(100dvh - 32px)",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, f.jsx)("div", {
        style: B.hdr,
        children: (0, f.jsx)("div", {
          style: B.label,
          children: "JOIN A GAME"
        })
      }), (0, f.jsxs)("div", {
        style: {
          flex: 1,
          padding: "24px 16px"
        },
        children: [(0, f.jsx)("input", {
          style: {
            ...B.input,
            fontSize: 28,
            textAlign: "center",
            letterSpacing: 6,
            fontWeight: 800,
            textTransform: "uppercase",
            marginBottom: 12
          },
          placeholder: "ABC123",
          maxLength: 6,
          value: n,
          onChange: v => {
            u(v.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "")), m("")
          }
        }), r && (0, f.jsx)("div", {
          style: {
            color: d.red,
            fontSize: 13
          },
          children: r
        })]
      }), (0, f.jsx)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${d.border}`
        },
        children: [(0, f.jsx)("button", {
          style: {
            ...B.btn(d.card, d.soft),
            fontSize: 14
          },
          onClick: back,
          children: "\u2190 Back"
        }, "back"), (0, f.jsx)("button", {
          style: {
            ...B.btn(`linear-gradient(135deg,${d.blue},#2355A8)`, "#fff", n.length === 6 && !O ? 1 : .4)
          },
          onClick: x,
          children: O ? "Checking\u2026" : "Find Game \u2192"
        }, "find")]
      })]
    }) : a === "team" ? (0, f.jsxs)("div", {
      style: {
        ...B.app,
        minHeight: "calc(100dvh - 32px)",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, f.jsx)("div", {
        style: B.hdr,
        children: (0, f.jsxs)("div", {
          style: B.label,
          children: ["JOIN \xB7 ", n.toUpperCase()]
        })
      }), (0, f.jsx)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "12px 16px"
        },
        children: (0, f.jsx)("div", {
          style: {
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 8
          },
          children: mt.map(v => {
            let b = Q[v],
              M = s.has(v),
              z = o === v;
            return (0, f.jsxs)("div", {
              onClick: () => !M && h(v),
              style: {
                ...B.card,
                border: `2px solid ${z?b.color:b.color+"33"}`,
                background: `linear-gradient(145deg,${b.color}${z?"33":"1A"},${b.dark||d.card})`,
                boxShadow: z ? `0 0 0 1px ${b.color}55` : void 0,
                cursor: M ? "not-allowed" : "pointer",
                textAlign: "center",
                padding: "14px 10px",
                opacity: M ? .4 : 1
              },
              children: [(0, f.jsx)(Pt, {
                id: v,
                size: 40,
                ring: z
              }), (0, f.jsx)("div", {
                style: {
                  fontSize: 12,
                  fontWeight: 700,
                  color: z ? b.color : M ? d.muted : d.text,
                  marginTop: 6
                },
                children: M ? "Taken" : b.name
              })]
            }, v)
          })
        })
      }), (0, f.jsx)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${d.border}`
        },
        children: [r && (0, f.jsx)("div", {
          style: {
            color: d.red,
            fontSize: 13,
            marginBottom: 8
          },
          children: r
        }, "err"), (0, f.jsx)("button", {
          style: {
            ...B.btn(`linear-gradient(135deg,${d.blue},#2355A8)`, "#fff", o ? 1 : .4)
          },
          onClick: () => o && e("name"),
          children: "Next \u2192"
        }, "next")]
      })]
    }) : (0, f.jsxs)("div", {
      style: {
        ...B.app,
        minHeight: "calc(100dvh - 32px)",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, f.jsx)("div", {
        style: B.hdr,
        children: (0, f.jsxs)("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 10
          },
          children: [(0, f.jsx)(Pt, {
            id: o,
            size: 32,
            ring: !0
          }), (0, f.jsxs)("div", {
            children: [(0, f.jsxs)("div", {
              style: B.label,
              children: ["JOIN \xB7 ", n.toUpperCase()]
            }), (0, f.jsx)("div", {
              style: {
                fontSize: 16,
                fontWeight: 700,
                color: Q[o].color,
                marginTop: 2
              },
              children: Q[o].name
            })]
          })]
        })
      }), (0, f.jsxs)("div", {
        style: {
          flex: 1,
          padding: "24px 16px"
        },
        children: [(0, f.jsx)("input", {
          style: {
            ...B.input,
            marginBottom: 12
          },
          placeholder: "Your name\u2026",
          maxLength: 20,
          value: g,
          onChange: v => p(v.target.value),
          autoFocus: !0
        }), r && (0, f.jsx)("div", {
          style: {
            color: d.red,
            fontSize: 13
          },
          children: r
        })]
      }), (0, f.jsxs)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${d.border}`,
          display: "flex",
          gap: 10
        },
        children: [(0, f.jsx)("button", {
          style: {
            ...B.btn(d.card, d.soft),
            flex: "0 0 80px",
            fontSize: 14
          },
          onClick: () => e("team"),
          children: "\u2190 Back"
        }), (0, f.jsx)("button", {
          style: {
            ...B.btn(`linear-gradient(135deg,${d.blue},#2355A8)`, "#fff", g.trim() && !O ? 1 : .4),
            flex: 1
          },
          onClick: y,
          children: O ? "Joining\u2026" : "Join \u2192"
        })]
      })]
    })
  }

  function Dm({
    code: t,
    uid: l
  }) {
    let a = Nt(`sessions/${t}`, [t]),
      [e, n] = (0, R.useState)(""),
      [dbgErr, setDbgErr] = (0, R.useState)(""),
      [copied, setCopied] = (0, R.useState)(!1),
      u = a?.players || {},
      i = a?.teams || {},
      o = (a?.meta || {}).hostUid === l,
      hostTeam = u[a?.meta?.hostUid]?.teamId,
      hostAway = !o && !!hostTeam && (a?.presence || {})[hostTeam] !== "ONLINE",
      h = u[l],
      g = Object.values(u),
      p = g.filter(A => A.ready).length,
      r = p === g.length && g.length >= 1;
    async function m(A) {
      try {
        setDbgErr("");
        // Only if still in the game: a plain save here could bring back half an
        // entry for someone the host has just removed.
        await Kn(`sessions/${t}/players/${l}`).transaction(q => q ? {
          ...q,
          ready: A
        } : q)
      } catch (err) {
        setDbgErr("Ready toggle failed: " + (err && err.message ? err.message : String(err)))
      }
    }
    // Host only. Frees the team so the AI, or another friend, can take it.
    async function remove(team, uid, name) {
      if (!window.confirm(`Remove ${name} from this game? They can join again with the link.`)) return;
      try {
        setDbgErr("");
        await ytStrict(`sessions/${t}`, {
          [`players/${uid}`]: null,
          [`teams/${team}/humanUid`]: null,
          [`presence/${team}`]: null
        })
      } catch (err) {
        setDbgErr(`Couldn\u2019t remove ${name}: ` + (err && err.message ? err.message : String(err)))
      }
    }
    async function copyLink() {
      let link = inviteLink(t),
        done = !1;
      try {
        await navigator.clipboard.writeText(link), done = !0
      } catch {}
      done ? (setCopied(!0), setTimeout(() => setCopied(!1), 2500)) : window.prompt("Copy this invite link", link)
    }
    async function O() {
      try {
        setDbgErr("");
        await Kn(`sessions/${t}/meta/status`).transaction(q => q && q !== "lobby" ? void 0 : q && "auction")
      } catch (err) {
        setDbgErr("Start game failed: " + (err && err.message ? err.message : String(err)))
      }
    }
    if (a?.meta?.status === "auction") return (0, f.jsx)(_m, {
      code: t,
      uid: l,
      myTeamId: h?.teamId,
      players: u
    });
    return a ? (0, f.jsxs)("div", {
      style: {
        ...B.app,
        minHeight: "calc(100dvh - 32px)",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, f.jsxs)("div", {
        style: {
          ...B.hdr,
          background: `linear-gradient(180deg,${d.gold}22,#07090F), #07090F`,
          borderBottom: `1px solid ${d.gold}44`
        },
        children: [(0, f.jsxs)("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 8
          },
          children: [(0, f.jsxs)("div", {
            children: [(0, f.jsx)("div", {
              style: B.label,
              children: "GAME LOBBY"
            }), (0, f.jsx)("div", {
              style: {
                fontSize: 28,
                fontWeight: 800,
                color: d.gold,
                letterSpacing: 4,
                marginTop: 4
              },
              children: t
            })]
          }), (0, f.jsxs)("div", {
            style: {
              ...B.tag(d.blue),
              fontSize: 11
            },
            children: [g.length, "/10"]
          })]
        }), (0, f.jsx)("div", {
          style: {
            padding: "7px 12px",
            background: `${d.gold}10`,
            borderRadius: 10,
            border: `1px solid ${d.gold}33`
          },
          children: (0, f.jsx)("div", {
            style: {
              fontSize: 11,
              color: d.gold,
              textAlign: "center"
            },
            children: "\u{1F3CF} Invite friends \xB7 AI fills empty slots \xB7 Start with 1+ human"
          })
        }), (0, f.jsxs)("div", {
          style: {
            display: "flex",
            gap: 8,
            marginTop: 10
          },
          children: [(0, f.jsx)("a", {
            href: `https://wa.me/?text=${encodeURIComponent(inviteText(t))}`,
            target: "_blank",
            rel: "noopener noreferrer",
            style: {
              ...B.btn("#1FA855", "#fff"),
              flex: 1.4,
              fontSize: 14,
              padding: "12px 8px",
              marginBottom: 0,
              textAlign: "center",
              textDecoration: "none",
              boxSizing: "border-box"
            },
            children: "Invite on WhatsApp"
          }), (0, f.jsx)("button", {
            onClick: copyLink,
            style: {
              ...B.btn(d.card, d.text),
              flex: 1,
              fontSize: 14,
              padding: "12px 8px",
              marginBottom: 0,
              border: `1px solid ${d.border}`
            },
            children: copied ? "\u2713 Copied" : "Copy link"
          })]
        })]
      }), (0, f.jsx)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "12px 16px"
        },
        children: mt.map(A => {
          let x = Q[A],
            y = i[A] || {},
            s = y.humanUid,
            v = s ? u[s] : null,
            b = s === l,
            M = !s;
          return (0, f.jsxs)("div", {
            style: {
              ...B.card,
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              border: `1px solid ${b?x.color+"88":M?d.faint:d.border}`,
              background: b ? `${x.color}10` : void 0
            },
            children: [(0, f.jsx)(Pt, {
              id: A,
              size: 32,
              ring: b
            }), (0, f.jsxs)("div", {
              style: {
                flex: 1,
                minWidth: 0
              },
              children: [(0, f.jsx)("div", {
                style: {
                  fontSize: 13,
                  fontWeight: 700,
                  color: x.color
                },
                children: x.name
              }), (0, f.jsx)("div", {
                style: {
                  fontSize: 12,
                  color: M ? d.muted : b ? x.color : d.soft,
                  marginTop: 2
                },
                children: M ? "\u{1F916} AI" : b ? `\u{1F464} ${v?.name||"You"}${o?" \xB7 Host":""}` : v ? `\u{1F464} ${v.name}` : "\u{1F464} Player"
              })]
            }), !M && (0, f.jsx)("div", {
              style: {
                ...B.tag(v?.ready ? d.green : d.gold),
                fontSize: 10
              },
              children: v?.ready ? "Ready" : "Waiting"
            }), o && !M && !b && (0, f.jsx)("button", {
              onClick: () => remove(A, s, v?.name || "this player"),
              style: {
                background: "transparent",
                border: `1px solid ${d.red}66`,
                borderRadius: 8,
                color: d.red,
                fontSize: 12,
                fontWeight: 700,
                padding: "8px 10px",
                cursor: "pointer"
              },
              children: "Remove"
            })]
          }, A)
        })
      }), (0, f.jsxs)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${d.border}`
        },
        children: [e && (0, f.jsx)("div", {
          style: {
            color: d.red,
            fontSize: 13,
            marginBottom: 8,
            textAlign: "center"
          },
          children: e
        }), dbgErr && (0, f.jsxs)("div", {
          style: {
            ...B.card,
            background: `${d.red}14`,
            border: `1px solid ${d.red}44`,
            marginBottom: 10,
            fontSize: 12,
            color: d.red
          },
          children: ["\u26A0\uFE0F ", dbgErr]
        }), h?.ready ? (0, f.jsx)("button", {
          style: {
            ...B.btn(d.card, d.soft),
            fontSize: 14
          },
          onClick: () => m(!1),
          children: "Not Ready Yet"
        }) : (0, f.jsx)("button", {
          style: B.btn(`linear-gradient(135deg,${d.green},#059669)`, "#fff"),
          onClick: () => m(!0),
          children: "\u2713 I'm Ready"
        }), (o || hostAway && r) && (0, f.jsx)("button", {
          style: {
            ...B.btn(`linear-gradient(135deg,${d.gold},#B87B10)`, "#000", r ? 1 : .5)
          },
          onClick: O,
          children: r ? `\u{1F680} Start (${g.length} human \xB7 ${10-g.length} AI)` : `Waiting for ${g.length-p} more\u2026`
        }), !o && (r || hostAway) && (0, f.jsx)("div", {
          style: {
            textAlign: "center",
            fontSize: 13,
            color: d.gold,
            marginTop: 4
          },
          children: hostAway ? r ? "The host is away. You can start the game." : "The host is away. Anyone can start once everyone is ready." : "Waiting for host to start\u2026"
        })]
      })]
    }) : (0, f.jsx)("div", {
      style: {
        ...B.app,
        padding: 24,
        textAlign: "center",
        color: d.muted,
        paddingTop: 80
      },
      children: "Loading lobby\u2026"
    })
  }

  function _m({
    code: t,
    uid: l,
    myTeamId: a,
    players: e
  }) {
    let n = Nt(`sessions/${t}/auction`, [t]),
      met = Nt(`sessions/${t}/meta`, [t]),
      presence = Nt(`sessions/${t}/presence`, [t]),
      closing = (0, R.useRef)(!1),
      restRef = (0, R.useRef)(!1),
      [retry, setRetry] = (0, R.useState)(0),
      [seasonConfirmed, setSeasonConfirmed] = (0, R.useState)(!1),
      [i, c] = (0, R.useState)(""),
      [autoLot, h] = (0, R.useState)(null),
      o = !!n && autoLot === n.idx, // auto-bid belongs to one player only
      [g, p] = (0, R.useState)(""),
      [r, m] = (0, R.useState)(!1),
      O = (0, R.useRef)(null),
      A = (0, R.useRef)(!1),
      y = new Set(Object.values(e).map(_ => _.teamId)),
      s = squadsFrom(n || {}),
      v = s[a] || {
        players: [],
        purse: Za
      },
      humans = [...y].filter(Boolean),
      ai = mt.filter(T => !y.has(T)),
      isAway = T => T !== a && !!presence && presence[T] !== "ONLINE",
      hostTeam = Object.values(e).find(w => w.uid === met?.hostUid)?.teamId,
      rank = Math.max(0, runners(hostTeam, humans, isAway).indexOf(a)),
      M = rank === 0, // this phone runs the auction
      awayAt = (0, R.useRef)({}); // when each coach was seen to drop out
    humans.forEach(T => {
      isAway(T) ? awayAt.current[T] = awayAt.current[T] || srvNow() : delete awayAt.current[T]
    });
    (0, R.useEffect)(() => {
      const ref = Kn(".info/serverTimeOffset"),
        cb = ref.on("value", x => {
          clockOffset = x.val() || 0
        });
      return () => ref.off("value", cb)
    }, []);
    (0, R.useEffect)(() => {
      h(null), c(""), p(""), O.current = null
    }, [n?.idx]);
    if ((0, R.useEffect)(() => {
        if (!n || !o || !O.current) return;
        let _ = n.pool?.[n.idx];
        if (!_) return;
        let K = n.bid || _.baseP,
          w = Ct(K + Ka(K)),
          Tl = parseFloat(O.current),
          zt = purseOf(v);
        isNaN(Tl) || w > Tl || n.bidder === a || (w <= zt ? yo(`sessions/${t}/auction`, ct => {
          if (!ct || ct.bidder === a || ct.idx !== n.idx) return;
          let Tt = Ct((ct.bid || _.baseP) + Ka(ct.bid || _.baseP));
          if (!(Tt > zt || Tt > Tl)) return {
            ...ct,
            bid: Tt,
            bidder: a,
            bidAt: srvNow(),
            passed: {
              ...ct.passed,
              [a]: null
            }
          }
        }) : (h(null), p("Purse limit \u2014 auto-bid off")))
      }, [n?.bid, n?.bidder, o]), (0, R.useEffect)(() => {
        // One interested computer team at a time makes the next bid.
        const p1 = n && !n.done && n.pool?.[n.idx];
        if (!p1) return;
        const keen = aiKeen(n, p1, ai, s);
        if (!keen.length) return;
        const T = keen[Math.floor(Math.random() * keen.length)];
        const id = setTimeout(() => yo(`sessions/${t}/auction`, ct => {
          if (!ct) return ct;
          if (ct.idx !== n.idx || !aiKeen(ct, p1, [T], squadsFrom(ct)).length) return;
          return {
            ...ct,
            bid: nextBid(ct, p1),
            bidder: T,
            bidAt: srvNow()
          }
        }), 450 + Math.random() * 550 + rank * STANDBY_MS);
        return () => clearTimeout(id)
      }, [n?.bid, n?.bidder, n?.idx, rank]), (0, R.useEffect)(() => {
        // Sets up the auction. Only ever fills an empty slot, so a phone that is
        // still loading cannot wipe an auction that is under way.
        if (n || A.current) return;
        const id = setTimeout(async () => {
          A.current = !0;
          try {
            const pool = Em(),
              fixtures = Object.fromEntries(Om(y).map(w => [w.id, w]));
            await Kn(`sessions/${t}/fixtures`).transaction(ct => ct ? void 0 : fixtures, void 0, !1);
            await Kn(`sessions/${t}/auction`).transaction(ct => ct ? void 0 : {
              idx: 0,
              bid: pool[0].baseP,
              bidder: null,
              bidAt: srvNow(),
              pool,
              done: !1
            }, void 0, !1)
          } catch (err) {
            report(err), setTimeout(() => setRetry(x => x + 1), 3e3)
          }
          A.current = !1
        }, 300 + rank * STANDBY_MS);
        return () => clearTimeout(id)
      }, [n, rank, retry]), (0, R.useEffect)(() => {
        // The hammer. Every phone keeps one ready; the first to act wins and the
        // others find the player already sold.
        if (!n || n.done || closing.current) return;
        const p1 = n.pool?.[n.idx],
          st = p1 ? lotState(n, p1, humans, s, isAway, srvNow(), T => awayAt.current[T] || 0) : { wait: 0 };
        const id = setTimeout(async () => {
          closing.current = !0;
          let pause = 0;
          try {
            p1 ? await sell(n, p1, st.settle) : n.pool && await finish()
          } catch (err) {
            report(err), pause = 3e3
          }
          setTimeout(() => {
            closing.current = !1, setRetry(x => x + 1)
          }, pause)
        }, st.wait + rank * STANDBY_MS);
        return () => clearTimeout(id)
      }, [n, presence, rank, retry]), (0, R.useEffect)(() => {
        // Any phone may open the season, once.
        n?.done && Kn(`sessions/${t}/meta/status`).transaction(ct => ct && ct !== "auction" ? void 0 : ct && "season")
          .then(() => setSeasonConfirmed(!0)).catch(err => {
            report(err), setTimeout(() => setRetry(x => x + 1), 3e3)
          })
      }, [n?.done, retry]), !n) return (0, f.jsxs)("div", {
      style: {
        ...B.app,
        padding: 24,
        textAlign: "center",
        color: d.muted,
        paddingTop: 80
      },
      children: [(0, f.jsx)("div", {
        style: {
          fontSize: 32,
          marginBottom: 12
        },
        children: "\u23F3"
      }), (0, f.jsx)("div", {
        style: {
          color: d.gold,
          fontWeight: 700
        },
        children: "Setting up auction\u2026"
      })]
    });
    if (met?.status === "season" || seasonConfirmed) return (0, f.jsx)(Um, {
      code: t,
      uid: l,
      myTeamId: a,
      players: e
    });
    if (n.done) return (0, f.jsxs)("div", {
      style: {
        ...B.app,
        padding: 24,
        textAlign: "center",
        paddingTop: 80
      },
      children: [(0, f.jsx)("div", {
        style: {
          fontSize: 40,
          marginBottom: 12
        },
        children: "\u2705"
      }), (0, f.jsx)("div", {
        style: {
          color: d.green,
          fontWeight: 800,
          fontSize: 18
        },
        children: "Auction Complete!"
      }), (0, f.jsx)("div", {
        style: {
          color: d.muted,
          fontSize: 13,
          marginTop: 8
        },
        children: "Moving to season\u2026"
      })]
    });
    // Every player has been offered. The unsold ones go to the computer teams,
    // short squads are topped up, and the season starts. Safe to run again.
    async function finish() {
      const res = await Kn(`sessions/${t}/auction`).transaction(ct => {
          if (!ct) return ct;
          if (ct.done || ct.idx < ct.pool.length) return;
          return {
            ...ct,
            log: [...Object.values(ct.log || []), ...shareOut(unsold(ct), ai, squadsFrom(ct)).log]
          }
        }),
        ct = res.committed && res.snapshot.val();
      ct && await ytStrict(`sessions/${t}`, {
        squads: withReserves(squadsFrom(ct)),
        "auction/done": !0
      })
    }
    // One all-or-nothing save. If a bid arrived or another phone got there first,
    // nothing happens.
    async function sell(lot, p1, settle) {
      await Kn(`sessions/${t}/auction`).transaction(ct => {
        if (!ct) return ct;
        if (ct.done || ct.idx !== lot.idx || (ct.bidder || null) !== (lot.bidder || null) || ct.bid !== lot.bid) return;
        return sellLot(ct, p1, settle, ai)
      })
    }
    async function autoComplete() {
      if (restRef.current) return;
      restRef.current = !0, m(!0);
      try {
        await Kn(`sessions/${t}/auction`).transaction(ct => ct ? ct.done || ct.idx >= ct.pool.length ? void 0 : completeRest(ct) : ct)
      } catch (err) {
        report(err)
      }
      restRef.current = !1, m(!1)
    }
    let z = n.pool || [],
      S = z[n.idx];
    if (!S) return (0, f.jsx)("div", {
      style: {
        ...B.app,
        padding: 24,
        textAlign: "center",
        color: d.muted
      },
      children: n.idx >= z.length ? "Sharing out the unsold players\u2026" : "Loading next player\u2026"
    });
    let D = n.bid || S.baseP,
      N = n.bidder,
      E = Ct(D + Ka(D)),
      U = v.purse >= E && N !== a,
      At = `${(n.idx||0)+1}/${z.length}`,
      nt = g1.has(S.name) && S.role === "BOWL";

    function Xt(_) {
      return _ ? y.has(_) ? `${Object.values(e).find(w=>w.teamId===_)?.name||_} (${Q[_]?.name})` : `${Q[_]?.name||_} (AI)` : ""
    }
    async function Ye() {
      if (U) try {
        let {
          committed: _
        } = await yo(`sessions/${t}/auction`, K => {
          if (!K || K.bidder === a || K.idx !== n.idx) return;
          let w = Ct((K.bid || S.baseP) + Ka(K.bid || S.baseP));
          if (!(w > v.purse)) return {
            ...K,
            bid: w,
            bidder: a,
            bidAt: srvNow(),
            passed: {
              ...K.passed,
              [a]: null
            }
          }
        });
        _ || (p("Outbid! Try again."), setTimeout(() => p(""), 1500))
      } catch {
        p("Bid failed"), setTimeout(() => p(""), 2e3)
      }
    }
    // Out of the bidding for this player, unless you bid again before it is sold.
    async function pass() {
      h(null);
      const {
        committed: _
      } = await yo(`sessions/${t}/auction`, K => {
        if (!K) return K;
        if (K.idx !== n.idx || K.bidder === a) return;
        return {
          ...K,
          passed: {
            ...K.passed,
            [a]: !0
          }
        }
      });
      _ || (p("Pass didn\u2019t go through. Try again."), setTimeout(() => p(""), 2e3))
    }
    const passed = !!(n.passed || {})[a],
      who = T => Object.values(e).find(w => w.teamId === T)?.name || Q[T]?.name,
      waiting = lotState(n, S, humans, s, isAway, srvNow()).open.filter(T => T !== a).map(who),
      out = humans.filter(T => T !== a && T !== N && (n.passed || {})[T]).map(who),
      over = unsold(n).length,
      status = (N === a || passed) && waiting.length ? `${passed ? "You passed" : "You\u2019re leading"}. Waiting for ${waiting.join(", ")} to bid or pass.` : passed ? "You passed. Selling\u2026" : out.length ? `${out.join(", ")} passed on this player.` : "";
    return (0, f.jsxs)("div", {
      style: {
        ...B.app,
        height: "calc(100dvh - 32px)",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, f.jsxs)("div", {
        style: {
          ...B.hdr,
          flexShrink: 0
        },
        children: [(0, f.jsxs)("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          },
          children: [(0, f.jsxs)("div", {
            children: [(0, f.jsxs)("div", {
              style: B.label,
              children: ["MEGA AUCTION \xB7 ", At]
            }), (0, f.jsx)("div", {
              style: {
                fontSize: 16,
                fontWeight: 800,
                color: d.gold,
                marginTop: 2
              },
              children: "War Room"
            })]
          }), (0, f.jsxs)("div", {
            style: {
              textAlign: "right"
            },
            children: [(0, f.jsxs)("div", {
              style: {
                fontSize: 20,
                fontWeight: 800,
                color: v.purse < 20 ? d.red : d.green
              },
              children: ["\u20B9", v.purse, "Cr"]
            }), (0, f.jsxs)("div", {
              style: {
                fontSize: 10,
                color: d.muted
              },
              children: ["purse \xB7 ", (v.players || []).length, " players"]
            })]
          })]
        }), (0, f.jsx)(AuctionClock, {
          at: n.bidAt
        })]
      }), (0, f.jsxs)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "12px 16px"
        },
        children: [(0, f.jsxs)("div", {
          style: {
            ...B.card,
            background: `linear-gradient(145deg,${d.gold}14,${d.card})`,
            border: `1px solid ${d.gold}44`,
            textAlign: "center",
            padding: 18,
            marginBottom: 12
          },
          children: [(0, f.jsx)("div", {
            style: {
              ...B.tag(nt ? d.purple : S.role === "WKB" || S.role === "WK" ? d.gold : S.role === "AR" ? d.green : S.role === "BOWL" ? d.red : d.blue),
              marginBottom: 8,
              fontSize: 11
            },
            children: nt ? "\u{1F300} Spinner" : S.role === "WKB" ? "\u{1F9E4} Keeper-Batter" : S.role === "WK" ? "\u{1F9E4} Keeper" : S.role === "AR" ? "\u{1F504} All-rounder" : S.role === "BOWL" ? "\u{1F4A8} Bowler" : "\u{1F3CF} Batter"
          }), MP_OVERSEAS.has(S.name) && (0, f.jsx)("div", {
            style: {
              ...B.tag(d.blue),
              marginBottom: 8,
              marginLeft: 6,
              fontSize: 11
            },
            children: "\u2708\ufe0f Overseas"
          }), (0, f.jsx)("div", {
            style: B.label,
            children: "ON THE BLOCK"
          }), (0, f.jsx)("div", {
            style: {
              fontSize: 22,
              fontWeight: 800,
              marginTop: 4
            },
            children: S.name
          }), (0, f.jsxs)("div", {
            style: {
              fontSize: 12,
              color: d.muted,
              marginBottom: 8
            },
            children: ["Base \u20B9", S.baseP, "Cr \xB7 ", Q[S.team]?.name]
          }), (0, f.jsx)(mo, {
            label: "Batting",
            value: S.bat,
            color: d.gold
          }), (S.bowl || 0) >= 45 && (0, f.jsx)(mo, {
            label: "Bowling",
            value: S.bowl,
            color: d.blue
          }), (0, f.jsx)(mo, {
            label: "Form",
            value: (S.form || 5) * 10,
            color: (S.form || 5) >= 7 ? d.green : (S.form || 5) >= 4 ? d.gold : d.red,
            max: 100
          })]
        }), (0, f.jsxs)("div", {
          style: {
            ...B.card,
            textAlign: "center",
            marginBottom: 12
          },
          children: [(0, f.jsx)("div", {
            style: B.label,
            children: "CURRENT BID"
          }), (0, f.jsxs)("div", {
            style: {
              fontSize: 48,
              fontWeight: 800,
              color: d.gold,
              lineHeight: 1,
              marginTop: 6
            },
            children: ["\u20B9", D, "Cr"]
          }), (0, f.jsx)("div", {
            style: {
              fontSize: 14,
              color: d.soft,
              marginTop: 4
            },
            children: N ? (0, f.jsxs)(f.Fragment, {
              children: ["Leading: ", (0, f.jsx)("strong", {
                style: {
                  color: N === a ? d.green : d.text
                },
                children: Xt(N)
              })]
            }) : "No bids yet"
          }), g && (0, f.jsx)("div", {
            style: {
              fontSize: 12,
              color: d.red,
              marginTop: 6
            },
            children: g
          })]
        }), (0, f.jsxs)("div", {
          style: {
            display: "flex",
            gap: 8,
            marginBottom: 12
          },
          children: [(0, f.jsx)("button", {
            onClick: Ye,
            disabled: !U,
            style: {
              ...B.btn(U ? `linear-gradient(135deg,${d.green},#059669)` : d.faint, "#fff", U ? 1 : .5),
              flex: 2
            },
            children: N === a ? "Leading \u{1F512}" : `Bid \u20B9${E}Cr`
          }), (0, f.jsx)("button", {
            onClick: pass,
            disabled: passed || N === a,
            style: {
              ...B.btn(d.card, passed ? d.gold : d.soft, passed || N === a ? .6 : 1),
              flex: 1,
              fontSize: 14,
              border: `1px solid ${passed ? d.gold : d.border}`
            },
            children: passed ? "\u2713 Passed" : "Pass"
          })]
        }), hostTeam && hostTeam !== a && isAway(hostTeam) && (0, f.jsx)("div", {
          style: {
            fontSize: 12,
            color: d.soft,
            textAlign: "center",
            marginBottom: 12
          },
          children: `${who(hostTeam)} is away. The auction carries on without them.`
        }), status && (0, f.jsx)("div", {
          style: {
            fontSize: 13,
            color: d.gold,
            textAlign: "center",
            marginBottom: 12
          },
          children: status
        }), over > 0 && (0, f.jsx)("div", {
          style: {
            fontSize: 12,
            color: d.soft,
            textAlign: "center",
            marginBottom: 12
          },
          children: `${over} unsold ${over === 1 ? "player" : "players"} so far. The computer teams get them at the end.`
        }), M && (0, f.jsx)("button", {
          onClick: autoComplete,
          disabled: r,
          style: {
            ...B.btn(r ? d.faint : `linear-gradient(135deg,${d.purple},#6B21A8)`, "#fff", r ? .6 : 1),
            fontSize: 13,
            marginBottom: 12
          },
          children: r ? "\u23E9 Auto-completing\u2026" : "\u23E9 Auto-Complete Rest of Auction"
        }), (0, f.jsxs)("div", {
          style: {
            ...B.card,
            marginBottom: 12
          },
          children: [(0, f.jsx)("div", {
            style: {
              ...B.label,
              marginBottom: 8
            },
            children: "AUTO-BID (THIS PLAYER ONLY)"
          }), (0, f.jsxs)("div", {
            style: {
              display: "flex",
              gap: 8,
              alignItems: "center"
            },
            children: [(0, f.jsx)("input", {
              type: "number",
              placeholder: "Max (\u20B9Cr)",
              value: i,
              onChange: _ => {
                c(_.target.value), O.current = _.target.value
              },
              style: {
                ...B.input,
                flex: 1,
                fontSize: 15
              }
            }), (0, f.jsx)("button", {
              onClick: () => {
                if (!i || parseFloat(i) <= D) {
                  p("Set max above current bid");
                  return
                }
                h(n.idx), O.current = i, p("Auto-bidding on")
              },
              style: {
                background: o ? `${d.gold}22` : `${d.blue}22`,
                border: `1px solid ${o?d.gold:d.blue}`,
                borderRadius: 10,
                color: o ? d.gold : d.blue,
                padding: "10px 14px",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                flexShrink: 0
              },
              children: o ? "\u26A1 ON" : "\u26A1 Set"
            })]
          }), o && (0, f.jsxs)("div", {
            style: {
              fontSize: 11,
              color: d.gold,
              marginTop: 6
            },
            children: ["Auto-bidding up to \u20B9", i, "Cr"]
          })]
        }), (n.log || []).length > 0 && (0, f.jsxs)("div", {
          style: {
            ...B.card,
            marginBottom: 12
          },
          children: [(0, f.jsxs)("div", {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8
            },
            children: [(0, f.jsx)("div", {
              style: B.label,
              children: "RECENT SALES"
            }), (0, f.jsxs)("div", {
              style: {
                fontSize: 10,
                color: d.muted
              },
              children: [(n.log || []).length, " sold"]
            })]
          }), [...n.log || []].reverse().slice(0, 6).map((_, K) => {
            let w = _.team === a;
            return (0, f.jsxs)("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "5px 0",
                borderBottom: K < 5 ? `1px solid ${d.border}` : "",
                background: w ? `${d.gold}06` : void 0
              },
              children: [(0, f.jsx)(Pt, {
                id: _.team,
                size: 22
              }), (0, f.jsxs)("div", {
                style: {
                  flex: 1,
                  minWidth: 0
                },
                children: [(0, f.jsx)("div", {
                  style: {
                    fontSize: 12,
                    fontWeight: w ? 700 : 500,
                    color: w ? d.gold : d.text,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  },
                  children: _.name
                }), (0, f.jsx)("div", {
                  style: {
                    fontSize: 10,
                    color: d.muted
                  },
                  children: Q[_.team]?.name
                })]
              }), (0, f.jsxs)("div", {
                style: {
                  fontSize: 12,
                  fontWeight: 700,
                  color: w ? d.gold : d.soft
                },
                children: ["\u20B9", _.price, "Cr"]
              }), w && (0, f.jsx)("div", {
                style: {
                  fontSize: 9,
                  color: d.gold
                },
                children: "\u2713 You"
              })]
            }, K)
          })]
        }), (0, f.jsxs)("div", {
          style: B.card,
          children: [(0, f.jsxs)("div", {
            style: {
              ...B.label,
              marginBottom: 8
            },
            children: ["YOUR SQUAD (", (v.players || []).length, ")"]
          }), (v.players || []).slice(-5).map((_, K) => (0, f.jsxs)("div", {
            style: {
              fontSize: 12,
              display: "flex",
              justifyContent: "space-between",
              padding: "3px 0"
            },
            children: [(0, f.jsx)("span", {
              style: {
                color: d.soft
              },
              children: _.name
            }), (0, f.jsxs)("span", {
              style: {
                color: d.gold
              },
              children: ["\u20B9", _.paid, "Cr"]
            })]
          }, K)), !(v.players || []).length && (0, f.jsx)("div", {
            style: {
              fontSize: 12,
              color: d.faint
            },
            children: "No players yet"
          })]
        })]
      })]
    })
  }

  function Um({
    code: t,
    uid: l,
    myTeamId: a,
    players: e,
    routerState: rst
  }) {
    let u = Nt(`sessions/${t}/fixtures`, [t]),
      injAll = Nt(`sessions/${t}/injuries/${a}`, [t, a]),
      lineup = useLive(`sessions/${t}/lineups/${a}`),
      liveId = useLive(`sessions/${t}/live/${a}`),
      presence = Nt(`sessions/${t}/presence`, [t]) || {},
      [working, setWorking] = (0, R.useState)(!1),
      i = Nt(`sessions/${t}/squads`, [t]),
      c = Nt(`sessions/${t}/meta`, [t]),
      [o, h] = (0, R.useState)("fixtures"),
      [g, p] = (0, R.useState)(""),
      r = new Set(Object.values(e).map(E => E.teamId)),
      O = c?.hostUid === l,
      A = u ? Object.values(u) : [],
      y = A.filter(E => E.home === a || E.away === a),
      s = y.find(E => !E.result),
      v = A.length > 0 && A.every(E => E.result),
      b = ENG.table(u, mt),
      M = Q[a]?.color || d.gold,
      z = A.filter(E => !E.result && !r.has(E.home) && !r.has(E.away)),
      away = E => r.has(E) && presence[E] !== "ONLINE",
      absent = A.filter(E => !E.result && (r.has(E.home) || r.has(E.away)) && [E.home, E.away].every(U => !r.has(U) || away(U))),
      hostTeam = Object.values(e).find(E => E.uid === c?.hostUid)?.teamId,
      inCharge = O || away(hostTeam);

    function S(E) {
      return E ? r.has(E) ? `${Object.values(e).find(At=>At.teamId===E)?.name||E} (${Q[E]?.name})` : `${Q[E]?.name||E} (AI)` : ""
    }(0, R.useEffect)(() => {
      // Any phone may move the league on: the seeds come out identical.
      v && c?.status === "season" && Kn(`sessions/${t}`).update({
        "playoffs/seeds": b.slice(0, 4).map(E => E.id),
        "meta/status": "playoffs"
      }).catch(report)
    }, [v, c?.status]);
    async function N(list) {
      setWorking(!0);
      try {
        for (let i = 0; i < list.length; i++) {
          p(`Playing match ${i+1} of ${list.length}\u2026`);
          await simulateMatch(t, {
            id: "f" + list[i].id,
            fixtureId: list[i].id,
            home: list[i].home,
            away: list[i].away
          })
        }
        p("\u2713 All done \u2014 table updated"), setTimeout(() => p(""), 3500)
      } catch (err) {
        p("Stopped: " + err.message)
      }
      setWorking(!1)
    }
    async function play(fx) {
      if (working) return;
      setWorking(!0), p("Starting match\u2026");
      try {
        await startMatch(t, {
          id: "f" + fx.id,
          fixtureId: fx.id,
          home: fx.home,
          away: fx.away
        }, r, presence), p("")
      } catch (err) {
        p(err.message)
      }
      setWorking(!1)
    }
    let myInjuries = injuredNow(injAll, playedBy(u, null, a));
    if (!u || !i || !c || !lineup.ok || !liveId.ok) return (0, f.jsx)("div", {
      style: {
        ...B.app,
        paddingTop: 80,
        textAlign: "center",
        color: d.muted
      },
      children: "Loading season\u2026"
    });
    if (!lineup.v) return (0, f.jsx)(SquadSetup, {
      code: t,
      uid: l,
      myTeamId: a,
      squad: (i[a] && i[a].players) || []
    });
    if (liveId.v) return (0, f.jsx)(LiveMatch, {
      code: t,
      id: liveId.v,
      myTeamId: a,
      players: e
    }, liveId.v);
    return (0, f.jsxs)("div", {
      style: {
        ...B.app,
        height: "calc(100dvh - 32px)",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, f.jsxs)("div", {
        style: {
          ...B.hdr,
          flexShrink: 0
        },
        children: [(0, f.jsxs)("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          },
          children: [(0, f.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 10
            },
            children: [(0, f.jsx)(Pt, {
              id: a,
              size: 36
            }), (0, f.jsxs)("div", {
              children: [(0, f.jsx)("div", {
                style: B.label,
                children: "T20 SEASON"
              }), (0, f.jsx)("div", {
                style: {
                  fontSize: 16,
                  fontWeight: 800,
                  color: M,
                  marginTop: 1
                },
                children: S(a)
              })]
            })]
          }), (0, f.jsxs)("div", {
            style: {
              ...B.tag(d.blue),
              fontSize: 11
            },
            children: [A.filter(E => E.result).length, "/", A.length, " done"]
          })]
        }), g && (0, f.jsx)("div", {
          style: {
            fontSize: 12,
            color: d.green,
            marginTop: 6
          },
          children: g
        })]
      }), (() => {
        let E = b.find(nt => nt.id === a) || {
            p: 0,
            w: 0,
            l: 0,
            pts: 0,
            nrr: 0
          },
          U = b.findIndex(nt => nt.id === a) + 1,
          At = U > 0 && U <= 4;
        const winRate = E.p > 0 ? E.w / E.p : null;
        return (0, f.jsxs)("div", {
          style: {
            padding: "10px 16px",
            borderBottom: `1px solid ${d.border}`,
            background: `linear-gradient(90deg,${M}18,transparent)`,
            flexShrink: 0
          },
          children: [(0, f.jsxs)("div", {
            style: {
              display: "flex",
              gap: 12,
              alignItems: "center"
            },
            children: [(0, f.jsxs)("div", {
              style: {
                textAlign: "center",
                minWidth: 36
              },
              children: [(0, f.jsx)("div", {
                style: {
                  fontSize: 22,
                  fontWeight: 800,
                  color: At ? d.green : d.gold
                },
                children: U || "\u2014"
              }), (0, f.jsx)("div", {
                style: {
                  fontSize: 9,
                  color: d.muted,
                  letterSpacing: 1
                },
                children: "POS"
              })]
            }), (0, f.jsx)("div", {
              style: {
                flex: 1,
                display: "flex",
                gap: 12,
                justifyContent: "space-around"
              },
              children: [
                ["P", E.p || 0, d.soft],
                ["W", E.w || 0, d.green],
                ["L", E.l || 0, d.red],
                ["PTS", E.pts || 0, d.gold]
              ].map(([nt, Xt, Ye]) => (0, f.jsxs)("div", {
                style: {
                  textAlign: "center"
                },
                children: [(0, f.jsx)("div", {
                  style: {
                    fontSize: 16,
                    fontWeight: 800,
                    color: Ye
                  },
                  children: Xt
                }), (0, f.jsx)("div", {
                  style: {
                    fontSize: 9,
                    color: d.muted,
                    letterSpacing: 1
                  },
                  children: nt
                })]
              }, nt))
            }), (0, f.jsxs)("div", {
              style: {
                textAlign: "right"
              },
              children: [(0, f.jsx)("div", {
                style: {
                  ...B.tag(At ? d.green : d.muted),
                  fontSize: 9
                },
                children: At ? "\u{1F3C6} Top 4" : "Outside Top 4"
              }), (0, f.jsxs)("div", {
                style: {
                  fontSize: 10,
                  color: d.muted,
                  marginTop: 4
                },
                children: ["NRR ", E.nrr > 0 ? "+" : "", E.nrr || 0]
              })]
            })]
          }), winRate != null && (0, f.jsxs)("div", {
            style: {
              marginTop: 10
            },
            children: [
              (0, f.jsxs)("div", {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 10,
                  color: d.muted,
                  marginBottom: 4
                },
                children: ["SEASON FORM", (0, f.jsxs)("span", {
                  style: {
                    color: M,
                    fontWeight: 700
                  },
                  children: [Math.round(winRate * 100), "% win rate"]
                })]
              }),
              (0, f.jsx)("div", {
                style: {
                  height: 6,
                  borderRadius: 3,
                  background: d.faint,
                  overflow: "hidden"
                },
                children: (0, f.jsx)("div", {
                  style: {
                    height: "100%",
                    width: `${Math.round(winRate*100)}%`,
                    background: `linear-gradient(90deg,${M},${d.gold})`,
                    borderRadius: 3
                  }
                })
              })
            ]
          })]
        })
      })(), (0, f.jsx)("div", {
        style: {
          display: "flex",
          gap: 4,
          padding: "8px 16px 0",
          borderBottom: `1px solid ${d.border}`,
          flexShrink: 0
        },
        children: [
          ["fixtures", "\u{1F4C5} Fixtures"],
          ["table", "\u{1F4CA} Table"],
          ["squad", "\u{1F465} Squad"],
          ["caps", "\u{1F3C6} Caps"]
        ].map(([E, U]) => (0, f.jsx)("button", {
          onClick: () => h(E),
          style: {
            flex: 1,
            ...B.btn(o === E ? `linear-gradient(135deg,${M},${Q[a]?.dark||d.bg})` : d.cardHi, o === E ? "#fff" : d.soft),
            padding: "7px 4px",
            fontSize: 11,
            borderRadius: 8,
            marginBottom: 0
          },
          children: U
        }, E))
      }), (0, f.jsxs)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "12px 16px"
        },
        children: [s && o === "fixtures" && (0, f.jsxs)("div", {
          style: {
            ...B.card,
            background: `linear-gradient(145deg,${M}14,${d.card})`,
            border: `1px solid ${M}44`,
            marginBottom: 12
          },
          children: [(0, f.jsx)("div", {
            style: {
              ...B.label,
              marginBottom: 6
            },
            children: "YOUR NEXT MATCH"
          }), (0, f.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 10
            },
            children: [(0, f.jsxs)("div", {
              style: {
                textAlign: "center"
              },
              children: [(0, f.jsx)(Pt, {
                id: s.home,
                size: 36
              }), (0, f.jsx)("div", {
                style: {
                  fontSize: 11,
                  color: d.soft,
                  marginTop: 4
                },
                children: Q[s.home]?.name
              })]
            }), (0, f.jsx)("div", {
              style: {
                fontSize: 14,
                color: d.muted,
                fontWeight: 700
              },
              children: "vs"
            }), (0, f.jsxs)("div", {
              style: {
                textAlign: "center"
              },
              children: [(0, f.jsx)(Pt, {
                id: s.away,
                size: 36
              }), (0, f.jsx)("div", {
                style: {
                  fontSize: 11,
                  color: d.soft,
                  marginTop: 4
                },
                children: Q[s.away]?.name
              })]
            })]
          }), (0, f.jsx)("button", {
            style: B.btn(`linear-gradient(135deg,${M},${Q[a]?.dark||d.bg})`, "#fff"),
            onClick: () => play(s),
            children: r.has(s.home) && r.has(s.away) ? "\u25B6 Start H2H Match" : "\u25B6 Play Match"
          })]
        }), inCharge && z.length > 0 && (0, f.jsxs)("button", {
          style: {
            ...B.btn(d.faint, d.soft),
            marginBottom: 12,
            fontSize: 13
          },
          disabled: working,
          onClick: () => N(z),
          children: ["\u23E9 Sim All AI Matches (", z.length, ")"]
        }), !s && !v && (0, f.jsx)("div", {
          style: {
            ...B.card,
            fontSize: 13,
            color: d.soft
          },
          children: z.length ? inCharge ? "Your matches are done. Sim the AI matches above to reach the playoffs." : "Your matches are done. The host needs to sim the AI matches." : "Your matches are done. Waiting for the other coaches to finish."
        }), inCharge && absent.length > 0 && (0, f.jsxs)("button", {
          style: {
            ...B.btn(d.faint, d.soft),
            marginBottom: 12,
            fontSize: 13
          },
          disabled: working,
          onClick: () => window.confirm("These coaches are offline. Let the computer play their remaining matches?") && N(absent),
          children: ["\u23E9 Sim matches of offline coaches (", absent.length, ")"]
        }), o === "caps" && (0, f.jsx)(CapsTable, {
          code: t
        }), o === "table" && (0, f.jsxs)("div", {
          style: B.card,
          children: [(0, f.jsx)("div", {
            style: {
              ...B.label,
              marginBottom: 8
            },
            children: "POINTS TABLE"
          }), b.map((E, U) => {
            let At = E.id === a,
              nt = r.has(E.id);
            return (0, f.jsxs)("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 0",
                borderBottom: U < b.length - 1 ? `1px solid ${d.border}` : "",
                background: At ? `${M}08` : void 0
              },
              children: [(0, f.jsx)("span", {
                style: {
                  fontSize: 11,
                  color: U < 4 ? d.green : d.muted,
                  width: 18,
                  flexShrink: 0
                },
                children: U + 1
              }), (0, f.jsx)(Pt, {
                id: E.id,
                size: 24
              }), (0, f.jsx)("div", {
                style: {
                  flex: 1,
                  minWidth: 0
                },
                children: (0, f.jsx)("div", {
                  style: {
                    fontSize: 12,
                    fontWeight: nt ? 700 : 500,
                    color: At ? M : nt ? d.text : d.soft,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  },
                  children: S(E.id)
                })
              }), (0, f.jsxs)("span", {
                style: {
                  fontSize: 11,
                  color: d.soft
                },
                children: [E.p, "P ", E.w, "W ", E.nrr > 0 ? "+" : "", E.nrr.toFixed(2)]
              }), (0, f.jsx)("span", {
                style: {
                  fontSize: 13,
                  fontWeight: 700,
                  color: U < 4 ? d.green : d.soft,
                  minWidth: 24,
                  textAlign: "right"
                },
                children: E.pts || 0
              })]
            }, E.id)
          })]
        }), o === "fixtures" && (0, f.jsxs)("div", {
          style: B.card,
          children: [(0, f.jsx)("div", {
            style: {
              ...B.label,
              marginBottom: 8
            },
            children: "MY FIXTURES"
          }), y.map((E, U) => (0, f.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "5px 0",
              borderBottom: U < y.length - 1 ? `1px solid ${d.border}` : ""
            },
            children: [(0, f.jsxs)("span", {
              style: {
                fontSize: 11,
                color: d.muted,
                width: 24
              },
              children: ["M", U + 1]
            }), (0, f.jsxs)("span", {
              style: {
                fontSize: 12,
                color: d.soft,
                flex: 1
              },
              children: [Q[E.home]?.name, " vs ", Q[E.away]?.name]
            }), E.result ? (0, f.jsx)("span", {
              style: {
                fontSize: 11,
                color: E.winner === a ? d.green : E.winner === "TIE" ? d.gold : d.red,
                fontWeight: 600,
                maxWidth: 140,
                textAlign: "right"
              },
              children: E.result
            }) : (0, f.jsx)("button", {
              disabled: working,
              onClick: () => play(E),
              style: {
                ...B.tag(d.blue),
                fontSize: 10,
                fontFamily: "inherit"
              },
              children: r.has(E.home) && r.has(E.away) ? "Play H2H" : "Play"
            })]
          }, E.id))]
        }), o === "squad" && (0, f.jsxs)("div", {
          style: B.card,
          children: [(0, f.jsxs)("div", {
            style: {
              ...B.label,
              marginBottom: 8
            },
            children: ["MY SQUAD (", ((i || {})[a]?.players || []).length, " players)"]
          }), ((i || {})[a]?.players || []).map((E, U) => (0, f.jsxs)("div", {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "5px 0",
              borderBottom: U < ((i || {})[a]?.players || []).length - 1 ? `1px solid ${d.border}` : ""
            },
            children: [(0, f.jsxs)("div", {
              children: [(0, f.jsxs)("div", {
                style: {
                  fontSize: 13,
                  fontWeight: 600
                },
                children: [E.name, myInjuries && myInjuries[E.name] ? (0, f.jsxs)("span", {
                  style: {
                    color: d.red,
                    fontSize: 11,
                    marginLeft: 6
                  },
                  children: ["\u{1F915} out ", myInjuries[E.name], " match", myInjuries[E.name] > 1 ? "es" : ""]
                }) : null]
              }), (0, f.jsxs)("div", {
                style: {
                  fontSize: 11,
                  color: d.muted
                },
                children: [E.role, " \xB7 BAT ", E.bat, " BOWL ", E.bowl]
              })]
            }), (0, f.jsxs)("span", {
              style: {
                color: d.gold,
                fontSize: 12,
                fontWeight: 700
              },
              children: ["\u20B9", E.paid, "Cr"]
            })]
          }, U)), !((i || {})[a]?.players || []).length && (0, f.jsx)("div", {
            style: {
              color: d.faint,
              fontSize: 13
            },
            children: "No players yet"
          })]
        })]
      })]
    })
  }

  function Rm({
    code: t,
    uid: l,
    myTeamId: a,
    players: e,
    table: n
  }) {
    let po = Nt(`sessions/${t}/playoffs`, [t]),
      met = Nt(`sessions/${t}/meta`, [t]),
      liveId = useLive(`sessions/${t}/live/${a}`),
      presence = Nt(`sessions/${t}/presence`, [t]) || {},
      [msg, setMsg] = (0, R.useState)(""),
      [working, setWorking] = (0, R.useState)(!1),
      u = ENG.bracket(po),
      i = new Set(Object.values(e).map(r => r.teamId)),
      gone = r => i.has(r) && presence[r] !== "ONLINE",
      hostTeam = Object.values(e).find(r => r.uid === met?.hostUid)?.teamId,
      o = met?.hostUid === l || gone(hostTeam);

    function h(r) {
      return r ? i.has(r) ? `${Object.values(e).find(O=>O.teamId===r)?.name} (${Q[r]?.name})` : `${Q[r]?.name||r} (AI)` : "TBD"
    }(0, R.useEffect)(() => {
      u?.final.winner && met?.status === "playoffs" && Kn(`sessions/${t}/meta`).update({
        status: "awards",
        champion: u.final.winner
      }).catch(report)
    }, [u?.final.winner, met?.status]);
    async function g(r, m, O, sim) {
      if (working) return;
      setWorking(!0), setMsg("");
      try {
        let spec = {
          id: r,
          home: m,
          away: O,
          knockout: !0
        };
        await (sim ? simulateMatch(t, spec) : startMatch(t, spec, i, presence))
      } catch (err) {
        setMsg(err.message)
      }
      setWorking(!1)
    }
    if (liveId.ok && liveId.v) return (0, f.jsx)(LiveMatch, {
      code: t,
      id: liveId.v,
      myTeamId: a,
      players: e
    }, liveId.v);
    if (!u) return (0, f.jsxs)("div", {
      style: {
        ...B.app,
        padding: 24,
        textAlign: "center",
        color: d.muted,
        paddingTop: 80
      },
      children: [(0, f.jsx)("div", {
        style: {
          fontSize: 32,
          marginBottom: 12
        },
        children: "\u23F3"
      }), (0, f.jsx)("div", {
        style: {
          color: d.gold,
          fontWeight: 700
        },
        children: "Setting up playoffs\u2026"
      })]
    });
    let p = [{
      key: "qf1",
      col: d.gold,
      sub: "1st vs 2nd \u2014 winner goes to Final"
    }, {
      key: "eli",
      col: d.red,
      sub: "3rd vs 4th \u2014 loser eliminated"
    }, {
      key: "qf2",
      col: d.blue,
      sub: "QF1 loser vs ELI winner"
    }, {
      key: "final",
      col: d.gold,
      sub: "T20 League 2026 Final"
    }];
    return (0, f.jsxs)("div", {
      style: {
        ...B.app,
        height: "calc(100dvh - 32px)",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, f.jsxs)("div", {
        style: {
          ...B.hdr,
          background: `linear-gradient(180deg,${d.gold}22,#07090F)`,
          borderBottom: `1px solid ${d.gold}55`,
          flexShrink: 0
        },
        children: [(0, f.jsx)("div", {
          style: B.label,
          children: "T20 LEAGUE 2026 PLAYOFFS"
        }), (0, f.jsx)("div", {
          style: {
            fontSize: 18,
            fontWeight: 800,
            color: d.gold,
            marginTop: 4
          },
          children: "Top 4 battle for the title"
        }), msg && (0, f.jsx)("div", {
          style: {
            fontSize: 12,
            color: d.red,
            marginTop: 6
          },
          children: msg
        })]
      }), (0, f.jsx)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "14px 16px"
        },
        children: p.map(({
          key: r,
          col: m,
          sub: O
        }) => {
          let A = u[r] || {},
            x = A.label || r,
            y = A.t1 && A.t2 && !A.winner,
            s = A.t1 === a || A.t2 === a;
          return (0, f.jsxs)("div", {
            style: {
              ...B.card,
              border: `1.5px solid ${A.winner?d.gold+"55":s?m+"66":d.border}`,
              marginBottom: 12,
              background: s ? `${m}08` : void 0
            },
            children: [(0, f.jsx)("div", {
              style: {
                ...B.label,
                color: m,
                marginBottom: 2
              },
              children: x
            }), (0, f.jsx)("div", {
              style: {
                fontSize: 11,
                color: d.muted,
                marginBottom: 10
              },
              children: O
            }), A.t1 && A.t2 ? (0, f.jsx)("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: A.winner ? 8 : 10
              },
              children: [A.t1, A.t2].map((v, b) => (0, f.jsxs)("div", {
                style: {
                  flex: 1,
                  textAlign: "center"
                },
                children: [(0, f.jsx)("div", {
                  style: {
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: 4
                  },
                  children: (0, f.jsx)(Pt, {
                    id: v,
                    size: 40,
                    ring: A.winner === v
                  })
                }), (0, f.jsx)("div", {
                  style: {
                    fontSize: 12,
                    fontWeight: 700,
                    color: A.winner === v ? d.gold : d.soft,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    padding: "0 4px"
                  },
                  children: h(v)
                }), A.winner && (0, f.jsx)("div", {
                  style: {
                    fontSize: 10,
                    marginTop: 2,
                    color: A.winner === v ? d.green : d.red
                  },
                  children: A.winner === v ? "\u2713 Won" : "\u2717 Out"
                })]
              }, b))
            }) : (0, f.jsx)("div", {
              style: {
                color: d.muted,
                fontSize: 13,
                textAlign: "center",
                padding: "12px 0"
              },
              children: "Awaiting previous results\u2026"
            }), A.result && (0, f.jsx)("div", {
              style: {
                fontSize: 12,
                color: d.soft,
                textAlign: "center",
                borderTop: `1px solid ${d.border}`,
                paddingTop: 8,
                marginBottom: 8
              },
              children: A.result
            }), y && s && (0, f.jsxs)("button", {
              disabled: working,
              onClick: () => g(r, A.t1, A.t2),
              style: B.btn(`linear-gradient(135deg,${m},${m}88)`, "#fff", working ? .6 : 1),
              children: ["\u25B6 Play ", x]
            }), y && !s && o && [A.t1, A.t2].every(v => !i.has(v) || gone(v)) && (0, f.jsxs)("button", {
              disabled: working,
              onClick: () => g(r, A.t1, A.t2, !0),
              style: B.btn(d.faint, d.text, working ? .6 : 1),
              children: ["\u23E9 Sim ", x]
            }), y && !s && ![A.t1, A.t2].every(v => !i.has(v) || gone(v)) && (0, f.jsx)("div", {
              style: {
                textAlign: "center",
                fontSize: 12,
                color: d.muted
              },
              children: "Waiting for them to play\u2026"
            }), y && !s && !o && [A.t1, A.t2].every(v => !i.has(v) || gone(v)) && (0, f.jsx)("div", {
              style: {
                textAlign: "center",
                fontSize: 12,
                color: d.muted
              },
              children: "Waiting for the host to sim this one\u2026"
            })]
          }, r)
        })
      })]
    })
  }

  function Cm({
    code: t,
    uid: l,
    myTeamId: a,
    players: e
  }) {
    let fx = Nt(`sessions/${t}/fixtures`, [t]),
      u = Nt(`sessions/${t}/meta`, [t]),
      liveId = useLive(`sessions/${t}/live/${a}`),
      lead = ENG.leaders(Nt(`sessions/${t}/stats`, [t])),
      poRaw = Nt(`sessions/${t}/playoffs`, [t]),
      po = ENG.bracket(poRaw),
      [c, o] = (0, R.useState)(0),
      [h, g] = (0, R.useState)([]),
      p = new Set(Object.values(e).map(z => z.teamId));
    (0, R.useEffect)(() => {
      let z = [setTimeout(() => o(1), 600), setTimeout(() => o(2), 2200), setTimeout(() => o(3), 4e3)];
      return () => z.forEach(clearTimeout)
    }, []), (0, R.useEffect)(() => {
      if (c < 3) return;
      let z = Array.from({
        length: 18
      }, (S, D) => ({
        id: D,
        x: Math.random() * 100,
        delay: Math.random() * 1.5,
        col: [d.gold, "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"][Math.floor(Math.random() * 5)]
      }));
      g(z)
    }, [c]);
    // Let finalists see how their final ended before the awards take over.
    // (Wait until we know, or the awards flash up and give the result away.)
    if (!liveId.ok) return (0, f.jsx)("div", {
      style: {
        ...B.app,
        padding: 24,
        textAlign: "center",
        color: d.muted,
        paddingTop: 80
      },
      children: "Loading\u2026"
    });
    if (liveId.v === "final") return (0, f.jsx)(LiveMatch, {
      code: t,
      id: "final",
      myTeamId: a,
      players: e
    });
    let r = ENG.table(fx, mt),
      m = u?.champion || r[0]?.id,
      O = Q[m],
      A = m === a,
      x = p.has(m),
      y = x ? Object.values(e).find(z => z.teamId === m)?.name : O?.name || "Champion",
      champRow = r.find(z => z.id === m) || {},
      v = lead.bat[0],
      b = lead.bowl[0];

    function M(z) {
      return z ? p.has(z) ? `${Object.values(e).find(D=>D.teamId===z)?.name} (${Q[z]?.name})` : `${Q[z]?.name||z} (AI)` : ""
    }
    const madePOIds = new Set(r.slice(0, 4).map(z => z.id));
    const finalistId = po?.final && po.final.winner ? (po.final.t1 === po.final.winner ? po.final.t2 : po.final.t1) : null;

    function coachPts(z) {
      const row = r.find(S => S.id === z) || {
        w: 0
      };
      let pts = (row.w || 0) * 2;
      const inPO = madePOIds.has(z);
      if (inPO) pts += 15;
      if (z === m) pts += 30;
      else if (z === finalistId) pts += 15;
      else if (inPO) pts += 8;
      if (v && v.team === z) pts += 5;
      if (b && b.team === z) pts += 5;
      return pts
    }
    const coachRows = Array.from(p).map(z => ({
      teamId: z,
      name: Object.values(e).find(S => S.teamId === z)?.name || z,
      pts: coachPts(z)
    })).sort((z, S) => S.pts - z.pts);
    return (0, f.jsxs)("div", {
      style: {
        ...B.app,
        minHeight: "calc(100dvh - 32px)",
        background: `radial-gradient(ellipse at 50% 0%,${d.gold}18,${d.bg} 60%)`,
        position: "relative",
        overflow: "hidden"
      },
      children: [h.map(z => (0, f.jsx)("div", {
        style: {
          position: "fixed",
          left: z.x + "%",
          top: "-10px",
          width: 8,
          height: 8,
          background: z.col,
          borderRadius: "50%",
          animation: `fall 2.5s ${z.delay}s ease-in forwards`,
          pointerEvents: "none"
        }
      }, z.id)), (0, f.jsx)("style", {
        children: "@keyframes fall{to{transform:translateY(110vh) rotate(720deg);opacity:0}}"
      }), (0, f.jsxs)("div", {
        style: {
          ...B.hdr,
          background: `linear-gradient(180deg,${d.gold}33,#07090F)`,
          borderBottom: `1px solid ${d.gold}88`,
          textAlign: "center",
          padding: "20px 18px 16px"
        },
        children: [(0, f.jsx)("div", {
          style: {
            fontSize: 14,
            letterSpacing: 3,
            color: d.gold,
            fontWeight: 700
          },
          children: "T20 LEAGUE 2026 \xB7 SEASON END"
        }), (0, f.jsx)("div", {
          style: {
            fontSize: 22,
            fontWeight: 800,
            color: d.text,
            marginTop: 4
          },
          children: "\u{1F3C6} Season Awards"
        })]
      }), (0, f.jsxs)("div", {
        style: {
          padding: "16px"
        },
        children: [c >= 1 && (0, f.jsxs)("div", {
          style: {
            ...B.card,
            marginBottom: 14,
            animation: "slideUp .5s ease"
          },
          children: [(0, f.jsx)("style", {
            children: "@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}"
          }), (0, f.jsx)("div", {
            style: {
              ...B.label,
              marginBottom: 10
            },
            children: "FINAL STANDINGS"
          }), r.map((z, S) => {
            let D = z.id === a,
              N = p.has(z.id);
            return (0, f.jsxs)("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "7px 0",
                borderBottom: S < r.length - 1 ? `1px solid ${d.border}` : "",
                background: S === 0 ? `${d.gold}0A` : D ? `${Q[a]?.color}08` : void 0
              },
              children: [(0, f.jsx)("span", {
                style: {
                  fontSize: S === 0 ? 16 : 13,
                  fontWeight: 700,
                  color: S === 0 ? d.gold : S < 4 ? d.green : d.muted,
                  width: 24
                },
                children: S === 0 ? "\u{1F947}" : S + 1
              }), (0, f.jsx)(Pt, {
                id: z.id,
                size: 26
              }), (0, f.jsx)("div", {
                style: {
                  flex: 1,
                  minWidth: 0
                },
                children: (0, f.jsx)("div", {
                  style: {
                    fontSize: 13,
                    fontWeight: N ? 700 : 500,
                    color: D ? Q[a]?.color : N ? d.text : d.soft,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  },
                  children: M(z.id)
                })
              }), (0, f.jsxs)("span", {
                style: {
                  fontSize: 11,
                  color: d.soft
                },
                children: [z.w || 0, "W ", z.l || 0, "L"]
              }), (0, f.jsx)("span", {
                style: {
                  fontSize: 14,
                  fontWeight: 800,
                  color: S === 0 ? d.gold : S < 4 ? d.green : d.soft,
                  minWidth: 30,
                  textAlign: "right"
                },
                children: z.pts || 0
              })]
            }, z.id)
          })]
        }), c >= 2 && (0, f.jsxs)("div", {
          style: {
            ...B.card,
            marginBottom: 14
          },
          children: [(0, f.jsx)("div", {
            style: {
              ...B.label,
              marginBottom: 12
            },
            children: "INDIVIDUAL AWARDS"
          }), [{
            icon: "\u{1F7E7}",
            title: "Orange Cap",
            sub: "Top Batter",
            player: v,
            stat: z => `${z.r} runs \xB7 SR ${Math.round(100*z.r/Math.max(1,z.b))}`
          }, {
            icon: "\u{1F7EA}",
            title: "Purple Cap",
            sub: "Top Bowler",
            player: b,
            stat: z => `${z.w} wickets \xB7 Econ ${(6*z.r/Math.max(1,z.b)).toFixed(1)}`
          }].filter(z => z.player).map((z, S) => (0, f.jsxs)("div", {
            style: {
              background: `linear-gradient(145deg,${S===0?d.gold:d.purple}14,${d.card})`,
              border: `1px solid ${S===0?d.gold:d.purple}44`,
              borderRadius: 12,
              padding: "12px 14px",
              marginBottom: 10,
              display: "flex",
              alignItems: "center",
              gap: 12
            },
            children: [(0, f.jsx)("div", {
              style: {
                fontSize: 36
              },
              children: z.icon
            }), (0, f.jsxs)("div", {
              style: {
                flex: 1
              },
              children: [(0, f.jsx)("div", {
                style: {
                  fontSize: 10,
                  color: d.muted,
                  letterSpacing: 1.5,
                  fontWeight: 700
                },
                children: z.sub.toUpperCase()
              }), (0, f.jsx)("div", {
                style: {
                  fontSize: 17,
                  fontWeight: 800,
                  marginTop: 2
                },
                children: z.player.name
              }), (0, f.jsxs)("div", {
                style: {
                  fontSize: 12,
                  color: d.soft,
                  marginTop: 1
                },
                children: [z.stat(z.player), " \xB7 ", Q[z.player.team]?.name]
              })]
            }), (0, f.jsx)("div", {
              style: {
                fontSize: 10,
                color: d.muted,
                textAlign: "right"
              },
              children: z.title
            })]
          }, S))]
        }), c >= 2 && coachRows.length > 0 && (0, f.jsxs)("div", {
          style: {
            ...B.card,
            marginBottom: 14
          },
          children: [(0, f.jsx)("div", {
            style: {
              ...B.label,
              marginBottom: 6
            },
            children: "COACH POINTS"
          }), (0, f.jsx)("div", {
            style: {
              fontSize: 10,
              color: d.muted,
              marginBottom: 10
            },
            children: "How each human coach performed this season"
          }), coachRows.map((cr, idx) => (0, f.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 0",
              borderBottom: idx < coachRows.length - 1 ? `1px solid ${d.border}` : ""
            },
            children: [(0, f.jsx)("span", {
              style: {
                fontSize: 11,
                color: idx === 0 ? d.gold : d.muted,
                width: 18
              },
              children: idx + 1
            }), (0, f.jsx)(Pt, {
              id: cr.teamId,
              size: 22
            }), (0, f.jsx)("div", {
              style: {
                flex: 1,
                minWidth: 0
              },
              children: (0, f.jsx)("div", {
                style: {
                  fontSize: 12,
                  fontWeight: 600,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap"
                },
                children: cr.name
              })
            }), (0, f.jsx)("span", {
              style: {
                fontSize: 13,
                fontWeight: 800,
                color: idx === 0 ? d.gold : d.soft
              },
              children: cr.pts
            })]
          }, cr.teamId))]
        }), c >= 3 && O && (0, f.jsxs)("div", {
          style: {
            textAlign: "center",
            padding: "28px 20px",
            marginBottom: 20,
            background: `radial-gradient(ellipse at 50% 0%,${d.gold}25,#080510 70%)`,
            borderRadius: 20,
            border: `2px solid ${d.gold}88`,
            position: "relative"
          },
          children: [(0, f.jsx)("div", {
            style: {
              fontSize: 10,
              letterSpacing: 4,
              color: d.gold,
              fontWeight: 700,
              marginBottom: 16
            },
            children: "T20 LEAGUE 2026 CHAMPION"
          }), (0, f.jsx)("div", {
            style: {
              fontSize: 64,
              marginBottom: 12,
              filter: `drop-shadow(0 0 20px ${d.gold})`
            },
            children: "\u{1F3C6}"
          }), (0, f.jsx)("div", {
            style: {
              display: "flex",
              justifyContent: "center",
              marginBottom: 12
            },
            children: (0, f.jsx)(Pt, {
              id: m,
              size: 72,
              ring: !0
            })
          }), (0, f.jsx)("div", {
            style: {
              fontSize: 30,
              fontWeight: 800,
              color: d.gold,
              marginBottom: 4
            },
            children: y
          }), (0, f.jsx)("div", {
            style: {
              fontSize: 18,
              color: O.color,
              fontWeight: 600,
              marginBottom: 8
            },
            children: O.name
          }), (0, f.jsxs)("div", {
            style: {
              fontSize: 13,
              color: d.soft,
              marginBottom: A ? 16 : 0
            },
            children: ["League: ", champRow.w || 0, " wins \xB7 ", champRow.pts || 0, " points"]
          }), A && (0, f.jsxs)("div", {
            style: {
              padding: "14px 20px",
              background: `${d.green}18`,
              borderRadius: 14,
              border: `1px solid ${d.green}44`
            },
            children: [(0, f.jsx)("div", {
              style: {
                fontSize: 24,
                fontWeight: 800,
                color: d.green,
                marginBottom: 6
              },
              children: "\u{1F389} YOU WIN!"
            }), (0, f.jsx)("div", {
              style: {
                fontSize: 14,
                color: d.soft,
                lineHeight: 1.5
              },
              children: "Congratulations! You are the T20 League 2026 Champion. Outstanding coaching."
            })]
          }), !A && x && (0, f.jsx)("div", {
            style: {
              padding: "12px",
              background: `${d.gold}10`,
              borderRadius: 12,
              border: `1px solid ${d.gold}33`
            },
            children: (0, f.jsx)("div", {
              style: {
                fontSize: 13,
                color: d.soft
              },
              children: "A fellow player won this one. Rematch?"
            })
          })]
        })]
      })]
    })
  }

  function PreMatchOrder({
    squad,
    onSave,
    ground,
    injured = {},
    last
  }) {
    const okNow = n => squad.some(p => p.name === n) && !injured[n];
    const kept = ((last && last.order) || []).filter(okNow);
    const [order, setOrder] = R.useState(kept);
    const [impact, setImpact] = R.useState(last && last.impact && okNow(last.impact) && !kept.includes(last.impact) ? last.impact : null);
    const [saving, setSaving] = R.useState(!1);
    const XI_SIZE = 11;

    function autoPick() {
      const a = ENG.pickXI(squad, injured);
      setOrder(a.order), setImpact(a.impact)
    }

    function toggleOrder(name) {
      if (injured[name]) return;
      if (impact === name) setImpact(null);
      setOrder(o => {
        if (o.includes(name)) return o.filter(x => x !== name);
        if (o.length >= XI_SIZE) return o;
        return [...o, name]
      })
    }
    async function submit() {
      if (order.length !== XI_SIZE) return;
      setSaving(!0);
      await onSave(order, impact || null);
      setSaving(!1)
    }
    const pitch = ground && PITCH_DB[ground];
    const nonXI = squad.filter(p => !order.includes(p.name) && !injured[p.name]);
    const xiPlayers = squad.filter(p => order.includes(p.name));
    const hasWK = xiPlayers.some(p => p.role === "WK" || p.role === "WKB");
    const bowlOptions = xiPlayers.filter(p => p.role === "BOWL" || p.role === "AR").length;
    const ROLE_GROUPS = [
      ["WK", "WICKETKEEPERS"],
      ["BAT", "BATTERS"],
      ["AR", "ALL-ROUNDERS"],
      ["BOWL", "BOWLERS"]
    ];
    function roleRatingLabel(p) {
      if (p.role === "BOWL") return `BWL ${p.bowl}`;
      if (p.role === "AR") return `BAT ${p.bat} · BWL ${p.bowl}`;
      return `BAT ${p.bat}`;
    }
    return (0, f.jsxs)("div", {
      style: {
        ...B.app,
        minHeight: "calc(100dvh - 32px)",
        padding: 16,
        paddingBottom: 32
      },
      children: [
        (0, f.jsx)("div", {
          style: {
            fontSize: 18,
            fontWeight: 800,
            color: d.gold,
            textAlign: "center",
            marginTop: 8,
            marginBottom: 4
          },
          children: "Today's Playing XI & Batting Order"
        }),
        (0, f.jsx)("div", {
          style: {
            fontSize: 12,
            color: d.muted,
            textAlign: "center",
            marginBottom: 14
          },
          children: kept.length ? kept.length < 11 ? "Your last XI, minus injured players \u2014 fill the gaps" : "Your last XI is loaded \u2014 change it or confirm" : "Pick your side for this match"
        }),
        pitch && (0, f.jsxs)("div", {
          style: {
            ...B.card,
            background: `linear-gradient(145deg,${d.green}14,${d.card})`,
            border: `1px solid ${d.green}44`,
            marginBottom: 16
          },
          children: [
            (0, f.jsxs)("div", {
              style: {
                ...B.label,
                marginBottom: 6,
                color: d.green
              },
              children: ["\ud83c\udfdf\ufe0f PITCH REPORT \u2014 ", ground]
            }),
            (0, f.jsx)("div", {
              style: {
                fontSize: 13,
                color: d.text,
                lineHeight: 1.5,
                marginBottom: 6
              },
              children: pitch.note
            }),
            (0, f.jsxs)("div", {
              style: {
                display: "flex",
                gap: 10,
                fontSize: 11,
                color: d.muted
              },
              children: [(0, f.jsxs)("span", {
                children: ["Avg score: ", (0, f.jsx)("strong", {
                  style: {
                    color: d.soft
                  },
                  children: pitch.avg
                })]
              }), pitch.dew && (0, f.jsx)("span", {
                children: "\ud83d\udca7 Dew expected"
              })]
            })
          ]
        }),
        (0, f.jsxs)("div", {
          style: {
            ...B.label,
            marginBottom: 6
          },
          children: ["PLAYING XI & BATTING ORDER \u2014 tap ", XI_SIZE, " in order (", order.length, "/", XI_SIZE, ")"]
        }),
        (0, f.jsx)("div", {
          style: {
            fontSize: 11,
            color: d.muted,
            marginBottom: 8,
            minHeight: 16
          },
          children: order.length ? order.map((nm, idx) => `${idx+1}.${nm}`).join("  \u00b7  ") : "Tap players below, in the order you want them to bat"
        }),
        (0, f.jsxs)("div", {
          style: {
            display: "flex",
            gap: 8,
            marginBottom: 6
          },
          children: [(0, f.jsx)("button", {
            onClick: autoPick,
            style: {
              ...B.btn(d.cardHi, d.gold),
              fontSize: 13,
              padding: "9px 12px"
            },
            children: "\u26A1 Auto XI"
          }), (0, f.jsx)("button", {
            onClick: () => (setOrder([]), setImpact(null)),
            style: {
              ...B.btn(d.cardHi, d.soft),
              fontSize: 13,
              padding: "9px 12px"
            },
            children: "Clear"
          })]
        }),
        order.length > 0 && (0, f.jsxs)("div", {
          style: {
            display: "flex",
            gap: 6,
            flexWrap: "wrap",
            marginBottom: 10
          },
          children: [
            (0, f.jsx)("div", {
              style: {
                fontSize: 11,
                fontWeight: 700,
                padding: "3px 8px",
                borderRadius: 20,
                background: hasWK ? `${d.green}22` : `${d.red}22`,
                color: hasWK ? d.green : d.red
              },
              children: hasWK ? "\u2713 WK" : "\u26a0 No keeper"
            }),
            (0, f.jsx)("div", {
              style: {
                fontSize: 11,
                fontWeight: 700,
                padding: "3px 8px",
                borderRadius: 20,
                background: bowlOptions >= 5 ? `${d.green}22` : `${d.red}22`,
                color: bowlOptions >= 5 ? d.green : d.red
              },
              children: `${bowlOptions} bowling option${bowlOptions===1?"":"s"}`
            })
          ]
        }),
        ROLE_GROUPS.map(([roleKey, roleLabel]) => {
          const playersInRole = squad.filter(p => (roleKey === "WK" ? p.role === "WK" || p.role === "WKB" : p.role === roleKey));
          if (!playersInRole.length) return null;
          return (0, f.jsxs)("div", {
            key: roleKey,
            style: {
              marginBottom: 10
            },
            children: [
              (0, f.jsx)("div", {
                style: {
                  ...B.label,
                  fontSize: 10,
                  marginBottom: 6
                },
                children: roleLabel
              }),
              (0, f.jsx)("div", {
                style: {
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 6
                },
                children: playersInRole.map(p => {
                  const picked = order.includes(p.name);
                  const full = order.length >= XI_SIZE && !picked || !!injured[p.name];
                  return (0, f.jsxs)("button", {
                    disabled: full,
                    onClick: () => toggleOrder(p.name),
                    style: {
                      ...B.btn(picked ? `linear-gradient(135deg,${d.green},#059669)` : d.cardHi, picked ? "#fff" : d.text, full ? .4 : 1),
                      width: "auto",
                      fontSize: 12,
                      padding: "6px 10px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      gap: 2
                    },
                    children: [
                      (0, f.jsxs)("span", {
                        children: [picked ? `${order.indexOf(p.name)+1}. ` : "", p.name, injured[p.name] ? " \u{1F915}" : ""]
                      }),
                      (0, f.jsx)("span", {
                        style: {
                          fontSize: 9,
                          opacity: .75
                        },
                        children: roleRatingLabel(p)
                      })
                    ]
                  }, p.name)
                })
              })
            ]
          })
        }),
        (0, f.jsx)("div", {
          style: {
            marginBottom: 8
          }
        }),
        (0, f.jsx)("div", {
          style: {
            ...B.label,
            marginBottom: 8
          },
          children: "IMPACT PLAYER (optional \u2014 must be someone NOT in your XI above)"
        }),
        order.length < XI_SIZE ? (0, f.jsx)("div", {
          style: {
            fontSize: 12,
            color: d.muted,
            marginBottom: 22
          },
          children: "Finish picking your XI first"
        }) : (0, f.jsx)("div", {
          style: {
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            marginBottom: 22
          },
          children: nonXI.map(p => (0, f.jsxs)("button", {
            onClick: () => setImpact(impact === p.name ? null : p.name),
            style: {
              ...B.btn(impact === p.name ? `linear-gradient(135deg,${d.purple},#6B21A8)` : d.cardHi, impact === p.name ? "#fff" : d.text),
              width: "auto",
              fontSize: 12,
              padding: "6px 10px",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 2
            },
            children: [
              (0, f.jsx)("span", {
                children: p.name
              }),
              (0, f.jsx)("span", {
                style: {
                  fontSize: 9,
                  opacity: .75
                },
                children: roleRatingLabel(p)
              })
            ]
          }, p.name))
        }),
        (0, f.jsx)("button", {
          disabled: order.length !== XI_SIZE || saving,
          onClick: submit,
          style: {
            ...B.btn(order.length === XI_SIZE ? `linear-gradient(135deg,${d.gold},${d.goldDim})` : d.faint, "#000", order.length === XI_SIZE ? 1 : .5)
          },
          children: saving ? "Saving\u2026" : order.length < XI_SIZE ? `Pick ${XI_SIZE-order.length} more` : "Confirm & Continue \u2192"
        })
      ]
    })
  }

  // @MATCH-CODE@

  function ballCommentary(r, batterName, bowlerName, ballIndex) {
    const bn = (bowlerName || "").split(" ").pop(),
      bat = (batterName || "").split(" ").pop();
    const pick = arr => arr[ballIndex % arr.length];
    if (r === "W") return pick([`${bn} strikes! ${bat} has to go.`, `Got him! ${bat} departs.`, `Big wicket \u2014 ${bat} falls to ${bn}.`, `That's out! ${bn} celebrates.`, `${bat} walks back. What a ball from ${bn}!`]);
    if (r === "6") return pick([`SIX! ${bat} launches ${bn} into the stands.`, `Maximum! ${bat} goes downtown.`, `Huge from ${bat} \u2014 that's gone all the way.`, `${bat} clears the ropes with ease!`, `SIX! ${bn} won't want to see that one again.`]);
    if (r === "4") return pick([`FOUR! ${bat} finds the gap off ${bn}.`, `Crisp boundary from ${bat}.`, `${bat} times ${bn} beautifully \u2014 four.`, `Driven hard, racing away for four!`, `Poor delivery from ${bn}, punished for four.`]);
    if (r === "3") return pick([`Three! Great running between the wickets.`, `${bat} pushes hard \u2014 they'll run three.`]);
    if (r === "2") return pick([`${bat} works it for two.`, `Good running, two more.`, `Pushed into the gap \u2014 two runs.`]);
    if (r === "1") return pick([`${bat} nudges a single.`, `Quick single taken.`, `Just the one \u2014 smart cricket.`, `Rotates the strike, one run.`]);
    return pick([`Dot ball \u2014 ${bn} keeps it tight.`, `No run, good pressure from ${bn}.`, `Beaten! ${bn} asks the question.`, `Excellent line and length from ${bn}.`, `${bat} plays and misses \u2014 dot.`]);
  }
  const TEAM_GROUND = {
    MUM: "Mumbai Central Ground",
    CHN: "Chennai Cricket Ground",
    BNG: "Bengaluru Cricket Ground",
    GJ: "Ahmedabad International Ground",
    KOL: "Kolkata Cricket Ground",
    DEL: "Delhi Cricket Ground",
    LKO: "Lucknow Cricket Ground",
    PJB: "Punjab Cricket Ground",
    RJN: "Rajasthan Cricket Ground",
    HYD: "Hyderabad Cricket Ground"
  };
  const PITCH_DB = {
    "Mumbai Central Ground": {
      avg: 178,
      pitchType: "flat",
      dew: false,
      note: "Traditionally quick and true, with the best batting strip in the competition. Pace and carry reward genuine fast bowling."
    },
    "Chennai Cricket Ground": {
      avg: 152,
      pitchType: "dry",
      dew: true,
      note: "Spin paradise. Dry surface turns square from over 8. Low totals expected."
    },
    "Bengaluru Cricket Ground": {
      avg: 182,
      pitchType: "flat",
      dew: false,
      note: "High altitude, thin air — the ball carries. A hitter's paradise, chase-friendly under lights."
    },
    "Ahmedabad International Ground": {
      avg: 168,
      pitchType: "flat",
      dew: false,
      note: "Biggest ground in the world. Good all-round surface — no extreme favours."
    },
    "Kolkata Cricket Ground": {
      avg: 172,
      pitchType: "spin",
      dew: true,
      note: "Slow track. Spinners dominate mid-overs. Grip and turn from over 6 onward."
    },
    "Delhi Cricket Ground": {
      avg: 170,
      pitchType: "dry",
      dew: false,
      note: "Dusty pitch — improves for batting in the death. Pack spinners for overs 7-14."
    },
    "Lucknow Cricket Ground": {
      avg: 158,
      pitchType: "seam",
      dew: false,
      note: "Fresh, well-grassed square. Historically low-scoring — new-ball swing matters early."
    },
    "Punjab Cricket Ground": {
      avg: 180,
      pitchType: "flat",
      dew: false,
      note: "Flat, small boundaries. Batting-friendly all through — bowlers need variations to survive."
    },
    "Rajasthan Cricket Ground": {
      avg: 174,
      pitchType: "flat",
      dew: true,
      note: "Good pace and bounce early, slows down under lights. Chasing sides do well."
    },
    "Hyderabad Cricket Ground": {
      avg: 184,
      pitchType: "flat",
      dew: false,
      note: "Good, even surface. Historically among the highest-scoring grounds in the competition."
    }
  };
  const MP_OVERSEAS = new Set(["Adam Milnee", "Akeal Hussain", "Allah Ghazanfer", "Azmatullah Omarzaii", "Blessing Muzarabanni", "Cameron Greene", "David Millar", "Heinrich Klaassen", "Jacob Bethall", "Jofra Archhar", "Jos Buttlar", "Josh Hazelwood", "Kagiso Rabaada", "Kamindu Mendiss", "Keshav Mahraj", "Kyle Jamiesun", "Liam Livingstonne", "Lockie Fergusson", "Marco Janssen", "Marcus Stoyniss", "Matheesha Pathiranaa", "Matt Hendry", "Mitchell Marrsh", "Mitchell Staarc", "Nandre Burgar", "Nicholas Poohraan", "Noor Ahamed", "Pat Cummans", "Phil Saltt", "Quinton du Koch", "Rachin Ravindraa", "Rasheed Khan", "Rehan Ahamed", "Romario Sheppard", "Rovman Powel", "Ryan Rickleton", "Shimron Hetmier", "Spencer Johnston", "Sunil Narayan", "Travis Hedd", "Trent Bolte", "Tristan Stubbz", "Will Jacobs"]);
  const CHAIRMAN_TIERS = {
    elite: {
      color: d.gold,
      icon: "\ud83c\udfc6",
      label: "Title Contender",
      opening: "Welcome aboard, Coach. Let\u2019s not pretend this is a rebuilding project.",
      body: "This club doesn\u2019t measure success in playoff appearances \u2014 we measure it in trophies. The fans, the board, and frankly, me \u2014 we expect a title challenge from day one. Anything less than the final four will raise uncomfortable questions.",
      closing: "Go and prove you belong at a club like this."
    },
    contender: {
      color: d.blue,
      icon: "\ud83d\udcc8",
      label: "Building Momentum",
      opening: "Good to have you, Coach.",
      body: "We\u2019ve built something real here \u2014 this isn\u2019t a club scraping by season to season. We\u2019ve tasted playoff cricket before, and we want more of it. I\u2019m not asking for miracles. I\u2019m asking for a squad that peaks when it matters and a campaign we can be proud of.",
      closing: "Build us a team that competes. The rest is up to the season."
    },
    rebuilding: {
      color: d.green,
      icon: "\ud83c\udf31",
      label: "Fresh Start",
      opening: "Coach, thank you for taking this on.",
      body: "I won\u2019t sugarcoat it \u2014 we haven\u2019t had the history some other franchises can point to. But that\u2019s exactly why this is a good job: no baggage, no ghosts of past finals to live up to. Just a clean slate and a fanbase hungry for something to believe in.",
      closing: "Give them a reason to turn up every match day. That\u2019s all I ask this season."
    }
  };
  const CHAIRMAN_TIER_MAP = {
    MUM: "elite",
    CHN: "elite",
    GJ: "contender",
    KOL: "contender",
    HYD: "contender",
    RJN: "contender",
    BNG: "rebuilding",
    PJB: "rebuilding",
    DEL: "rebuilding",
    LKO: "rebuilding"
  };

  function ChairmanBriefing({
    teamId,
    onContinue
  }) {
    const team = Q[teamId] || {};
    const tierKey = CHAIRMAN_TIER_MAP[teamId] || "contender";
    const tier = CHAIRMAN_TIERS[tierKey];
    return (0, f.jsxs)("div", {
      style: {
        ...B.app,
        minHeight: "calc(100dvh - 32px)",
        display: "flex",
        flexDirection: "column",
        padding: 24,
        justifyContent: "center"
      },
      children: [
        (0, f.jsxs)("div", {
          style: {
            textAlign: "center",
            marginBottom: 20
          },
          children: [
            (0, f.jsx)(Pt, {
              id: teamId,
              size: 56,
              ring: !0
            }),
            (0, f.jsx)("div", {
              style: {
                fontSize: 20,
                fontWeight: 800,
                color: team.color || d.gold,
                marginTop: 10
              },
              children: team.name || teamId
            }),
            (0, f.jsx)("div", {
              style: {
                ...B.tag(tier.color),
                marginTop: 8,
                fontSize: 11
              },
              children: `${tier.icon} ${tier.label}`
            })
          ]
        }),
        (0, f.jsxs)("div", {
          style: {
            ...B.card,
            background: `linear-gradient(145deg,${tier.color}14,${d.card})`,
            border: `1px solid ${tier.color}44`,
            padding: 20
          },
          children: [
            (0, f.jsx)("div", {
              style: {
                ...B.label,
                marginBottom: 10,
                color: tier.color
              },
              children: "A MESSAGE FROM THE CHAIRMAN"
            }),
            (0, f.jsx)("div", {
              style: {
                fontSize: 15,
                fontWeight: 700,
                marginBottom: 10,
                lineHeight: 1.5
              },
              children: tier.opening
            }),
            (0, f.jsx)("div", {
              style: {
                fontSize: 14,
                color: d.soft,
                lineHeight: 1.6,
                marginBottom: 14
              },
              children: tier.body
            }),
            (0, f.jsx)("div", {
              style: {
                fontSize: 14,
                fontStyle: "italic",
                color: d.text
              },
              children: tier.closing
            })
          ]
        }),
        (0, f.jsx)("button", {
          style: {
            ...B.btn(`linear-gradient(135deg,${tier.color},${d.goldDim})`, "#000"),
            marginTop: 24
          },
          onClick: onContinue,
          children: "Understood, Coach \u2192"
        })
      ]
    })
  }

  function HowToPlay({
    onDone
  }) {
    const steps = [{
        icon: "\ud83c\udfdf\ufe0f",
        title: "Host or Join",
        text: "Create a game and share the 6-character code, or join a friend\u2019s game with theirs."
      },
      {
        icon: "\ud83d\udcb0",
        title: "Mega Auction",
        text: "Bid for players to build your squad. Unfilled teams are handled by AI."
      },
      {
        icon: "\u2694\ufe0f",
        title: "Play or Simulate",
        text: "Matches against another human are played ball-by-ball. Matches involving AI teams simulate instantly."
      },
      {
        icon: "\ud83c\udfc6",
        title: "Playoffs & Awards",
        text: "Top 4 teams battle through Qualifiers and the Eliminator for the title, then celebrate the season\u2019s awards."
      }
    ];
    return (0, f.jsxs)("div", {
      style: {
        ...B.app,
        minHeight: "calc(100dvh - 32px)",
        display: "flex",
        flexDirection: "column",
        padding: 24,
        justifyContent: "center"
      },
      children: [
        (0, f.jsx)("div", {
          style: {
            fontSize: 22,
            fontWeight: 800,
            color: d.gold,
            textAlign: "center",
            marginBottom: 6
          },
          children: "How to Play"
        }),
        (0, f.jsx)("div", {
          style: {
            fontSize: 12,
            color: d.muted,
            textAlign: "center",
            marginBottom: 20
          },
          children: "A quick tour before you take charge"
        }),
        steps.map((s, idx) => (0, f.jsxs)("div", {
          style: {
            ...B.card,
            display: "flex",
            gap: 12,
            alignItems: "flex-start"
          },
          children: [
            (0, f.jsx)("div", {
              style: {
                fontSize: 28
              },
              children: s.icon
            }),
            (0, f.jsxs)("div", {
              style: {
                flex: 1
              },
              children: [
                (0, f.jsx)("div", {
                  style: {
                    fontSize: 14,
                    fontWeight: 700,
                    marginBottom: 4
                  },
                  children: s.title
                }),
                (0, f.jsx)("div", {
                  style: {
                    fontSize: 13,
                    color: d.soft,
                    lineHeight: 1.5
                  },
                  children: s.text
                })
              ]
            })
          ]
        }, idx)),
        (0, f.jsx)("button", {
          style: {
            ...B.btn(`linear-gradient(135deg,${d.gold},${d.goldDim})`, "#000"),
            marginTop: 16
          },
          onClick: onDone,
          children: "Got it, let\u2019s play \u2192"
        })
      ]
    })
  }

  function SquadSetup({
    code,
    uid,
    myTeamId,
    squad
  }) {
    const [captain, setCaptain] = R.useState(null);
    const [vc, setVc] = R.useState(null);
    const [saving, setSaving] = R.useState(!1);
    async function save() {
      if (!canSave) return;
      setSaving(!0);
      await yt(`sessions/${code}/lineups/${myTeamId}`, {
        captain,
        viceCaptain: vc,
        set: !0
      })
    }
    const canSave = captain && vc && vc !== captain;
    function roleRatingLabel(p) {
      if (p.role === "BOWL") return `BWL ${p.bowl}`;
      if (p.role === "AR") return `BAT ${p.bat} · BWL ${p.bowl}`;
      return `BAT ${p.bat}`;
    }
    return (0, f.jsxs)("div", {
      style: {
        ...B.app,
        minHeight: "calc(100dvh - 32px)",
        padding: 16,
        paddingBottom: 32,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center"
      },
      children: [
        (0, f.jsx)("div", {
          style: {
            fontSize: 20,
            fontWeight: 800,
            color: d.gold,
            textAlign: "center",
            marginBottom: 4
          },
          children: "Appoint Your Leaders"
        }),
        (0, f.jsx)("div", {
          style: {
            fontSize: 12,
            color: d.muted,
            textAlign: "center",
            marginBottom: 20
          },
          children: "This holds for the entire season. Batting order and Impact Player are set fresh before each match."
        }),
        (0, f.jsx)("div", {
          style: {
            ...B.label,
            marginBottom: 8
          },
          children: "CAPTAIN"
        }),
        (0, f.jsx)("div", {
          style: {
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            marginBottom: 18
          },
          children: squad.map(p => (0, f.jsxs)("button", {
            onClick: () => setCaptain(p.name),
            style: {
              ...B.btn(captain === p.name ? `linear-gradient(135deg,${d.gold},${d.goldDim})` : d.cardHi, captain === p.name ? "#000" : d.text),
              width: "auto",
              fontSize: 12,
              padding: "6px 10px",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 2
            },
            children: [
              (0, f.jsx)("span", {
                children: p.name
              }),
              (0, f.jsx)("span", {
                style: {
                  fontSize: 9,
                  opacity: .75
                },
                children: roleRatingLabel(p)
              })
            ]
          }, p.name))
        }),
        (0, f.jsx)("div", {
          style: {
            ...B.label,
            marginBottom: 8
          },
          children: "VICE-CAPTAIN"
        }),
        (0, f.jsx)("div", {
          style: {
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            marginBottom: 22
          },
          children: squad.filter(p => p.name !== captain).map(p => (0, f.jsxs)("button", {
            onClick: () => setVc(p.name),
            style: {
              ...B.btn(vc === p.name ? `linear-gradient(135deg,${d.blue},#2355A8)` : d.cardHi, vc === p.name ? "#fff" : d.text),
              width: "auto",
              fontSize: 12,
              padding: "6px 10px",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 2
            },
            children: [
              (0, f.jsx)("span", {
                children: p.name
              }),
              (0, f.jsx)("span", {
                style: {
                  fontSize: 9,
                  opacity: .75
                },
                children: roleRatingLabel(p)
              })
            ]
          }, p.name))
        }),
        (0, f.jsx)("button", {
          disabled: !canSave || saving,
          onClick: save,
          style: {
            ...B.btn(canSave ? `linear-gradient(135deg,${d.gold},${d.goldDim})` : d.faint, "#000", canSave ? 1 : .5)
          },
          children: saving ? "Saving\u2026" : "Confirm Leadership \u2192"
        }),
        !canSave && (0, f.jsx)("div", {
          style: {
            fontSize: 11,
            color: d.muted,
            textAlign: "center",
            marginTop: 10
          },
          children: "Pick a captain and a different vice-captain to continue"
        })
      ]
    })
  }

  function Nm() {
    let [t, l] = (0, R.useState)("splash"), [a, e] = (0, R.useState)(null), [n, u] = (0, R.useState)(null), [i, c] = (0, R.useState)(null), [o, h] = (0, R.useState)("connecting"), [g, p] = (0, R.useState)(""), [w, W] = (0, R.useState)(!1), [ne, setNe] = (0, R.useState)(null), r = Nt(n ? `sessions/${n}/meta` : null, [n]), m = Nt(n ? `sessions/${n}/players` : null, [n]), [resuming, setResuming] = (0, R.useState)(!1), [note, setNote] = (0, R.useState)(""), [lastCode, setLastCode] = (0, R.useState)(null), [invite, setInvite] = (0, R.useState)(INVITE);
    (0, R.useEffect)(() => {
      let M = !1,
        {
          fbAuth: z
        } = Ti();
      if (!z) {
        p("Firebase not ready"), h("error");
        return
      }
      return z.signInAnonymously().then(S => {
        M || (e(S.user.uid), h("ready"))
      }).catch(S => {
        M || (p(S.message), h("error"))
      }), () => {
        M = !0
      }
    }, []), (0, R.useEffect)(() => {
      if (!r || !n) return;
      let M = r.status;
      M === "auction" && t !== "auction" && l("auction"), M === "season" && t !== "season" && l("season"), M === "playoffs" && t !== "playoffs" && l("playoffs"), M === "awards" && t !== "awards" && l("awards")
    }, [r?.status, n]), (0, R.useEffect)(() => {
      try {
        localStorage.getItem("lcb_seen_howto") || W(!0)
      } catch {}
    }, []);
    // Goes back into a saved game at whatever stage it has reached. A bad
    // connection must never wipe the save: only a definite "not there" does.
    async function resume(code) {
      setResuming(!0), setNote("");
      try {
        const read = p => Promise.race([Kn(`sessions/${code}/${p}`).get(), new Promise((_, no) => setTimeout(() => no(new Error("No answer from the server")), 12e3))]);
        const player = (await read(`players/${a}`)).val(), meta = (await read("meta")).val();
        if (!player && meta && meta.status === "lobby") {
          localStorage.removeItem("lcb_session"), localStorage.removeItem("lcb_last"), setLastCode(null);
          setNote("You\u2019re no longer in that game. Tap the invite link to join again.")
        } else if (!player || !meta || (meta.v || 1) < 2) {
          localStorage.removeItem("lcb_session"), localStorage.removeItem("lcb_last"), setLastCode(null);
          setNote(meta && player ? "Your previous game was made with an older version and can\u2019t be continued. Please start a new one." : "Your previous game no longer exists.")
        } else enter(code, player.teamId, {
          auction: "auction",
          season: "season",
          playoffs: "playoffs",
          awards: "awards"
        } [meta.status] || "lobby")
      } catch (err) {
        console.warn("resume failed:", err);
        setLastCode(code), setNote("Couldn\u2019t reach your saved game. Check your connection and tap Resume.")
      }
      setResuming(!1)
    }

    function enter(code, teamId, screen) {
      u(code), c(teamId);
      try {
        localStorage.setItem("lcb_session", JSON.stringify({
          code,
          teamId,
          uid: a
        }))
      } catch {}
      l(screen)
    }

    function exitGame() {
      try {
        localStorage.setItem("lcb_last", n), localStorage.removeItem("lcb_session")
      } catch {}
      setLastCode(n), setNote(""), u(null), c(null), l("splash")
    }
    (0, R.useEffect)(() => {
      if (!a) return;
      let saved = null;
      try {
        setLastCode(localStorage.getItem("lcb_last")), saved = JSON.parse(localStorage.getItem("lcb_session") || "null")
      } catch {}
      if (INVITE && saved?.code !== INVITE) {
        // Tapped a friend's link. Any other game in progress stays one tap away.
        if (saved?.code) try {
          localStorage.setItem("lcb_last", saved.code), localStorage.removeItem("lcb_session"), setLastCode(saved.code)
        } catch {}
        l("join")
      } else saved && saved.code && resume(saved.code)
    }, [a]);
    (0, R.useEffect)(() => {
      // The host removed this player from the lobby.
      if (!n || !a || !m || m[a] || t !== "lobby" && t !== "briefing") return;
      try {
        localStorage.removeItem("lcb_session")
      } catch {}
      setNote("The host removed you from the game. Tap the invite link to join again."), u(null), c(null), l("splash")
    }, [m, n, a, t]);
    (0, R.useEffect)(() => {
      // Global listener for the "lcb:writeError" event yt() broadcasts on
      // any failed Firebase write, mounted once at the app root so it
      // catches failures no matter which screen is currently showing.
      function on(ev) {
        setNe(ev.detail && ev.detail.message ? ev.detail.message : "Save failed — check connection");
        setTimeout(() => setNe(null), 6e3)
      }
      return typeof window < "u" && window.addEventListener("lcb:writeError", on), () => {
        typeof window < "u" && window.removeEventListener("lcb:writeError", on)
      }
    }, []);
    const [cut, setCut] = (0, R.useState)(!1);
    (0, R.useEffect)(() => {
      if (!n) return;
      let id = null;
      const ref = Kn(".info/connected"),
        cb = ref.on("value", q => {
          clearTimeout(id), q.val() ? setCut(!1) : id = setTimeout(() => setCut(!0), 3e3)
        });
      return () => {
        clearTimeout(id), setCut(!1), ref.off("value", cb)
      }
    }, [n]);
    where.code = n, where.screen = t;
    let x = m || {},
      s = i || a && x[a]?.teamId || null;
    Am(n, a, s);

    function v(M, z) {
      enter(M, z, "briefing")
    }

    function b(M, z, again) {
      again ? resume(M) : enter(M, z, "briefing")
    }

    function dh() {
      try {
        localStorage.setItem("lcb_seen_howto", "1")
      } catch {}
      W(!1)
    }
    return (0, f.jsxs)(f.Fragment, {
      children: [ne && (0, f.jsx)("div", {
        onClick: () => setNe(null),
        style: {
          position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 9999,
          background: d.red, color: "#fff", padding: "10px 16px",
          fontSize: 13, textAlign: "center", cursor: "pointer"
        },
        children: "\u26A0 " + ne + " (tap to dismiss)"
      }), cut && !ne && (0, f.jsx)("div", {
        style: {
          position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 9998,
          background: d.gold, color: "#000", padding: "10px 16px",
          fontSize: 13, fontWeight: 700, textAlign: "center"
        },
        children: "No connection. Reconnecting\u2026 Your game is saved."
      }), n && t !== "splash" && !w && (0, f.jsx)(ExitBar, {
        code: n,
        onExit: exitGame
      }), w ? (0, f.jsx)(HowToPlay, {
      onDone: dh
    }) : t === "host" && a ? (0, f.jsx)(Bm, {
      uid: a,
      onCreated: v
    }) : t === "join" && a ? (0, f.jsx)(xm, {
      uid: a,
      onJoined: b,
      invite,
      onBack: () => {
        setInvite(null), l("splash")
      }
    }) : t === "briefing" && n && s ? (0, f.jsx)(ChairmanBriefing, {
      teamId: s,
      onContinue: () => l("lobby")
    }) : t === "lobby" && n && a ? (0, f.jsx)(Dm, {
      code: n,
      uid: a
    }) : t === "auction" && n && s ? (0, f.jsx)(_m, {
      code: n,
      uid: a,
      myTeamId: s,
      players: x
    }) : t === "season" && n && s ? (0, f.jsx)(Um, {
      code: n,
      uid: a,
      myTeamId: s,
      players: x,
      routerState: t
    }) : t === "playoffs" && n && s ? (0, f.jsx)(Rm, {
      code: n,
      uid: a,
      myTeamId: s,
      players: x
    }) : t === "awards" && n && s ? (0, f.jsx)(Cm, {
      code: n,
      uid: a,
      myTeamId: s,
      players: x
    }) : (0, f.jsxs)("div", {
      style: {
        ...B.app,
        minHeight: "calc(100dvh - 32px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        textAlign: "center"
      },
      children: [(0, f.jsx)("div", {
        style: {
          fontSize: 52,
          marginBottom: 16
        },
        children: "\u{1F3C6}"
      }), (0, f.jsx)("div", {
        style: {
          fontSize: 28,
          fontWeight: 800,
          color: d.gold
        },
        children: "LEAGUE CRICKET BOSS"
      }), (0, f.jsx)("div", {
        style: {
          fontSize: 12,
          color: d.muted,
          marginTop: 6,
          letterSpacing: 2
        },
        children: "MULTIPLAYER \xB7 v1.5"
      }), (0, f.jsx)("div", {
        style: {
          color: d.gold,
          marginTop: 4,
          fontSize: 10,
          letterSpacing: 1
        },
        children: "BUILD " + BUILD_ID
      }), o === "connecting" && (0, f.jsx)("div", {
        style: {
          color: d.muted,
          fontSize: 14,
          marginTop: 16
        },
        children: "Connecting\u2026"
      }), o === "error" && (0, f.jsx)("div", {
        style: {
          color: d.red,
          fontSize: 13,
          marginTop: 16
        },
        children: g
      }), note && (0, f.jsx)("div", {
        style: {
          color: d.gold,
          fontSize: 13,
          marginTop: 16,
          maxWidth: 340
        },
        children: note
      }), resuming && (0, f.jsx)("div", {
        style: {
          color: d.muted,
          fontSize: 14,
          marginTop: 16
        },
        children: "Returning to your game\u2026"
      }), o === "ready" && !resuming && (0, f.jsxs)("div", {
        style: {
          width: "100%",
          maxWidth: 360,
          marginTop: 24
        },
        children: [lastCode && (0, f.jsxs)("button", {
          style: B.btn(`linear-gradient(135deg,${d.green},#059669)`, "#04140d"),
          onClick: () => resume(lastCode),
          children: ["\u21A9 Resume game ", lastCode]
        }), (0, f.jsx)("button", {
          style: B.btn(`linear-gradient(135deg,${d.gold},#B87B10)`, "#000"),
          onClick: () => l("host"),
          children: "\u{1F3DF} Host a Game"
        }), (0, f.jsx)("button", {
          style: B.btn(`linear-gradient(135deg,${d.blue},#2355A8)`, "#fff"),
          onClick: () => l("join"),
          children: "\u{1F517} Join a Game"
        })]
      })]
    })]
    })
  }

  function go() {
    return (0, f.jsx)(ho, {
      children: (0, f.jsx)(Nm, {})
    })
  }
  var S1 = za(Zn());
  (0, p1.createRoot)(document.getElementById("root")).render((0, S1.jsx)(go, {}));
})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/