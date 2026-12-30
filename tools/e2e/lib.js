// Test phones: a real browser running the real published page with the genuine
// Firebase 9.23.0 library, pointed at a private database on this machine.
// The live database is never contacted.
const fs=require('fs');const N=__dirname+'/node_modules/firebase9/';const LIVE=__dirname+'/../../';
const T=p=>p.locator('#root').innerText();exports.txt=T;
exports.phone=async(b,port,uid,ls)=>{const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
 await c.addInitScript(s=>{localStorage.setItem('lcb_seen_howto','1');for(const s of [sessionStorage,localStorage])s.removeItem('firebase:previous_websocket_failure')});
 await c.route('**/*',r=>{const u=r.request().url();
  if(u.includes('firebasejs')){const f=u.split('/').pop();if(f.includes('auth'))return r.fulfill({contentType:'application/javascript',body:`firebase.auth=()=>({signInAnonymously:()=>Promise.resolve({user:{uid:'${uid}'}})});`});
   return r.fulfill({contentType:'application/javascript',body:fs.readFileSync(N+f,'utf8')+(f.includes('database')?';(()=>{const d=firebase.database;const P={};window.__shim=r=>{let p=Object.getPrototypeOf(r);while(p&&p!==Object.prototype){if(p.hasOwnProperty("get"))p.get=function(){return this.once("value")};p=Object.getPrototypeOf(p)}};const C=firebase.database.Reference&&firebase.database.Reference.prototype;let p=C;while(p&&p!==Object.prototype){if(p.hasOwnProperty("get"))p.get=function(){return this.once("value")};p=Object.getPrototypeOf(p)}})()':'')})}
  if(u.startsWith('http://localhost:9/')){const f=LIVE+u.slice(19).split('?')[0];if(!fs.existsSync(f))return r.fulfill({status:404});let s=fs.readFileSync(f);
   if(f.endsWith('.html'))s=s.toString().replace('https://ipl-manager-2026-sunil-default-rtdb.firebaseio.com',`http://127.0.0.1:${port}/?ns=lcb`);
   return r.fulfill({contentType:f.endsWith('.html')?'text/html':undefined,body:s})}
  return u.includes('127.0.0.1')?r.continue():r.abort()});
 await p.goto('http://localhost:9/LeagueCricketBoss_MP_v1.5.html');await p.waitForTimeout(700);return p};
const click=exports.click=(p,t,o={})=>p.locator('button',{hasText:t}).first().click({timeout:o.timeout||8000});
const wait=exports.wait=async(p,re,ms=15000)=>{const t0=Date.now();while(Date.now()-t0<ms){const s=await T(p);if(re.test(s))return s;await p.waitForTimeout(100)}throw Error('timeout '+re+' :: '+(await T(p)).slice(0,300))};
exports.host=async(p,team,name)=>{await click(p,'Host a Game');await p.getByText(team,{exact:true}).click();await click(p,'Next');await p.locator('input').fill(name);if(process.env.YEAR)await click(p,process.env.YEAR+' players');await click(p,'Create Game');await click(p,'Understood');const s=await wait(p,/GAME LOBBY/);return s.match(/\n([A-Z2-9]{6})\n/)[1]};
exports.join=async(p,code,team,name)=>{await click(p,'Join a Game');await p.locator('input').fill(code);await p.locator('button').last().click();await wait(p,/Hyderabad/);await p.getByText(team,{exact:true}).click();await click(p,'Next');await p.locator('input').fill(name);await p.locator('button').last().click();await click(p,'Understood');await wait(p,/GAME LOBBY/)};
exports.leaders=async p=>{await wait(p,/Appoint Your Leaders/,60000);await p.waitForTimeout(400);const n=await p.locator('button').count();await p.locator('button').nth(1).click();await p.waitForTimeout(150);await p.locator('button').nth(n-5).click();await click(p,'Confirm Leadership');await wait(p,/MY FIXTURES/)};
exports.xi=async p=>{await wait(p,/Playing XI/);await click(p,'Auto XI');await click(p,'Confirm & Continue')};
exports.db=async port=>{const r=await fetch(`http://127.0.0.1:${port+1}/`);const d=JSON.parse(await r.text());return Object.values(d.sessions)[0]};
exports.set=(p,path,v)=>p.evaluate(([a,b])=>firebase.database().ref(a).update(b),[path,v]);

// During the auction the sales log is the record; squads are saved at the end.
exports.squads=d=>{if(d.auction.done)return d.squads;const o={};for(const t of 'MUM CHN BNG GJ KOL DEL LKO PJB RJN HYD'.split(' '))o[t]={players:[],purse:120};for(const x of Object.values(d.auction.log||[])){o[x.team].players.push({name:x.name,paid:x.price});o[x.team].purse=Math.round((o[x.team].purse-x.price)*10)/10}return o};
// The host's Auto-Complete button, then its confirmation.
exports.auto=async p=>{await click(p,'Auto-Complete');await click(p,'Yes, finish it')};
