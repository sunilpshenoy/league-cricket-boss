// The clock keeps moving while computer teams bid; only the host can auto-complete, after confirming.
const C=require('./common'),L=require('./lib');C.run('clock',5900,async(b,port,log,ok)=>{const p=await L.phone(b,port,'uidA'),q=await L.phone(b,port,'uidB'),z=await L.phone(b,port,'uidZ');
const code=await L.host(p,'Mumbai','Ann');await L.join(q,code,'Chennai','Bob');for(const x of[p,q])await L.click(x,"I'm Ready");await L.click(p,/Start \(/);await Promise.all([p,q].map(x=>L.wait(x,/ON THE BLOCK/)));
const au=async()=>(await L.db(port)).auction,rd=x=>x.evaluate(()=>{const[m,s]=document.querySelector('[data-clock=time]').innerText.split(':');return{t:m*60+ +s,w:document.querySelector('[data-clock=bar]').getBoundingClientRect().width}});
const set=v=>z.evaluate(async([c,v])=>{const o=(await firebase.database().ref('.info/serverTimeOffset').once('value')).val();return firebase.database().ref('sessions/'+c+'/auction').update({...v,bidAt:Date.now()+o-v.gone*1000,gone:null})},[code,v]);
// a real first player, bid up by the computer teams alone
await set({gone:0,bid:2,bidder:null,passed:null});await p.waitForTimeout(400);const bids=new Set(),seen=[];for(let i=0;i<13;i++){const a=await au();bids.add(a.bid);seen.push([await rd(p),await rd(q)]);await p.waitForTimeout(950)}
const f=seen[0],e=seen[12];log('clock',seen.map(x=>x[0].t).join(' '),'| computer bids',bids.size);ok((await au()).idx===0&&bids.size>=5,'computer teams kept bidding on the same player');
for(const i of[0,1]){ok(f[i].t-e[i].t>=10,(i?'Bob':'Ann')+': the time runs down through the bids',[f[i].t,e[i].t]);ok(f[i].w-e[i].w>=15,(i?'Bob':'Ann')+': the bar moves with it',[f[i].w,e[i].w])}
ok(seen.every((x,i)=>!i||x[0].t<=seen[i-1][0].t),'it never jumps back up');ok(Math.abs(e[0].t-e[1].t)<=1,'both phones agree');
// a late computer bid still leaves time to answer
await set({gone:108,bid:2,bidder:null,passed:null});await L.db(port);for(let i=0;i<60&&!(await au()).bidder;i++)await p.waitForTimeout(100);await p.waitForTimeout(300);let t=(await rd(q)).t;ok(t>=26&&t<=30,'a computer bid with 12 seconds left puts 30 on the clock',t);
await L.click(p,/^Bid/);await p.waitForTimeout(500);t=(await rd(q)).t;ok(t>=117,"a coach's bid gives the other a fresh two minutes",t);
// auto-complete
ok(await q.locator('button',{hasText:'Auto-Complete'}).count()===0,'Bob has no Auto-Complete button');
await z.evaluate(c=>firebase.database().ref('sessions/'+c+'/presence').update({MUM:'?'}),code);await L.wait(q,/Ann is away/);ok(await q.locator('button',{hasText:'Auto-Complete'}).count()===0,'nor when the host is away');await z.evaluate(c=>firebase.database().ref('sessions/'+c+'/presence').update({MUM:'ONLINE'}),code);
await set({gone:0,bid:60,bidder:'CHN',passed:null});await L.wait(p,/60Cr/);const n=(await au()).idx;await L.click(p,'Auto-Complete');await L.wait(p,/Finish the auction now\?/);await p.waitForTimeout(1200);ok((await au()).idx===n,'one tap only asks');
for(const [w,h] of[[390,664],[320,568]]){await p.setViewportSize({width:w,height:h});await p.locator('[role=alertdialog]').scrollIntoViewIfNeeded();if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/confirm-${w}.png`});ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),w+': fits the screen')}
await L.click(p,'Keep bidding');await p.waitForTimeout(800);ok((await au()).idx===n&&!/Finish the auction now/.test(await L.txt(p)),'Keep bidding changes nothing');
await L.auto(p);await Promise.all([p,q].map(x=>L.wait(x,/Appoint Your Leaders/,30000)));ok((await L.db(port)).auction.done,'Yes finishes the auction for both');ok(!p.errs.length&&!q.errs.length,'no page errors',p.errs+q.errs)},100000)
