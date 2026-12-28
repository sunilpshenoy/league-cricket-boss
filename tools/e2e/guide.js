// The How to Play guide: shown on a first visit, reopened from the start screen.
const C=require('./common'),L=require('./lib');C.run('guide',5850,async(b,port,log,ok)=>{
for(const [w,h] of [[390,664],[320,568]]){const p=await L.phone(b,port,'uid'+w);await p.setViewportSize({width:w,height:h});
const shot=n=>process.env.SHOTS&&p.screenshot({path:`${process.env.SHOTS}/guide-${w}-${n}.png`});
await L.wait(p,/How to Play/);await p.waitForTimeout(300);await shot(1);await L.click(p,'How to Play');let s=await L.wait(p,/How to Play\n/);
ok(/ball by ball/.test(s)&&!/simulate instantly/.test(s),w+': the guide says computer matches are played too');ok(['1','10'].every(n=>s.split('\n').includes(n)),'ten numbered steps');
await shot(2);await p.evaluate(()=>window.scrollTo(0,1e5));await p.waitForTimeout(200);await shot(3);
ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'nothing runs off the side');
await L.click(p,'Got it');s=await L.wait(p,/Host a Game/);ok(await p.evaluate(()=>scrollY)===0,'back at the top of the start screen');
await p.context().addInitScript(()=>localStorage.removeItem('lcb_seen_howto'));await p.reload();await L.wait(p,/Got it/);await L.click(p,'Got it');await L.wait(p,/Host a Game/);ok(1,'a first visit shows it once, then the start screen');ok(!p.errs.length,'no errors',p.errs.join())}},60000);
