// Two saves to the same data at the same moment.
// stuck: a phone whose Firebase library has kept a refused save must recover by itself.
// result: a last ball the server refused must never be recorded as the result.
const C=require('./common'),L=require('./lib');const mode=process.argv[2]||'stuck',port=+process.argv[3]||(mode==='stuck'?5830:5840);
C.run('save-clash '+mode,port,async(b,port,log,ok)=>{const p=await L.phone(b,port,'uidA'),q=await L.phone(b,port,'uidB'),o=await L.phone(b,port,'uidZ');for(const x of[p,q])x.on('dialog',d=>d.accept());
const code=await L.host(p,'Mumbai','Ann');await L.join(q,code,'Chennai','Bob');const S='sessions/'+code;
if(mode==='stuck'){for(const x of[p,q])await L.click(x,"I'm Ready");await L.click(p,/Start \(/);for(const x of[p,q])await L.wait(x,/ON THE BLOCK/);
 await L.set(o,S+'/presence',{MUM:'?'});await L.set(o,S+'/auction',{bid:90,bidder:null,passed:null});await q.waitForTimeout(1200);
 // Ann looks away, so Bob's phone runs the auction and has the Auto-Complete button.
 // Overlap plain saves and transactions on Bob's phone until the library keeps a refused one.
 const held=()=>q.evaluate(()=>{const d=firebase.database()._delegate;return(d._repo||d._repoInternal).serverSyncTree_.pendingWriteTree_.allWrites.length});let kept=0,k=0;for(;k<150&&!kept;k++){const jam=(x,own)=>x.evaluate(async([a,own])=>{const R=firebase.database().ref(a),w=()=>new Promise(r=>setTimeout(r,Math.random()*12));for(let i=0;i<5;i++){await w();if(own&&i%2)R.update({probe:Math.random()});else R.transaction(c=>c&&{...c,probe:Math.random()}).catch(()=>{})}},[S+'/auction',own]);
  await Promise.all([jam(q,true),jam(o,false)]);await q.waitForTimeout(350);kept=await held();if(kept){await q.waitForTimeout(1200);kept=await held()}}
 ok(kept,'Bob\'s phone is holding a refused save (after '+k+' clashes)');
 // His tap cannot be saved. The phone must notice, reload itself and work on the next tap.
 const t0=Date.now();let back=0;q.on('load',()=>back++);await L.click(q,'Auto-Complete');for(let i=0;i<100&&!back;i++)await q.waitForTimeout(100);ok(back,'it reloads itself');await L.wait(q,/ON THE BLOCK/);await L.click(q,'Auto-Complete');
 await Promise.all([p,q].map(x=>L.wait(x,/Appoint Your Leaders/,30000)));ok(1,`both phones reach the season (${((Date.now()-t0)/1000).toFixed(1)}s)`);
 const s=await L.db(port),own=Object.values(s.squads).flatMap(x=>Object.values(x.players).map(y=>y.name)).filter(x=>!/Reserve/.test(x));ok(own.length===s.auction.pool.length&&new Set(own).size===own.length,'every player, one team each',own.length)}
else{await C.toSeason([p,q]);await L.click(p,/Start H2H/);await L.wait(p,/Bat First|toss/i);let id=Object.keys((await L.db(port)).matches)[0];
 for(const x of[p,q])await x.locator('button',{hasText:'Bat First'}).click({timeout:1500}).catch(()=>{});for(const x of[p,q])await L.xi(x);await L.wait(p,/Balanced|BWL|delivery|Quick/i);
 const M=S+'/matches/'+id;await o.evaluate(m=>{window.M=firebase.database().ref(m);return M.once('value').then(v=>{window.base=v.val()})},M);
 const fx=(await L.db(port)).matches[id].fixtureId;let wrong=0,open=0,last='';const N=60;
 // Bob's phone shows the match as over for a moment; the server has a different last ball.
 for(let k=0;k<N;k++){await o.evaluate(([s,fx])=>Promise.all([M.set(base),firebase.database().ref(s+'/fixtures/'+fx+'/result').set(null)]),[S,fx]);await q.waitForTimeout(120);
  await Promise.all([q.evaluate(m=>{firebase.database().ref(m).transaction(c=>c&&(c.phase==='playing'?{...c,phase:'done',winner:'MUM',result:'refused '+Math.random(),inn2:c.inn2||c.inn1}:undefined)).catch(()=>{})},M),
   o.evaluate(d=>new Promise(r=>setTimeout(r,d)).then(()=>M.transaction(c=>c&&(c.phase==='playing'?{...c,phase:'done',winner:'CHN',result:'accepted',inn2:c.inn2||c.inn1}:undefined))),Math.random()*4)]);
  let d;for(let i=0;i<40;i++){d=await L.db(port);if(d.matches[id].saved&&d.fixtures[fx].result)break;await q.waitForTimeout(50)}
  if(!d.matches[id].saved)open++;else if(d.fixtures[fx].result!==d.matches[id].result){wrong++;log('recorded',d.fixtures[fx].result,'| match says',d.matches[id].result,'| last round',last)}last=d.matches[id].result;await q.waitForTimeout(400)}
 ok(!wrong,`${N} contested endings: the recorded result is always the accepted one`,wrong+' wrong');ok(!open,'and is always saved',open+' never saved')}
ok(!p.errs.length&&!q.errs.length,'no page errors',p.errs+q.errs)},110000)
