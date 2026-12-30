// The final's result stays on screen until each finalist taps; everyone else goes straight to the awards.
const C=require('./common'),L=require('./lib');C.run('final-result',6020,async(b,port,log,ok)=>{const [p,q,r]=await Promise.all(['uidA','uidB','uidC'].map(u=>L.phone(b,port,u))),z=await L.phone(b,port,'uidZ');
const code=await L.host(p,'Mumbai','Ann');await L.join(q,code,'Chennai','Bob');await L.join(r,code,'Bengaluru','Cy');await C.toSeason([p,q,r]);
const d=await L.db(port),u={'meta/status':'playoffs',matches:null,live:null},R={result:'x',score:null};for(const f of Object.values(d.fixtures))Object.assign(u,{[`fixtures/${f.id}/result`]:'x',[`fixtures/${f.id}/winner`]:f.home});
u.playoffs={seeds:['MUM','BNG','CHN','GJ'],res:{qf1:{...R,home:'MUM',away:'BNG',winner:'MUM'},eli:{...R,home:'CHN',away:'GJ',winner:'CHN'},qf2:{...R,home:'BNG',away:'CHN',winner:'CHN'}}};
await z.evaluate(([c,u])=>firebase.database().ref('sessions/'+c).update(u),[code,u]);await Promise.all([p,q,r].map(x=>L.wait(x,/PLAYOFFS/)));
// Once the result is up, notes anything that replaces it, however briefly.
for(const x of[p,q])await x.evaluate(()=>{window.gone=0;let seen=false;window.obs=new MutationObserver(()=>{const t=document.getElementById('root').innerText,on=/YOU WON|Match Over/.test(t);if(on)seen=true;else if(seen)gone++});obs.observe(document.getElementById('root'),{childList:true,subtree:true})});
await L.click(p,/Play .*Final/i);await Promise.all([p,q].map(async x=>{const s=await L.wait(x,/What will you do|Playing XI/);if(/What will/.test(s))await L.click(x,'Bat First');await L.xi(x);await L.click(x,'Quick Sim')}));
await L.wait(r,/SEASON END/,30000);ok((await L.db(port)).meta.status==='awards','Cy, who was not in the final, goes to the awards');
const shows=async x=>{const s=await L.txt(x);return /Season awards →/.test(s)&&/YOU WON|Match Over/.test(s)&&!/SEASON END/.test(s)};await p.waitForTimeout(6000);ok(await shows(p)&&await shows(q),'six seconds later both finalists still see the result');
const g=await Promise.all([p,q].map(x=>x.evaluate(()=>{obs.disconnect();return gone})));ok(!g[0]&&!g[1],'nothing interrupts the result, not even for a moment',g);
if(process.env.SHOTS)for(const [w,h] of[[390,664],[320,568]]){await p.setViewportSize({width:w,height:h});await p.waitForTimeout(200);await p.screenshot({path:`${process.env.SHOTS}/${w}.png`});const t=p.locator('button',{hasText:'Season awards'});await t.scrollIntoViewIfNeeded();await p.screenshot({path:`${process.env.SHOTS}/${w}b.png`})}
await L.click(p,'Season awards');await L.wait(p,/SEASON END/);await p.waitForTimeout(1500);ok(await shows(q),"Ann's tap does not move Bob on");
await q.reload();await L.wait(q,/Season awards →/);ok(1,'still there if Bob reopens the game');await L.click(q,'Season awards');await L.wait(q,/SEASON END/);ok(1,'his tap opens the awards');
await p.reload();await L.wait(p,/SEASON END/);ok(1,'reopening later goes straight to the awards');ok(![p,q,r].some(x=>x.errs.length),'no page errors',[p,q,r].map(x=>x.errs).join())},110000)
