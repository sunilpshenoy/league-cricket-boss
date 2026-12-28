  // ===== THE LOOK: drawings, sounds and big moments ==========================
  // Everything is drawn by the phone. No game rules and no saving in this file.
  const LOOK = (() => {
    const INK = "#1D1030", R = Math.random, pick = a => a[Math.floor(R() * a.length)], shade = t => [Q[t].color, Q[t].dark];
    const S = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
let ac=null,master,muted=false;try{muted=localStorage.getItem("lcb_mute")==="1"}catch{}
function wake(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A;master=ac.createGain();master.gain.value=muted?0:.8;master.connect(ac.destination)}if(ac.state==="suspended")ac.resume()}
function tone(f,t,d,type="square",v=.15,to){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);to&&o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(master);o.start(s);o.stop(s+d)}
function noise(t,d,f,v,q=1,rise=.01){if(!ac)return;const n=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=R()*2-1;const s=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain(),a=ac.currentTime+t;s.buffer=b;l.type="bandpass";l.frequency.value=f;l.Q.value=q;g.gain.setValueAtTime(.001,a);g.gain.exponentialRampToValueAtTime(v,a+rise);g.gain.exponentialRampToValueAtTime(.001,a+d);s.connect(l).connect(g).connect(master);s.start(a)}
const SND={tap:()=>tone(420,0,.07,"triangle",.2,620),bat:()=>{noise(0,.08,1700,1.1,1.4,.002);tone(190,0,.09,"triangle",.5,90)},cheer:(v=.5)=>{noise(.05,2.1,900,v,.6,.35);noise(.1,1.7,1900,v*.4,.8,.4)},groan:()=>{noise(0,1.3,330,.6,.9,.2);tone(210,0,.8,"sawtooth",.07,95)},stumps:()=>{noise(0,.12,2600,1,2,.002);tone(900,.02,.12,"square",.1,300)},bid:()=>{tone(520,0,.09,"square",.09);tone(780,.08,.13,"square",.09)},hammer:()=>{[0,.24].forEach(t=>{noise(t,.09,620,1.5,1.2,.002);tone(150,t,.12,"triangle",.6,70)})},horn:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.1,i===3?.45:.12,"square",.09)),tick:()=>tone(1100,0,.04,"square",.05)};
const buzz=p=>{try{!muted&&navigator.vibrate&&navigator.vibrate(p)}catch{}};

document.addEventListener("pointerdown", wake);
const isMuted=()=>muted,setMuted=v=>{muted=v;wake();if(master)master.gain.value=v?0:.8;try{localStorage.setItem("lcb_mute",v?"1":"0")}catch{}};
function skyArt(me){let fans="";const cols=[Q[me].color,"#FFF4D9","#FFC83D",Q[me].color,"#FF7A45"];for(let r=0;r<7;r++)for(let i=0;i<27;i++){const x=i*15+(r%2)*7,y=402+r*15-Math.pow((x-195)/195,2)*24;fans+=`<circle ${(i*7+r*5)%6===0?`class="fan" style="animation-delay:${-(i*13%9)/10}s"`:""} cx="${x}" cy="${y}" r="5" fill="${cols[(i*3+r*7)%5]}"/>`}
const lamp=(x,c)=>`<g><path class="beam ${c}" d="M${x} 96L${x-120} 560H${x+120}Z" fill="#FFF3B8"/><path d="M${x-4} 100h8v290h-8z" fill="${INK}"/><rect x="${x-34}" y="66" width="68" height="40" rx="7" fill="${INK}"/>${[0,1,2,3,4,5].map(i=>`<circle class="bulb" style="animation-delay:${i*.3}s" cx="${x-21+i%3*21}" cy="${77+(i>2)*18}" r="7" fill="#FFF7CF"/>`).join("")}</g>`;
return `<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#2A1766"/><stop offset=".3" stop-color="#8A2FA6"/><stop offset=".55" stop-color="#FF7A45"/></linearGradient></defs><rect width="390" height="800" fill="url(#g)"/>${lamp(38,"")}${lamp(352,"b")}<path d="M0 372Q195 420 390 372V530H0Z" fill="#3B1D66"/>${fans}<path d="M0 492Q195 534 390 492V524Q195 566 0 524Z" fill="${Q[me].color}" stroke="${INK}" stroke-width="4"/><path d="M0 524Q195 566 390 524V800H0Z" fill="#35B24A"/>${[0,1,2,3].map(i=>`<path d="M${-60+i*140} 800L${70+i*72} 540h36L${10+i*140} 800Z" fill="#42C458"/>`).join("")}`}
const batPath=`<g ${S}><path d="M112 126l12-9 9 13-12 8z" fill="#fff"/><path d="M124 118L168 30q6-9 14-4t2 14L137 126z" fill="#F3C680"/><path d="M160 47l20 10" stroke-width="3"/></g>`;
function heroArt(me){const[c,c2]=shade(me);return `<svg viewBox="0 0 220 260" role="img" aria-label="A batter ready to hit"><ellipse cx="104" cy="248" rx="78" ry="10" fill="#0003"/><g ${S}>
<path d="M76 168l-20 66h30l14-52z" fill="#fff"/><path d="M106 168l24 66h30l-22-70z" fill="#fff"/><path d="M50 232h38v14H42q0-12 8-14z" fill="${c}"/><path d="M128 232h38q10 4 10 14h-48z" fill="${c}"/>
<path d="M62 192l27 7M58 209l27 7M118 196l27-8M124 213l27-7" stroke-width="3"/>
<path d="M66 102q36-20 70 0l8 72q-42 16-84 0z" fill="${c}"/><path d="M62 150q40 14 80 0l1 11q-42 15-83 0z" fill="${c2}"/></g>
<text x="101" y="142" text-anchor="middle" font-family="Lilita" font-size="34" fill="#fff" stroke="${INK}" stroke-width="5" paint-order="stroke">7</text>
<g ${S}><path d="M82 92h38v14q-19 12-38 0z" fill="#B9713F"/><path d="M66 64q0-40 38-40t38 40v14q-6 22-38 22T66 78z" fill="#C98450"/><path d="M60 62q0-46 44-46t44 46l20 5q3 8-6 9H62z" fill="${c}"/><path d="M104 16v45" stroke="${c2}" stroke-width="9"/><path d="M98 82h46M98 92h38M122 76v22M140 76v14" stroke-width="3" fill="none"/></g>
<circle cx="92" cy="77" r="4.5" fill="${INK}"/><circle cx="114" cy="77" r="4.5" fill="${INK}"/>
<g class="lk-hitter">${batPath}<g ${S}><path d="M70 108q-14 24 14 34l34-6 4-13-30-2-4-14z" fill="${c}"/><path d="M134 106q14 12 0 26l-12 6-6-12 7-8z" fill="${c2}"/><circle cx="121" cy="129" r="11" fill="#fff"/></g></g></svg>`}
/* A cartoon anyone could be: features come from the name, not from a real face. */
function face(name,team,role){let h=0;for(const x of name)h=h*31+x.charCodeAt(0)>>>0;const[c,c2]=shade(team),skin=["#E0A06C","#C98450","#A8683A","#F0BE90"][h%4],hair=["#2A1A14","#3B2417","#17110F"][h%3],beard=h%5<3,k=/WK/.test(role),bowl=role==="BOWL";
return`<g ${S}><path d="M22 230q0-66 78-66t78 66z" fill="${c}"/><path d="M78 164l22 24 22-24" fill="${c2}"/><path d="M80 138h40v28q-20 18-40 0z" fill="${skin}"/><ellipse cx="54" cy="104" rx="10" ry="13" fill="${skin}"/><ellipse cx="146" cy="104" rx="10" ry="13" fill="${skin}"/><path d="M55 82q0-46 45-46t45 46v28q0 46-45 46t-45-46z" fill="${skin}"/>
${beard?`<path d="M56 108q8 14 20 12 24-10 48 0 12 2 20-12 1 50-44 50t-44-50z" fill="${hair}"/>`:""}<path d="M82 129q18 ${bowl?10:16} 36 0-4 16-18 16t-18-16z" fill="#fff" stroke-width="3"/>
${bowl?`<path d="M51 80q-4-50 49-50t49 50q-10-22-22-22-24 10-54 0-14 4-22 22z" fill="${hair}"/><path d="M52 76q48-14 96 0" fill="none" stroke="${c2}" stroke-width="10"/>`:`<path d="M52 82q-4-54 48-54t48 54z" fill="${c}"/><path d="M48 82q50-16 104 0 14 6 8 12-60-16-112 0-8-6 0-12z" fill="${c2}"/>`}
<path d="M68 ${h%2?90:93}l20 ${h%2?3:-2}M112 ${h%2?93:91}l20 ${h%2?-3:2}" stroke-width="6" stroke="${hair}"/><path d="M99 104l-6 15h11" fill="none" stroke-width="3"/></g><circle cx="80" cy="104" r="5.5" fill="${INK}"/><circle cx="120" cy="104" r="5.5" fill="${INK}"/><circle cx="82" cy="102" r="1.8" fill="#fff"/><circle cx="122" cy="102" r="1.8" fill="#fff"/>
${bowl?`<g ${S}><circle cx="172" cy="172" r="21" fill="#E2382D"/><path d="M160 156q14 14 24 32" stroke="#fff" stroke-width="3" stroke-dasharray="4 5" fill="none"/></g>`:k?`<g ${S}><path d="M154 206v-34q0-9 8-9t8 8q0-13 9-13t9 13q1-8 9-7t8 11v31q-4 18-24 18t-27-18z" fill="#FFC83D"/></g>`:`<g ${S} transform="translate(150 140) rotate(12)"><path d="M0 0h26v68q-13 10-26 0z" fill="#F3C680"/><path d="M9-32h8V0H9z" fill="#E2382D"/></g>`}`}
const badge=t=>t?`<circle cx="22" cy="22" r="19" fill="${Q[t].color}" stroke="${INK}" stroke-width="4"/><path d="M6 27q16 9 32 0-4 12-16 12T6 27z" fill="${Q[t].dark}"/><text x="22" y="26" text-anchor="middle" font-family="Baloo" font-weight="800" font-size="12" fill="#fff" stroke="${INK}" stroke-width="2.5" paint-order="stroke">${t}</text>`:`<circle cx="22" cy="22" r="19" fill="#fff" stroke="${INK}" stroke-width="4" stroke-dasharray="6 5"/>`;

// Original club crests and nicknames. The city names used by the game do not change.
const CLUB={
MUM:["Mariners",'<g fill="none" stroke="#fff" stroke-width="7"><circle cx="50" cy="25" r="6"/><path d="M50 32v38M37 40h26M27 54q3 20 23 20t23-20"/></g><path d="M20 58l7-10 8 9zM80 58l-7-10-8 9z" fill="#fff"/>'],
CHN:["Thunder",'<path d="M57 13L28 52h17l-6 32 33-43H54z" fill="#fff"/>'],
BNG:["Blazers",'<path d="M52 12q4 16 15 26t7 25q-5 19-24 20-20-1-24-20-2-14 9-24 1 9 7 12-3-22 10-39z" fill="#fff"/><path d="M51 50q12 11 9 21-3 8-10 8t-10-8q-1-9 11-21z" fill="#FFC83D"/>'],
GJ:["Kites",'<path d="M56 12L78 40 48 62 27 30z" fill="#fff"/><path d="M56 12L48 62M27 30l51 10" fill="none"/><path d="M48 62q-12 4-6 10t-6 12" fill="none" stroke="#fff"/><path d="M38 70l10 5M33 80l10 4" stroke="#FFC83D"/>'],
KOL:["Stripes",'<path d="M25 24l13 5h24l13-5 1 15q5 24-12 36-8 7-14 7t-14-7Q19 63 24 39z" fill="#FFB02E"/><path d="M50 29v13M41 30l3 9M59 30l-3 9M25 47l10 3M26 58l9-1M75 47l-10 3M74 58l-9-1" fill="none"/><path d="M42 65q8-7 16 0 1 10-8 11-9-1-8-11z" fill="#fff"/><path d="M45 63h10l-5 6z" fill="#1D1030"/><g fill="#1D1030" stroke="none"><circle cx="40" cy="52" r="4"/><circle cx="60" cy="52" r="4"/></g>'],
DEL:["Sentinels",'<path d="M24 78V26h10v8h8v-8h16v8h8v-8h10v52H62V62q0-12-12-12T38 62v16z" fill="#fff"/><path d="M24 44h52" fill="none"/>'],
LKO:["Crowns",'<path d="M22 68L18 32l17 14 15-24 15 24 17-14-4 36z" fill="#FFD65A"/><path d="M23 68h54v10H23z" fill="#fff"/><g fill="#fff"><circle cx="18" cy="31" r="4.5"/><circle cx="50" cy="21" r="4.5"/><circle cx="82" cy="31" r="4.5"/></g><circle cx="50" cy="57" r="5" fill="#E2382D"/>'],
PJB:["Drummers",'<path d="M20 22l24 22M80 22L56 44" fill="none" stroke="#fff" stroke-width="6"/><path d="M27 42h46q8 17 0 34H27q-8-17 0-34z" fill="#FFB02E"/><path d="M34 42l8 34 8-34 8 34 8-34" fill="none"/><path d="M27 42q-8 17 0 34 7-17 0-34zM73 42q8 17 0 34-7-17 0-34z" fill="#fff"/>'],
RJN:["Camels",'<path d="M17 36q0-8 9-8h8q2 0 2 5v13q3 6 7 1 2-19 12-19 9 0 11 16 11 3 12 16l1 21h-7l-3-18-9-2-2 20h-7l-2-19H42l-1 19h-7l-2-23q-7-7-5-20h-7q-4 0-3-2z" fill="#fff"/><circle cx="28" cy="33" r="2" fill="#1D1030" stroke="none"/>'],
HYD:["Diamonds",'<path d="M33 24h34l17 19-34 40L16 43z" fill="#fff"/><path d="M33 24l5 19 12 40 12-40 5-19" fill="none"/><path d="M38 43h24L50 83z" fill="#FFE28A"/><path d="M16 43h68" fill="none"/>']};
const nick=t=>CLUB[t]?CLUB[t][0]:"";
const crest=t=>{const q=Q[t];if(!q)return'';const e=CLUB[t],w=String(q.short||t).slice(0,4);return`<path d="M50 3Q70 14 92 13q5 58-42 84Q3 71 8 13q22 1 42-10z" fill="${q.color}" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/><path d="M50 3Q70 14 92 13q5 58-42 84z" fill="${q.dark||q.color}"/><path d="M50 3Q70 14 92 13q5 58-42 84Q3 71 8 13q22 1 42-10z" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/><path d="M50 11q18 9 35 9 1 45-35 68Q14 65 15 20q17 0 35-9z" fill="none" stroke="#fff" stroke-width="2.5" opacity=".75"/><g stroke="${INK}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${e?e[1]:`<path d="M50 20l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#FFC83D"/><text x="50" y="74" text-anchor="middle" font-family="Lilita" font-size="22" fill="#fff" paint-order="stroke" stroke-width="6">${w}</text>`}</g>`};
const cache={},html=(k,f)=>cache[k]=cache[k]||{__html:f()};
const quiet=()=>window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
let fx=null;const layer=()=>{if(!fx||!fx.isConnected){fx=document.createElement("div");fx.className="lk-fx";fx.setAttribute("aria-hidden","true");document.body.append(fx)}return fx};
// A comic burst over the screen. It never blocks taps.
function boom(txt,c1,c2,confetti=true,ms=1350){const n=22,p=[];for(let i=0;i<n*2;i++){const a=Math.PI*i/n,r=i%2?74:100;p.push(`${(110+Math.cos(a)*r).toFixed(1)},${(110+Math.sin(a)*r).toFixed(1)}`)}
const e=document.createElement("div");e.className="lk-boom";e.style.animationDuration=ms+"ms";e.innerHTML=`<svg viewBox="0 0 220 220" width="100%"><g class="lk-spin"><polygon points="${p}" fill="${c1}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="110" cy="110" r="62" fill="${c2}"/></g><text x="110" y="${110+(txt.length>4?17:23)}" text-anchor="middle" font-family="Lilita" font-size="${txt.length>4?56:80}" fill="#fff" stroke="${INK}" stroke-width="13" stroke-linejoin="round" paint-order="stroke">${txt}</text></svg>`;
const box=document.createElement("div");box.append(e);
if(confetti&&!quiet())for(let i=0;i<30;i++){const s=document.createElement("i"),a=R()*6.28,q=120+R()*190;s.className="lk-conf";s.style.cssText=`background:${pick([c1,"#FFC83D","#fff","#E2382D","#35B24A"])};--x:${Math.cos(a)*q}px;--y:${Math.sin(a)*q+90}px;--r:${R()*900-450}deg`;box.append(s)}
layer().replaceChildren(box);setTimeout(()=>box.remove(),ms+40)}
// A small ribbon, for sales between other teams.
function ribbon(txt,c){const e=document.createElement("div");e.className="lk-ribbon";e.style.background=c;e.textContent=txt;layer().replaceChildren(e);setTimeout(()=>e.remove(),1700)}
const shake=()=>{const r=document.querySelector(".lk-ground");if(!r||quiet())return;r.classList.remove("lk-shake");void r.getBoundingClientRect();r.classList.add("lk-shake");setTimeout(()=>r.classList.remove("lk-shake"),420)};
return{INK,SND,buzz,isMuted,setMuted,boom,ribbon,shake,quiet,pick,sky:t=>html("sky"+t,()=>skyArt(t)),hero:t=>html("hero"+t,()=>heroArt(t)),face:(n,t,r)=>html("f"+n+t+r,()=>face(n,t,r)),badge:t=>html("b"+t,()=>badge(t)),crest:t=>html("c"+t,()=>crest(t)),nick}
  })();
  const lk = (tag, cls, ...kids) => H(tag, { className: cls }, ...kids);
  const crore = n => H("span", null, "\u20B9", n, H("small", null, "Cr"));
  const Stadium = ({ team }) => H("svg", { className: "lk-sky", viewBox: "0 0 390 800", preserveAspectRatio: "xMidYMax slice", "aria-hidden": true, dangerouslySetInnerHTML: LOOK.sky(team) });

  const Crest = ({ id, size = 34, ring }) => Q[id] ? H("svg", { viewBox: "0 0 100 100", width: size, height: size, role: "img", "aria-label": Q[id].name, className: "lk-crest" + (ring ? " ring" : ""), dangerouslySetInnerHTML: LOOK.crest(id) }) : null;
  const clubStyle = t => ({ "--k": Q[t].color, "--k2": Q[t].dark || Q[t].color });
  function TeamTiles({ value, taken, onPick }) {
    return lk("div", "lk-teams", ...mt.map(t => { const no = !!taken && taken.has(t), on = value === t;
      return H("button", { key: t, disabled: no, "aria-pressed": on, className: "lk-team" + (on ? " on" : ""), style: clubStyle(t), onClick: () => { LOOK.SND.tap(); onPick(t) } }, H(Crest, { id: t, size: 58 }), lk("div", "nm", H("span", null, no ? "Taken" : Q[t].name), H("small", null, LOOK.nick(t)))) }))
  }

  function MuteToggle() {
    const [m, set] = R.useState(LOOK.isMuted()), flip = () => { LOOK.setMuted(!m); set(!m); LOOK.SND.tap() };
    return H("span", { role: "button", tabIndex: 0, "aria-label": m ? "Sound is off" : "Sound is on", className: "lk-mute", onClick: flip, onKeyDown: e => { (e.key === "Enter" || e.key === " ") && (e.preventDefault(), flip()) } },
      H("svg", { viewBox: "0 0 24 24", width: 20, height: 20, fill: "#fff" }, H("path", { d: "M3 9v6h4l6 5V4L7 9z" }), H("path", { d: m ? "M16 9l6 6m0-6l-6 6" : "M16 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13", fill: "none", stroke: "#fff", strokeWidth: 2.6, strokeLinecap: "round" })))
  }

  function TitleArt({ team, small }) {
    const ref = R.useRef(null);
    const hit = () => { const h = ref.current && ref.current.querySelector(".lk-hitter"); if (!h) return; h.classList.remove("swing"); void h.getBoundingClientRect(); h.classList.add("swing"); setTimeout(LOOK.SND.bat, 170); setTimeout(() => { LOOK.SND.cheer(.35); LOOK.boom("SIX!", "#FFC83D", "#FF7A45") }, 260) };
    return H("div", { className: "lk-title" + (small ? " small" : "") }, H("h1", { className: "lk-logo", "aria-label": "League Cricket Boss" }, lk("i", "lk-out", "LEAGUE"), lk("b", "lk-out", "CRICKET"), lk("b", "lk-out", "BOSS")),
      H("div", { ref, className: "lk-hero", onClick: hit, dangerouslySetInnerHTML: LOOK.hero(team) }))
  }

  // ----- the ground -----
  const FIELDERS = [[-112, -40], [-70, -92], [72, -92], [114, -36], [118, 44], [62, 96], [-60, 98], [-116, 48], [-34, 40]];
  function groundArt(bat, bowl) {
    const I = LOOK.INK, man = (x, y, c, cls, bt) => `<g class="${cls}" transform="translate(${x} ${y})"><g stroke="${I}" stroke-width="2.5"><ellipse cy="7" rx="8" ry="3" fill="#0004" stroke="none"/>${bt ? `<path class="g-wb" d="M-7 2l-9 9" stroke="#8A5A22" stroke-width="5" stroke-linecap="round"/>` : ""}<path d="M-7 6q0-13 7-13t7 13z" fill="${c}"/><circle cy="-9" r="5.5" fill="${bt ? c : "#C98450"}"/></g></g>`;
    let crowd = ""; const cols = [Q[bat].color, Q[bowl].color, "#fff", "#FFC83D"];
    for (let k = 0; k < 2; k++) for (let i = 0; i < 64; i++) { const a = i / 64 * 6.283 + k * .05; crowd += `<circle ${i % 5 ? "" : 'class="lk-fan"'} cx="${(180 + Math.cos(a) * (174 + k * 11)).toFixed(1)}" cy="${(140 + Math.sin(a) * (136 + k * 10)).toFixed(1)}" r="4.6" fill="${cols[(i * 7 + k * 3) % 4]}"/>` }
    const stump = (x, y) => [0, 1, 2].map(i => `<rect ${y > 150 ? 'class="g-sp"' : ""} x="${x + i * 5.4}" y="${y}" width="3.6" height="14" fill="#FFF36B"/>`).join("");
    return `<defs><clipPath id="lkoval"><ellipse cx="180" cy="140" rx="160" ry="122"/></clipPath></defs><ellipse cx="180" cy="140" rx="194" ry="155" fill="#3B1D66" stroke="${I}" stroke-width="4"/>${crowd}<ellipse cx="180" cy="140" rx="166" ry="128" fill="${Q[bat].color}" stroke="${I}" stroke-width="4"/><g clip-path="url(#lkoval)"><rect width="360" height="280" fill="#35B24A"/>${[0, 2, 4, 6, 8].map(i => `<rect x="${20 + i * 36}" width="36" height="280" fill="#42C458"/>`).join("")}</g><ellipse cx="180" cy="140" rx="152" ry="114" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="180" cy="140" rx="82" ry="66" fill="none" stroke="#fff9" stroke-width="2.5" stroke-dasharray="7 7"/><rect x="167" y="96" width="26" height="88" rx="3" fill="#EBCB8B" stroke="${I}" stroke-width="2.5"/><path d="M169 106h22M169 174h22" stroke="#fff" stroke-width="2.5"/>${FIELDERS.map(([x, y]) => man(180 + x, 140 + y, Q[bowl].color, "")).join("")}${man(180, 90, Q[bowl].color, "g-bw")}<g stroke="${I}" stroke-width="1.5">${stump(173, 176)}</g>${man(191, 170, Q[bat].color, "g-bt", 1)}<path class="g-tr" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9" opacity="0"/><ellipse class="g-sh" rx="5" ry="3" fill="#0006" opacity="0"/><circle class="g-bb" r="5.5" fill="#E2382D" stroke="${I}" stroke-width="2.5" opacity="0"/>`
  }
  // Plays one ball on the drawing. Purely for show: the result is already saved.
  // Returns a function that stops it at once.
  function playBall(svg, r, done) {
    const $ = c => svg.querySelector(c), all = [...svg.querySelectorAll(".g-sp")], RN = Math.random; let live = true, raf = 0, tm = 0;
    const reset = () => { [".g-bb", ".g-sh", ".g-tr"].forEach(c => $(c).setAttribute("opacity", 0)); all.forEach(s => s.removeAttribute("transform")); $(".g-wb").setAttribute("d", "M-7 2l-9 9"); $(".g-bw").setAttribute("transform", "translate(180 90)"); $(".g-bt").setAttribute("transform", "translate(191 170)") };
    const put = (x, y, h = 0) => { const b = $(".g-bb"), s = $(".g-sh"); b.setAttribute("cx", x); b.setAttribute("cy", y - h); b.setAttribute("r", 5.5 + h / 22); b.setAttribute("opacity", 1); s.setAttribute("cx", x + h / 9); s.setAttribute("cy", y + 4); s.setAttribute("opacity", 1) };
    const go = (ms, f) => new Promise(ok => { const s = performance.now(); (function k(n) { if (!live) return; const p = Math.min(1, Math.max(0, (n - s) / ms)); f(p); p < 1 ? raf = requestAnimationFrame(k) : ok() })(s) });
    reset();
    (async () => {
      const W = r === "W", runs = +r || 0, bowled = W && RN() < .5;
      await go(170, k => $(".g-bw").setAttribute("transform", `translate(180 ${78 + k * 20})`));
      await go(250, k => put(180 + k * 3, 100 + k * 68, Math.sin(k * 3.14) * 5));
      if (bowled) { await go(80, k => put(183 - k * 2, 168 + k * 14)); LOOK.SND.stumps(); all.forEach((s, k) => s.setAttribute("transform", `rotate(${[-48, 20, 62][k]} ${175 + k * 5} 190) translate(${[-6, 0, 7][k]} -4)`)) }
      else {
        LOOK.SND.bat(); LOOK.buzz(20); $(".g-wb").setAttribute("d", "M7 0l12-7");
        const q = LOOK.pick(FIELDERS), a = RN() * 6.283, far = { 0: .24, 1: .52, 2: .76, 3: .9, 4: 1.06, 6: 1.24 }[runs] || .5, ex = W ? 180 + q[0] : 180 + Math.cos(a) * 158 * far, ey = W ? 140 + q[1] : 140 + Math.sin(a) * 120 * far, hi = runs === 6 ? 64 : W ? 48 : runs === 4 ? 7 : 3, tr = $(".g-tr"); let p = "";
        tr.setAttribute("opacity", .85);
        await go(runs === 6 ? 760 : W ? 640 : runs === 4 ? 560 : 380, k => { const e = 1 - Math.pow(1 - k, runs === 6 || W ? 1.2 : 2), X = 183 + (ex - 183) * e, Y = 168 + (ey - 168) * e, h = Math.sin(e * 3.1416) * hi; put(X, Y, h); p += (p ? "L" : "M") + X.toFixed(1) + " " + (Y - h).toFixed(1); tr.setAttribute("d", p); if (runs > 0 && runs < 4) $(".g-bt").setAttribute("transform", `translate(191 ${170 - Math.abs(Math.sin(k * 3.1416 * runs / 2)) * 62})`) })
      }
      if (!live) return;
      moment(r); done(); tm = setTimeout(() => live && reset(), 1300)
    })();
    return () => { live = false; cancelAnimationFrame(raf); clearTimeout(tm); reset() }
  }
  // Which year's players a new game uses.
  function YearPick({ value, onPick }) {
    return H("div", { role: "group", "aria-label": "Player list", style: { display: "flex", gap: 8 } }, [[2027, "2027 players", "Latest squads"], [2026, "2026 players", "Last year\u2019s squads"]].map(([y, name, sub]) =>
      H("button", { key: y, type: "button", "aria-pressed": value === y, onClick: () => { LOOK.SND.tap(); onPick(y) }, style: { flex: 1, minHeight: 58, padding: "9px 6px", borderRadius: 14, border: "4px solid #1D1030", cursor: "pointer", fontFamily: "inherit", background: value === y ? "#FFC83D" : "#4A2F9E", color: value === y ? "#1D1030" : "#fff" } },
        H("div", { style: { fontFamily: "Lilita,Baloo,system-ui", fontSize: 17 } }, (value === y ? "\u2713 " : "") + name), H("div", { style: { fontSize: 12.5, marginTop: 2 } }, sub))))
  }
  function moment(r) {
    if (r === "6") { LOOK.boom("SIX!", "#FFC83D", "#FF7A45"); LOOK.SND.horn(); LOOK.SND.cheer(.7); LOOK.buzz([50, 40, 90]); LOOK.shake() }
    else if (r === "4") { LOOK.boom("FOUR!", "#4FC3FF", "#1F6FD6"); LOOK.SND.cheer(.5); LOOK.buzz(60) }
    else if (r === "W") { LOOK.boom("OUT!", "#E2382D", "#5B1130", false); LOOK.SND.groan(); LOOK.buzz([120, 50, 120]); LOOK.shake() }
  }

