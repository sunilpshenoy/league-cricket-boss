const {chromium}=require('playwright');const L=require('./lib');const {spawn}=require('child_process');
exports.run=async(name,port,fn,limit=240000)=>{const s=spawn('node',['server.js',port],{cwd:__dirname});await new Promise(r=>s.stdout.once('data',r));const b=await chromium.launch({args:['--disable-features=LocalNetworkAccessChecks,BlockInsecurePrivateNetworkRequests']});
 let fails=0;const log=(...a)=>console.log(`[${name}]`,...a);const ok=(c,t,x='')=>{if(!c)fails++;log(c?'PASS':'FAIL',t,c?'':x)};const k=setTimeout(()=>{log('FAIL HARD TIMEOUT');s.kill();process.exit(2)},limit);
 try{await fn(b,port,log,ok)}catch(e){fails++;log('FAIL',e.message.slice(0,600))}clearTimeout(k);await b.close();s.kill();log(fails?`${fails} FAILED`:'all passed');process.exit(fails?1:0)};
exports.toSeason=async(ps)=>{for(const p of ps)await L.click(p,"I'm Ready");await L.click(ps[0],/Start \(/);await L.click(ps[0],'Auto-Complete');await Promise.all(ps.map(L.leaders))};
exports.play=async(p,port,winner,btn=/Play Match|Start H2H/)=>{const d=await L.db(port);const uid=await p.evaluate(()=>JSON.parse(localStorage.lcb_session).uid);const team=d.players[uid].teamId;const fx=Object.values(d.fixtures).filter(f=>!f.result&&(f.home===team||f.away===team)).sort((a,b)=>a.id-b.id)[0];
 if(winner)await p.evaluate(v=>{window.OR=window.OR||Math.random;Math.random=()=>v},(winner==='me')===(fx.home===team)?.1:.9);
 await L.click(p,btn);await L.wait(p,/COIN TOSS|INNINGS|Playing XI/);await p.evaluate(()=>{if(window.OR)Math.random=window.OR});return {fx,team}};
