// auto-bid works for the player it was set on, then switches off
const C=require('./common'),L=require('./lib');C.run('auction-autobid',5810,async(b,port,log,ok)=>{const p=await L.phone(b,port,'uidA'),q=await L.phone(b,port,'uidB');
const code=await L.host(p,'Mumbai','Ann');await L.join(q,code,'Chennai','Bob');for(const x of[p,q])await L.click(x,"I'm Ready");await L.click(p,/Start \(/);await Promise.all([p,q].map(x=>L.wait(x,/ON THE BLOCK/)));
const z=await L.phone(b,port,'uidZ'); // changes made by the test come from outside, never from a playing phone
const au=async()=>(await L.db(port)).auction,set=v=>z.evaluate(([c,v])=>firebase.database().ref('sessions/'+c+'/auction').update(v),[code,v]);
const until=async(f,ms,t)=>{const t0=Date.now();while(Date.now()-t0<ms){if(await f())return;await p.waitForTimeout(80)}throw Error('timeout: '+t)};
const price=v=>set({bid:v,bidder:null,passed:null,bidAt:{'.sv':'timestamp'}});
for(const[me,other,T,start]of[[p,q,'MUM',50],[q,p,'CHN',35]]){const at=(await au()).idx;await price(start);await Promise.all([p,q].map(x=>L.wait(x,new RegExp(start+'Cr'))));
await me.locator('input[type=number]').fill('100');await L.click(me,'Set');await until(async()=>(await au()).bidder===T,5000,'first auto-bid');await L.click(other,/^Bid/);await until(async()=>{const x=await au();return x.bidder===T&&x.bid>=start+10},6000,'answers a rival');ok(1,T+': auto-bid still answers a rival bid on the same player');
await L.click(other,/^Pass$/);await until(async()=>(await au()).idx===at+1,6000,'sold');await me.waitForTimeout(900);const t=await L.txt(me);ok(!/Auto-bidding/.test(t)&&/⚡ Set/.test(t)&&(await me.locator('input[type=number]').inputValue())==='',T+': switched off and cleared for the next player');
await price(20);await me.waitForTimeout(2500);const x=await au();ok(x.idx===at+1&&x.bidder!==T,T+': does not bid on the next player',x.bidder)}
ok(!p.errs.length&&!q.errs.length,'no page errors',p.errs+q.errs)},80000);
