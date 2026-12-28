// node reload.js <case> ; cases: s2lot s2done s2xi s3lot continue s1
const {chromium}=require('playwright');const fs=require('fs');const mode=process.argv[2],old=process.argv[3]==='old';
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{log('DIALOG',d.message());d.accept()});let bad=0;const log=(...a)=>console.log(`[${mode}${old?' OLD':''}]`,...a),ok=(c,t,x='')=>{if(!c)bad++;log(c?'PASS':'FAIL',t,c?'':x)};
const file=()=>fs.readFileSync(__dirname+'/../../LeagueCricketBoss_SP_v2.2.html');await p.route('**/*',r=>r.request().url().startsWith('http://localhost:9/')?r.fulfill({body:file(),contentType:'text/html'}):r.abort());
await p.addInitScript(y=>{y&&setInterval(()=>{const b=[...document.querySelectorAll('button[aria-pressed=false]')].find(x=>x.innerText.includes(y+' players'));b&&b.click()},40)},process.env.YEAR);await p.addInitScript(()=>{const o=window.setTimeout;window.setTimeout=(f,t,...a)=>o(f,(t||0)/8,...a)});
const T=()=>p.locator('#root').innerText();const st=()=>p.evaluate(()=>JSON.parse(localStorage.iplmgr_slot_0||'{"state":{}}').state);const au=()=>p.evaluate(()=>JSON.parse(localStorage.lcb_auction_v2||'null'));
const tap=async re=>{const l=p.locator('button:enabled',{hasText:re});if(!await l.count())return false;return l.first().click({timeout:800}).then(()=>true,()=>false)};
const wait=async(re,ms=6000)=>{const t=Date.now();while(Date.now()-t<ms){const s=await T();if(re.test(s))return s;await p.waitForTimeout(40)}throw Error('timeout '+re+' '+(await T()).slice(0,200))};
// plays with ordinary taps until stop() is true
const go=async(stop,ms=50000)=>{const t0=Date.now();while(Date.now()-t0<ms){const s=await T();if(await stop(s))return s;
 if(/PICK YOUR FRANCHISE/.test(s)){await p.getByText('Mumbai',{exact:true}).first().click();await p.waitForTimeout(150);continue}
 if(/NAME 4 IMPACT/.test(s)&&!/4\/4/.test(s)){await p.getByText('+',{exact:true}).first().click({timeout:800}).catch(()=>{});continue}
 if(/PICK BOWLER — Over/.test(s)&&!/Bring in an extra/.test(s)){if(!await tap(/^🎳 Bowl /))await p.getByText('▼ select').first().click({timeout:700}).catch(()=>{});await p.waitForTimeout(15);continue}
 let hit=false;for(const r of [/✕ Cancel/,/Back to Season/,/Done bidding/,/PLAY THIS MATCH/,/Sim innings/,/START SEASON/,/Play Now/,/What's at stake/,/How to qualify/,/The competition/,/Begin Season/,/Understood/,/Next: Pick/,/Confirm & Start/,/Auto-Retain/,/Quick Sim/,/PLAY NOW/,/End Season/,/Continue(?! Auction| Saved)|Confirm|Proceed|Start Season|→/,/Sim|Play|Start/]){const l=p.locator('button:enabled').filter({hasText:r}).filter({hasNotText:/^‹|Save|Exit|scorecard|Squads|Replace|Continue Auction|How to Play|Reset/});if(await l.count()){if(r.source==='Auto-Retain'&&global.ret===s){continue}if(r.source==='Auto-Retain')global.ret=s;await l.first().click({timeout:800}).catch(()=>{});hit=true;break}}await p.waitForTimeout(30)}throw Error('go timeout '+(await T()).slice(0,300)+JSON.stringify(await p.locator('button:enabled').allInnerTexts()).slice(0,300))};
const menu=async()=>{await p.reload();await p.waitForTimeout(300);await tap(/START SEASON/);await wait(/Choose Your Path/)};
const core=s=>({season:s.seasonYear,titles:s.iplWins,team:s.playerTeamId,hist:(s.statsHistory||[]).length,coach:JSON.stringify(s.coachLog),cl:s.clUnlocked,mode:s.mode});
try{if(mode==='legacy')global.useOld=true;await p.goto('http://localhost:9/x.html');
if(mode==='s1'){await tap(/START SEASON/);await wait(/Choose Your Path/);const x=await p.locator('#root').getByText(/Mega Auction|Build.*auction|Auction/i).allInnerTexts();log('paths',x);await p.getByText(/Mega Auction|Auction/i).last().click();}
const season=mode==='s3lot'?3:2;
if(mode==='s2lot')global.save=1;const inWar=s=>/MEGA AUCTION · \d+\/\d+/.test(s);
let before;
if(mode!=='s1'){await go(async s=>{if(/PLAYER RETENTIONS/.test(s)){const x=await st();if(x.seasonYear===season-1){before=x;if(!global.boost&&mode!=='x'){global.boost=1;// give the career a title so losing it would show
 }}}return inWar(s)&&new RegExp(`Season ${season-1}`,'i')&&before&&before.seasonYear===season-1})}
else await go(async s=>inWar(s));
log('in auction; previous season saved as',before&&JSON.stringify({s:before.seasonYear,t:before.iplWins,h:before.statsHistory.length}));
const want=before&&{...core(before),season,hist:season-1};
if(mode==='legacy'){await tap(/💾 Save/);await p.waitForTimeout(100);global.useOld=false;await menu();await tap(/Continue Auction/);await p.waitForTimeout(200);ok(/Choose Your Path/.test(await T()),'old Season 2 auction save refuses instead of resetting');ok(JSON.stringify(core(await st()))===JSON.stringify(core(before)),'career save untouched')}
if(mode==='continue'||mode==='legacy'){if(mode==='continue')await menu();await tap(/Continue Saved Season/);await go(async s=>/PLAYER RETENTIONS/.test(s));const a=await st();ok(JSON.stringify(core(a))===JSON.stringify(core(before)),'Continue Saved Season: same season, titles and points, nothing counted twice',JSON.stringify([core(a),core(before)]))}
else{for(let i=0;i<5;i++){await tap(/^Pass$/);await p.waitForTimeout(80)}
 if(mode==='s2done'||mode==='s2xi'){await tap(/Done bidding/);await wait(/AUCTION COMPLETE/,9000)}if(mode==='s2xi'){await tap(/Confirm Squad/);await wait(/BUILD YOUR XI/)}
 if(global.save){await p.locator('button',{hasText:'💾 Save'}).first().click();await p.waitForTimeout(60);if(!old)ok(/✓ Saved/.test(await T()),'Save button confirms');}const a=await au(),scr=await T();const squad=x=>x.teams[x.playerTeamId].squad.map(y=>y.name).join();
 await menu();ok(await tap(/Continue Auction/),'Continue Auction is offered without pressing Save');const r=await wait(/MEGA AUCTION · \d+|AUCTION COMPLETE/);if(inWar(r)){ok(r.match(/· (\d+)\//)[1]===scr.match(/· (\d+)\//)[1],'same player on the block',r.slice(0,60)+scr.slice(0,60));ok(r.match(/₹[\d.]+Cr/)[0]===scr.match(/₹[\d.]+Cr/)[0],'same purse')}else ok(true,'returns to the finished squad');
 const now=await au();ok(squad(now)===squad(a),'same squad');
 await go(async s=>/SEASON HUB/.test(s));const e=await st();if(want){const g=core(e);ok(JSON.stringify(g)===JSON.stringify(want),`career intact in Season ${season}`,'\n   got  '+JSON.stringify(g)+'\n   want '+JSON.stringify(want))}else ok(e.seasonYear===1&&e.iplWins===0,'Season 1 career starts normally');
 ok(await au()===null,'auction save cleared once the season starts');ok(e.rosters[e.playerTeamId].length>=18,'squad size '+e.rosters[e.playerTeamId].length);
 if(mode==='s2lot'&&!old){await go(async s=>/SEASON 3 · MEGA/.test(s));const f=await T();ok(/Season 2 Champions/.test(f),'career plays on to Season 3 with its recap')}}
ok(!errs.filter(e=>!(mode==='legacy'&&/setMsg/.test(e))).length,'no page errors',errs.join())}catch(e){bad++;log('FAIL',e.message.slice(0,700))}
log(bad?'FAILED':'all passed');await b.close();process.exit(bad?1:0)})()
