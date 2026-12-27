// invite link, WhatsApp button, copy link, removing a player
const C=require('./common'),L=require('./lib');C.run('invite',5780,async(b,port,log,ok)=>{const U='http://localhost:9/LeagueCricketBoss_MP_v1.5.html';
const p=await L.phone(b,port,'uidA'),q=await L.phone(b,port,'uidB'),z=await L.phone(b,port,'uidC');const seen=[];let yes=true;for(const x of[p,q,z])x.on('dialog',d=>{seen.push(d.message());yes?d.accept():d.dismiss()});
const code=await L.host(p,'Mumbai','Ann');
const wa=await p.locator('a',{hasText:'Invite on WhatsApp'}).getAttribute('href');const msg=decodeURIComponent(wa.split('text=')[1]);const link=msg.match(/http\S+/)[0];ok(wa.startsWith('https://wa.me/?text=')&&link===U+'?game='+code&&msg.includes('Game code: '+code),'WhatsApp message carries the right link and code',msg);
await p.context().grantPermissions(['clipboard-read','clipboard-write']);await L.click(p,'Copy link');await L.wait(p,/✓ Copied/);ok(await p.evaluate(()=>navigator.clipboard.readText())===link,'Copy link copies the same link');

const via=async(x,team,name)=>{await x.goto(link);await L.wait(x,/JOIN · /);await L.wait(x,/Punjab/);await x.getByText(team,{exact:true}).click();await L.click(x,'Next');await x.locator('input').fill(name);await x.locator('button').last().click();await L.click(x,'Understood');await L.wait(x,/GAME LOBBY/)};
await via(q,'Chennai','Bob');ok(1,'link opens straight at picking a team, no code typed');ok(!q.url().includes('game='),'code leaves the address after use');
await q.reload();await L.wait(q,/GAME LOBBY/);ok(1,'a reload returns to the lobby');await q.goto(link);await L.wait(q,/GAME LOBBY/);ok(1,'tapping the link again when already in returns to the lobby');
ok(await q.locator('button',{hasText:'Remove'}).count()===0,'only the host sees Remove');await L.wait(p,/Bob/);ok(await p.locator('button',{hasText:'Remove'}).count()===1,'the host cannot remove themselves');
await L.click(p,"I'm Ready");await L.wait(p,/Waiting for 1 more/);if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
yes=false;await L.click(p,'Remove');await p.waitForTimeout(300);ok(/Bob/.test(await L.txt(p)),'saying no keeps the player');yes=true;
await L.click(p,'Remove');ok(/host removed you/.test(await L.wait(q,/host removed you/)),'the removed player is told');await L.wait(p,/Start \(1 human · 9 AI\)/);ok(1,'the host can start again');let d=await L.db(port);ok(!d.players.uidB&&!d.teams.CHN?.humanUid,'team is free again');
// team taken by someone else, then the first player's phone reports itself offline
await via(z,'Chennai','Cat');await q.evaluate(c=>firebase.database().ref('sessions/'+c+'/presence/CHN').set('OFFLINE'),code);await z.waitForTimeout(500);d=await L.db(port);ok(d.presence.CHN==='ONLINE','new owner stays online',d.presence);
await via(q,'Delhi','Bob');ok(1,'a removed player can come back with the link');
// removed while their phone is closed
await q.goto('http://localhost:9/manifest.json');await L.wait(p,/Bob/);await p.locator('button',{hasText:'Remove'}).last().click();await p.waitForTimeout(400);await q.goto(U);ok(/no longer in that game/.test(await L.wait(q,/no longer in that game|GAME LOBBY/)),'removed while away: told on return');
// removed at the very moment they tap Ready: no half entry left behind
await q.waitForTimeout(100);await via(q,'Delhi','Bob');await L.wait(p,/Bob/);await Promise.all([p.locator('button',{hasText:'Remove'}).last().click(),q.locator('button',{hasText:"I'm Ready"}).click().catch(()=>{})]);await L.wait(q,/host removed you/);await p.waitForTimeout(500);d=await L.db(port);ok(!d.players.uidB,'no ghost player left',d.players);
await L.click(z,"I'm Ready");await L.click(p,/Start \(2 human/);await L.wait(z,/AUCTION|LOT|PURSE/i);
await q.goto(link);ok(/already started/.test(await L.wait(q,/already started/)),'link to a started game explains itself');await L.click(q,'Back');await L.wait(q,/Host a Game/);ok(1,'Back returns to the start');
await q.goto(U+'?game=ZZZZZZ');ok(/Game not found/.test(await L.wait(q,/Game not found/)),'wrong link explains itself');
// a player in the middle of one game taps a link to another
const c2=await (async()=>{await L.click(q,'Back');return L.host(q,'Delhi','Bob')})();await z.goto(U+'?game='+c2);await L.wait(z,/Punjab/);await z.reload();await L.wait(z,/Resume game/);await L.click(z,'Resume game '+code);await L.wait(z,/AUCTION|LOT|PURSE/i);ok(1,'the game already in progress is kept and can be resumed');
ok(![p,q,z].some(x=>x.errs.length),'no page errors',[p,q,z].map(x=>x.errs).join())},85000);
