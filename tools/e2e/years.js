// The host's choice of player list: every phone uses it, and older games keep 2026.
const C=require('./common'),L=require('./lib');const SHOT=process.env.SHOT;
const code=async(p,year)=>{await L.click(p,'Host a Game');await p.getByText('Mumbai',{exact:true}).click();await L.click(p,'Next');await p.locator('input').fill('Ann');if(year)await L.click(p,year+' players');if(SHOT)await p.screenshot({path:SHOT+'/mp_pick.png'});await L.click(p,'Create Game');await L.click(p,'Understood');return (await L.wait(p,/GAME LOBBY/)).match(/\b[A-Z0-9]{6}\b/)[0]};
[['new',null,5860],['last',2026,5870],['old',null,5880]].reduce((q,[kind,year,port])=>q.then(()=>new Promise(done=>{const {spawn}=require('child_process');if(process.argv[2])return done();const c=spawn('node',[__filename,kind,year||'',port],{cwd:__dirname,stdio:'inherit'});c.on('close',x=>{if(x)process.exitCode=1;done()})})),Promise.resolve());
if(process.argv[2]){const kind=process.argv[2],year=process.argv[3],port=+process.argv[4],want=kind==='new'?2027:2026;C.run('years '+kind,port,async(b,port,log,ok)=>{
 const p=await L.phone(b,port,'uidA',null),q=await L.phone(b,port,'uidB',null);const k=await code(p,year);
 if(kind==='old')await L.set(p,`sessions/${k}/meta`,{year:null});
 await L.join(q,k,'Chennai','Bob');await L.wait(q,new RegExp(want+' players'));await L.wait(p,new RegExp(want+' players'));ok(1,`both lobbies say ${want} players`);if(SHOT)await p.screenshot({path:SHOT+'/mp_lobby_'+kind+'.png'});
 await L.click(p,"I'm Ready");await L.click(q,"I'm Ready");await L.click(p,/Start \(/);await L.wait(p,/ON THE BLOCK/);await L.wait(q,/ON THE BLOCK/);if(SHOT)await p.screenshot({path:SHOT+'/mp_block_'+kind+'.png'});
 const pool=Object.values((await L.db(port)).auction.pool),has=n=>pool.some(x=>x.name===n);
 ok(pool.length===(want===2027?249:185),'the auction has the right number of players',pool.length);
 ok(has('Ben Stoakes')===(want===2027)&&has('MS Dhonii')===(want===2026),'and they are the right year\u2019s players');
 await L.click(p,'Auto-Complete');await Promise.all([p,q].map(L.leaders));
 const d=await L.db(port),n=Object.values(d.squads).flatMap(x=>Object.values(x.players).map(y=>y.name));ok(new Set(n).size===n.length&&n.length>=pool.length,'everyone is in one squad',n.length);
 ok(!p.errs.length&&!q.errs.length,'no page errors',p.errs+q.errs)},100000)}
