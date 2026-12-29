// the auction must carry on when the host's phone does not
const C=require('./common'),L=require('./lib');C.run('host-gone',5820,async(b,port,log,ok)=>{let p=await L.phone(b,port,'uidA');const q=await L.phone(b,port,'uidB');for(const x of[p,q])x.on('dialog',d=>d.accept());
const code=await L.host(p,'Mumbai','Ann');await L.join(q,code,'Chennai','Bob');for(const x of[p,q])await L.click(x,"I'm Ready");
const z=await L.phone(b,port,'uidZ'); // changes made by the test come from outside, never from a playing phone
const au=async()=>(await L.db(port)).auction,put=(path,v)=>z.evaluate(([a,v])=>firebase.database().ref(a).set(v),['sessions/'+code+'/'+path,v]),set=v=>z.evaluate(([c,v])=>firebase.database().ref('sessions/'+c+'/auction').update(v),[code,v]);
const now=()=>q.evaluate(()=>firebase.database().ref('.info/serverTimeOffset').once('value').then(x=>Date.now()+x.val()));
const until=async(f,ms,t)=>{const t0=Date.now();while(Date.now()-t0<ms){if(await f())return ((Date.now()-t0)/1000).toFixed(1);await q.waitForTimeout(80)}throw Error('timeout: '+t)};
// 1. host leaves the lobby
await p.context().close();await put('presence/MUM','OFFLINE');await L.wait(q,/The host is away\. You can start/);await L.click(q,/Start \(/);let t=await until(async()=>(await au())?.pool,9000,'auction set up');await L.wait(q,/ON THE BLOCK/);ok(1,`host gone from the lobby: Bob starts, auction ready in ${t}s`);await L.wait(q,/Ann is away\. The auction carries on/);
t=await until(async()=>(await au()).bidder,6000,'computer bid');ok(1,'computer teams bid without the host');
let i=(await au()).idx;await L.click(q,/^Pass$/);t=await until(async()=>(await au()).idx>i,40000,'sale');ok(1,`Bob passes: next player without the host (${t}s)`);
// 2. phone frozen but still shown as online
await put('presence/MUM','ONLINE');i=(await au()).idx;await set({bid:30,bidder:'CHN',passed:null,bidAt:await now()-119000});t=await until(async()=>(await au()).idx>i,12000,'standby');ok(+t>4,`host's phone frozen, not reported: Bob's phone steps in (${t}s)`);
t=await until(async()=>(await au()).bidder,12000,'standby bids');ok(1,`computer teams still bid (${t}s)`);
// 3. host comes back
p=await L.phone(b,port,'uidA',null);await p.evaluate(c=>localStorage.setItem('lcb_session',JSON.stringify({code:c,teamId:'MUM',uid:'uidA'})),code);await p.reload();await L.wait(p,/ON THE BLOCK/);const a1=await au();ok(a1.pool.length===(process.env.YEAR==="2026"?185:249)&&Object.values(a1.log).length>=1,'host returns to the same auction');
// 3b. the host's connection drops, the auction moves on, and stale actions arrive late
i=(await au()).idx;await set({bid:30,bidder:'MUM',passed:null,bidAt:await now()});await L.wait(p,/Leading/);await p.evaluate(()=>firebase.database().goOffline());await put('presence/MUM','OFFLINE');
await L.click(q,/^Pass$/);await until(async()=>(await au()).idx>i,16000,'sale while host is cut off');for(let k=0;k<3;k++){const at=(await au()).idx;await set({bid:30,bidder:'CHN',passed:null,bidAt:await now()-1000});await until(async()=>(await au()).idx>at,16000,'cut off '+k)}
await L.wait(p,/Reconnecting/);const before=await au();await p.evaluate(()=>firebase.database().goOnline());await p.waitForFunction(()=>!/Reconnecting/.test(document.body.innerText),null,{timeout:15000});await p.waitForTimeout(1500);const after=await au(),L1=Object.values(before.log),L2=Object.values(after.log);ok(JSON.stringify(L2.slice(0,L1.length))===JSON.stringify(L1)&&after.idx>=before.idx&&new Set(L2.map(x=>x.name)).size===L2.length,'host reconnects late: nothing is undone or repeated',[before.idx,after.idx]);
ok(new RegExp((await au()).pool[(await au()).idx].name).test(await L.txt(p)),'host sees the current player');
// 4. both phones believe the other is away, so both run it
await put('presence/MUM','?');await put('presence/CHN','?');await L.wait(p,/ON THE BLOCK/);const from=(await au()).idx;
for(let k=0;k<12;k++){const at=(await au()).idx;await set({bid:k%2?30:40,bidder:null,passed:{MUM:true,CHN:true},bidAt:await now()});await until(async()=>(await au()).idx>at,9000,'double '+k)}
let s=await L.db(port);const names=Object.values(s.auction.log).map(x=>x.name);ok(new Set(names).size===names.length&&s.auction.idx-from<=13,'two phones running it at once: no player sold twice or skipped',[from,s.auction.idx]);
await L.click(q,'Auto-Complete');await Promise.all([p,q].map(x=>L.wait(x,/Appoint Your Leaders/,30000)));s=await L.db(port);const own=Object.values(s.squads).flatMap(x=>Object.values(x.players).map(y=>y.name)).filter(x=>!/Reserve/.test(x));ok(own.length===s.auction.pool.length&&new Set(own).size===own.length,'finished: every player, one team each',own.length);ok(Object.values(s.auction.log).length===own.length&&Object.values(s.squads).every(x=>x.purse>=0),'sales and purses agree');ok(Object.keys(s.fixtures).length===70&&s.meta.status==='season','season ready');
// 5. connection drops
await q.evaluate(()=>firebase.database().goOffline());await L.wait(q,/No connection\. Reconnecting/,8000);await q.evaluate(()=>firebase.database().goOnline());await q.waitForFunction(()=>!/Reconnecting/.test(document.body.innerText),null,{timeout:8000});ok(1,'shows when the connection drops, clears when it is back');
const h=decodeURIComponent(await q.locator('a',{hasText:'Report a problem'}).getAttribute('href'));ok(/BUILD 20/.test(h)&&h.includes(code)&&!/Bob|Ann/.test(h),'problem report has the build and game code, no names');ok(!p.errs.length&&!q.errs.length,'no page errors',p.errs+q.errs)},180000);
