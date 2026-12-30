// Two people play a whole season to the awards, each at their own pace.
const C=require('./common'),L=require('./lib');C.run('two-phone-season',5830,async(b,port,log,ok)=>{const p=await L.phone(b,port,'uidA'),q=await L.phone(b,port,'uidB');for(const x of[p,q])x.on('dialog',d=>d.accept());const code=await L.host(p,'Mumbai','Ann');await L.join(q,code,'Chennai','Bob');await C.toSeason([p,q]);
await L.click(p,'Sim All AI');let end=false;const n={uidA:0,uidB:0},ended={uidA:new Set,uidB:new Set};
const drive=async(x,id)=>{let last='',at=Date.now();while(!end){const s=await L.txt(x);if(/SEASON END/.test(s))return;if(s!==last){last=s;at=Date.now()}if(Date.now()-at>45000)throw Error(id+' FROZE: '+s.slice(0,400));const tap=async(t,k=0)=>{const l=x.locator('#root button:enabled',{hasText:t});if(await l.count()<=k)return false;return l.nth(k).click({timeout:1500}).then(()=>true,()=>false)};
const over=/Continue to Season|Back to Playoffs|Season awards →|Saving result/.test(s);if(over){const m=await x.evaluate(([c,t])=>firebase.database().ref('sessions/'+c+'/live/'+t).once('value').then(v=>v.val()),[code,id==='uidA'?'MUM':'CHN']);if(m)ended[id].add(m);n[id]=ended[id].size} // by match, not by tap: after the final the awards open by themselves
if(over)await tap(/Continue to Season|Back to Playoffs|Season awards →/)
else if(/What will you do/.test(s))await tap('Bat First');else if(/Today's Playing XI/.test(s)){if(await tap('Auto XI'))await tap('Confirm & Continue')}
else if(/INNINGS/.test(s))await tap('Quick Sim');
else if(/MY FIXTURES|YOUR NEXT MATCH/.test(s)){if(/still in another match/.test(s)&&await tap(/^Play( H2H)?$/,1));else await tap(/Play Match|Start H2H/)}
else if(/PLAYOFFS/.test(s)){await tap(/^▶ Play/)||await tap(/^⏩ Sim/)}
await x.waitForTimeout(120)}};
await Promise.all([drive(p,'uidA'),drive(q,'uidB')]).catch(e=>{end=true;throw e});
const d=await L.db(port);log('matches finished by Ann',n.uidA,'by Bob',n.uidB,'seeds',d.playoffs.seeds.join(),'champion',d.meta.champion);
ok(Object.values(d.fixtures).every(f=>f.result&&f.score),'all 70 league results saved');ok(Object.keys(d.stats).length===74,'74 scorecards, none doubled',Object.keys(d.stats).length);ok(d.meta.champion===d.playoffs.res.final.winner,'champion won the final');ok(n.uidA>=14&&n.uidB>=14,'both played all 14 of their matches');
const inPlayoffs=t=>Object.values(d.playoffs.res).filter(r=>r.home===t||r.away===t).length;ok(n.uidA===14+inPlayoffs('MUM')&&n.uidB===14+inPlayoffs('CHN'),'each played exactly their own playoff ties');
const a=await L.wait(p,/COACH POINTS[\s\S]*CHAMPION/,12000),z=await L.wait(q,/COACH POINTS[\s\S]*CHAMPION/,12000);ok(a.match(/FINAL STANDINGS[\s\S]*?INDIVIDUAL/)[0]===z.match(/FINAL STANDINGS[\s\S]*?INDIVIDUAL/)[0],'both phones show the same final table');ok(!p.errs.length&&!q.errs.length,'no errors',p.errs+q.errs)});
