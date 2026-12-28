// thevalley.work: a love letter to TVM. Home page, /lore, and the server status line.
// The look and the animations are in public/style.css and public/tvm.js; the art and sounds in public/a/.
// Settings on the Worker (secrets): MC_HOST, MC_PORT. They never leave this Worker.
import {connect} from 'cloudflare:sockets';

const esc=s=>s.split('&').join('&amp;').split('<').join('&lt;').split('"').join('&quot;');

// ---------- the videos: [YouTube id, title as it is on YouTube]
const ARCHIVE=[
['X4DoZbGbwnw','tess'],
['AuHGI06PAKQ','basic video tour (unnamed valley)']];
const MAIN=[
['mLKI4KFdXIY','2026-10-31 night guard fired recording from badge.'],
['7n-YSZusfTA','A Christmas Update Full of Joy'],
['ezEU9RATEd4',"wooly's training video"],
['vk3SaavIuGQ','An Spooky Update In a Spooky Month'],
['Zw4EX6U6fiU','realm valley is back'],
['OjcDuSHMNQU','Duck News'],
['1uyzhVaFVCg','John Duckson News!']];
const IDS=ARCHIVE.concat(MAIN).map(v=>v[0]);
const card=v=>'<a class="vid" href="https://www.youtube.com/watch?v='+v[0]+'" data-id="'+v[0]+'"><span class="thumb"><img src="/thumb/'+v[0]+'.jpg" alt="" loading="lazy"><i aria-hidden="true"></i></span><b>'+esc(v[1])+'</b></a>';

// ---------- server photos, from the Archive's community posts (do not delete those posts)
const PHOTOS=[
'Ae3jARxwdve0QGfdJdN2KhmKCL9G7CV1nHHVZUaCkd5yngeie6yK_PcMZU0oVfQwnAukA3u_LpLKfw',
'iF5KGHAn_iFknTudczElrrYGQ2w-iprRHA5daUwTzHLYM7u9yKP3tai4bKsj4puZpVlx6c64Er4F6_g',
'MD8kDi_N_q3Wjc3izhUuOgJOjjib93kNtzpeOLOvBsF4Fztaf7WSfKCzjmuMbtXXgOXW1703dTquvsA',
'QQzp3-X4AQQjjtmfBShlB7sAvq6Jse3944oNiW_RSyPrb7ekD8JMocOUb5l4aBD4tQAP9h2xFZFo',
'7I9KaaDsBOytIgqQ8gaImui2gLLhJPbkOT_vUcIpxeIzC47ZOEwSHgJqLJIe2GyB-RZXC-LWio5cow',
'Rj2wZQOrNiyWafXrTCfhkFUQYLo-cUkey6UGZ3ehEpI8_vADi0gjXQDOFMFksjEx0u1Ds9PVVw617w',
'3eGTzS4wBqaWV1V1Kwze60p5THU9cVqYnmjPUxWW4ToRoaNNQSl3sKZiHuXej-QI98opZV0YcD0OaQ',
'45woicEZ0MvV-FBEFQHD5e2LYIiUiXehQqJ-MfUayvjIx3PbjJ-L4lpRls9zNBOvkPR5PKxD9h0dyQ',
'-CqhRAKMflA2W_jU4QLgGtTAGqoKj5aMY9sFCDUEt0Lpq-peLerfklW5S3hy4Ee13F-GIVdpoL5Y',
'urc53o8trn2qLK6y6nvBghWEX_wU1Dv1YoAU-X_F2hLt_LNomqmSxwcPrn1Nrsq-xNGdZov2WgSth-s',
'j5h-bTfr6BIPS08uIgJkN6tqZcPc18Xl5qcTOMpgx8QgCu0w5ChKi8RGPv1MTo_I595ErrAUAsstTA'];
const two=n=>String(n).padStart(2,'0');
const photo=(p,i)=>'<a href="/photo/'+two(i+1)+'.jpg"><img src="/photo/'+two(i+1)+'.jpg" alt="Screenshot from the Valley server" loading="lazy"></a>';

// ---------- the lore, short. Source: "The Valley, Completed Lore (through Chapter 2)". [title, what happened, date]
const LORE=[
['Stone Valley',[
['The Murlab and the RV','Time and Donkey work for Murmur at the Murlab, buy an RV and start cooking yellow. They rob the cook Birch Log, and the random dude Donkey paid blows up the RV with everything they stole.'],
['Warped Log and Tock','Warped Log wants revenge for Warped Planks and Crimson Planks. Elder Duck is kidnapped by the true mastermind: King Time, the King of Clocks.'],
['King Time Attacks','King Time attacks Donkey in his own house and is defeated by Mud. The CBI arrives, and Time and Donkey disappear into Modded SV for 2 years.'],
['The Mr. Ducky Duckyface Statue','A giant statue of Mr. Ducky Duckyface appears in front of the Murlab. King Time returns, huge and evil, and destroys it, until Time pulls out a cross.'],
['Nothing But the Worst','Donkey dies and comes back. Oris Prime, the "Evil Sand Donkey", is revived and tries to cover the whole world in sand. The end of Stone Valley.']]],
['Realm Valley',[
['Tricked Into Realm Valley','RV Murmur tricks Time and Donkey into the teleportation room and pays them to stay. Spamton kills RV Murmur, and Time shoots Spamton.'],
['The Villains','The villains break out of the SV Murlab and build a base in RV. Most of them are bad at it. Command Block is not.'],
['SV and Realm Valley Merge','The two valleys become one world. A statue of King Time goes up, and the CBI builds a super base.'],
['The Murplanet','The core on the Murplanet gets so unstable that it makes a time vortex, eats the whole place and shuts the portal.'],
['Donkey Goes Missing','A red Time Alone fills in for Donkey until Birdface kills him. The Clock God saves End Alone in exchange for help killing Time and Donkey.'],
['The Tower and the Soul Splitter','A huge tower appears in front of RV Time\u2019s house. Time-B gets trapped in the Soul Splitter, and End Alone turns it on.'],
['Dealsealer Shattered','Time and Dave plan to soul split Dealsealer. He waits in the Soul Splitter anyway, it activates, and Dealbreaker arrives.'],
['The Job','Netherite Duck sends Time to fire people at an office he does not own, then tells him to blow the place up. Only Netherite Block survives.'],
['The Mystery Number','Someone who looks like Dealsealer steals Donkey\u2019s couch. He is Victor, the SV Deal Sealer, who never got the powers.'],
['The Pumpking and the Mur Core','The Pumpking declares war on all the Clocks. Time gets trapped with the Mur Core, the core melts, and RV Time is locked in as the new core.'],
['The Tarnished','The Tarnished arrives with the Staff of Creation, which controls all blocks in every universe. He is really Peace Valley Oris. Time walks into a portal to an unknown universe.']]],
['Half Valley and the Steves',[
['No Donkey? A Very Big Problem','Time is missing, and only one Donkey is left after the Tarnished killed the rest. RV Time, Murmur and Jesse find Time in Half Valley, the homeworld of Birdface.'],
['Clone Donkey','They make a clone of Donkey from the SV Final and plan to send him into Half Valley after Time and the staff.'],
['Classic Valley','Clock Valley is teleported into Stone Valley, and Classic Valley takes its place. Toxin, the Tarnished and End Alone remake the Mur Core there.'],
['Knockoff Bird Faces and the Black Company','Jesse and Donkey take the Command Block Staff and find a huge facility under the Mud Hotel, where Donkey destroys the Eye. Birdface kidnaps Donkey to Half Valley, and he finds SV Time.'],
['Escape From Half Valley','Half Valley is under HurHur\u2019s rule and nobody leaves. Donkey frees HV Murmur and gets out in Jesse\u2019s pod. Time misses the gate because he stubbed his toe.'],
['Ridge and Overtime','Overtime, the new Ridge CEO, buys basically everything in SV to get revenge on the clocks that ripped off his face. He gives Vector the Lumisene.'],
['Peace Valley','TV Time tells Time that the Steves are from Half Valley, and they are the evil ones. While Time is away, the Steves destroy the Realm Valley Shopping District.'],
['The Steves\u2019 Real Plan','The Steves want to destroy every valley with the Mur Cores\u2019 self destruct. It backfires: Time and Donkey do something that fuses all the valleys together.'],
['The Realm Valley Final','Overtime finishes his plan to become a god. Mind King Time and all the villains fall into the Lumisene, melt together, and the Clockmaker comes back.'],
['The Steves\u2019 Uprising','Stone spreads through all of Stone and Realm Valley. The leader of the Steves was an evil HV Oris the entire time.']]],
['The Valley, Chapter 1',[
['The Valley Is Formed','The Mur Cores break and all the valleys fuse into The Valley. Donkey and Jesse use the Cookie Maker to travel through time, Oris Prime gives Time the staffs, and the Clockmaker turns out to be a revived King Time.'],
['Villain Fest','Oris Prime blows up Villain Fest. Time survives because he wanted cake from the backroom.'],
['Ridge Valley','Idea Stealer\u2019s pod is a one-way portal to Ridge Valley, where Overtime took over everything. The glass cracks, and Overtime falls to his death.'],
['The CBI Tower Nuked','A nuke launched at the CBI Tower is held back with a freezer. The freezer is sabotaged, and the tower is destroyed, with the exception of Time\u2019s office.'],
['A World Item From Every Valley','The main goal becomes collecting an item from every valley: the TV TIME game show, Mini Valley, Rift Valley, Classic Valley, and Clock Valley, which Oris Prime destroys.'],
['A Spooky Roleplay','Time and Donkey search 124 Weeping Street for the missing Mur files and find a facility full of Red Crystals. Donkey had the address wrong.'],
['The Clock God','The Clock God is back and turning people into clocks. HurHur attacks the city, and he turns her into one too. Donkey visits Clock Heaven and gets sent back.'],
['The Valley Returns','After a break of about 3 months, a god has erased all the Ur characters and made everyone forget them. Donkey is CEO of The Valley Lab. Time and Ron Key still remember.'],
['The Prison of Bedrock','The Urs were sent to the Prison, a realm of bedrock between all the valleys. Time goes in through a portal and gets out with an escape End Alone left for him.'],
['All 8 Items Collected','Time is shot by Toxin on a factory roof in a dark, rainy Peace Valley. All 8 items are collected, the wall falls down, and more podiums are behind it.'],
['Nightmare Valley and Null Valley','Donkey follows Jesse\u2019s trail through Nightmare Valley, Toxic City and the Null Show with Seabrass Lamp, beats Ignis, and finds the real Jesse in Null Valley, a world of fake and real.'],
['Shattered, Chrome and Sunken Valley','Time is sent to end a war in Shattered Valley and restores the power in Chrome Valley while a very big D.A.V.E. chases him. Donkey drains Sunken Valley and wakes up with Scylla\u2019s Heart.'],
['Oris Prime Returns','Donkey fixes the RV. Oris Prime, now powered by Lumisene from King Time, uses a giant laser ball to destroy part of the Murlab.'],
['Western and Northern Valley','Time helps Sheriff Mud hunt the Drifter and wins a duel. Donkey fights Ice Monsters in Northern Valley with a shotgun. Both of them pass through Null Valley.'],
['Ron Key Takes Over The Valley','Ron Key uses his Mur clone as a puppet to remove Time and Donkey and takes over the lab. Time Jr captures them and sends them to a different Stone Valley.'],
['Stone Valley Again and Duckfest','They rob the bank, Duckfest happens, and they fire a Dark Matter Fusion Cannon to break the veil. Chronos Prime reveals that Time has looped the same 2 years about 100 times. They destroy the core, and Scylla sends them home.'],
['Ron Key Controls The Valley','Back home, Ron Key runs everything from the Ron Lab and Time is in prison. Time gets out, and he and Donkey nuke the Radiation Company.'],
['Null Valley Again','Ron Key sends them to a house that should not be there. The Time with Donkey is a fake, and Donkey blows up the Heart of Tyros. The Clock God offers him a way out.'],
['Anti Valley','Guided by AV Murmur, Time sets off the bomb that destroys the HV Oris Core, and wakes up back in The Valley.'],
['The Tower','Ron Key\u2019s mind control machine breaks and the valley riots. He plans to leave in the Tower with only Donkey before his Rift Crystal bomb erases The Valley. Donkey drops him into the dark matter, and Time and Donkey leave on autopilot as The Valley explodes behind them.']]],
['The Valley, Chapter 2',[
['The Tower Lands','The Tower comes down in the ocean of a new valley that its people also call The Valley. Time and Donkey are the only ones who remember the old one.','Aug 29 \u2013 Sep 5, 2026'],
['Welcome to The Valley','Crim recruits them at level 1 of the Murlab. Keycards are candy here, and Time gets his first job as a hitman: Agent T.','Sep 7'],
['The VIP Job, Yellow Duck and Overtime','The VIP dies under a stalactite, but the briefcase is gone. Yellow Duck, 53 years older, has a heart attack and explodes. Overtime is alive and gives a prophecy.','Sep 14'],
['Dealsealer Returns','Overtime brings Dealsealer back, and Dealsealer kills him. Donkey signs a deal to bring back Ron Key, and TV Time shows up with a gun.','Oct 2'],
['The Cabin','At a cabin in the middle of nowhere, Time eats half a Spelunky, sees Donkey turn into a monster and shoots him. It was a fake Donkey.','Oct 2'],
['The Portal Test and the Real Donkey','Time tests the new portal and lands in the fake Stone Valley. The real Donkey has been stuck there for 6502 loops, and comes back with a yellow arm from a deal.','Oct 23 \u2013 24'],
['Five Nights at Ronald\u2019s','Donkey takes the night guard job at what used to be Davey\u2019s. Ronald moves at night, and turns out to be Ron Key, trapped.','Oct 31'],
['The Castle and the Sun Effigy','Time sneaks into a masked party at the castle. Dealsealer kills the boss and takes back the Sun Effigy. Ron Key speaks to Donkey from a Dave body.','Nov 15'],
['Battle for the Beacon','The Mystery Dealer hosts a game show for blocks and one clock. Time builds a Mr. Ducky Duckyface statue and wins the beacon.','Nov 15'],
['The Sheriff, the Jail and the Lab','Ron Key, now the valley\u2019s sheriff, locks Donkey up. Time meets TV Oris, the big man downstairs. The Mystery Dealer asks Dealsealer to bring back End Alone.','Nov 15'],
['Ron Key\u2019s Tower','Ron Key is famous now, flying around in a suit the Engineer built, and says he is taking over the valley. Donkey gets a purple suit and amarite from Onyx. Dealsealer tells Overtime\u2019s history, and leaves with two words: "20 days."','Nov 26 \u2013 27']]]];
const NOTES=['<b>Time</b> is a character (a clock), not just the passing of time.',
'<b>Donkey</b> and <b>Oris</b> are the same character.',
'A valley in front of a name means that valley\u2019s version: RV Murmur is Realm Valley\u2019s Murmur. SV is Stone Valley, RV Realm Valley, CV Clock or Classic Valley, HV Half Valley, TV Time Valley (really Peace Valley), AV Anti Valley.',
'<b>Murmur</b> and the other "-urs" are characters. So are a lot of Minecraft blocks.'];
const era=(e,i)=>'<section id="era'+i+'"><h2><span>'+two(i+1)+'</span>'+esc(e[0])+'</h2><ol>'+e[1].map(x=>'<li><h3>'+esc(x[0])+(x[2]?'<time>'+x[2]+'</time>':'')+'</h3><p>'+esc(x[1])+'</p></li>').join('')+'</ol></section>';

// ---------- the pages
const LINKS='<nav class="links"><a href="https://www.youtube.com/@D0nkey-100"><small>YouTube</small>D0nkey</a><a href="https://www.youtube.com/@KGMS2"><small>YouTube</small>The Valley Video Archive</a><a href="https://www.planetminecraft.com/member/d0nkeyk0ng100/"><small>Planet Minecraft</small>D0nkeyK0ng100</a><a href="https://github.com/D0nkey100"><small>GitHub</small>D0nkey100</a><a href="/lore"><small>Read</small>The Lore</a></nav>';
const PAGES={
'/':['TVM \u2014 The Valley','<header class="hero"><p class="kicker">thevalley.work</p><h1>TVM</h1><p class="sub">A love letter to The Valley.</p></header>'+
'<article class="letter"><p>From the Valley, Chapter 1 and 2, to Realm Valley, and finally Stone Valley 1 through 3. We have traveled so far from home. Just think, it all started off because of a simple purple concrete block, and it has changed and changed to become this overarching story with characters and deaths and betrayals all changing the story in ways you could never predict.</p><p>I think we\u2019re heading in the right direction. With the Valley of the Gods in the sight, we can be sure that there\u2019s a chance the story finally concludes. And maybe Time or Donkey get to see a happy ending. I think there\u2019s a few issues with how older parts of the story worked, but I think we did a good job of working through them.</p><p>I think with the final stretch of the lore here, we can finally look towards like new avenues to tell a new, better story, continuing to improve on our builds and looking at how we can push forward in a way that maybe doesn\u2019t involve Time or Donkey anymore. Or we find a way to build off our existing story. It\u2019s a little bit of a stretch, considering somehow we always go back to what worked. But I think it would be nice to finally conclude almost 6 years in the making of a story that stretches so far between different realities and valleys all over space and into the deep crust of the valleys themselves.</p><p>This is such an epic adventure, and I think we could make it go off with a bang, at least for Chapter 2. Who knows, maybe we\u2019ll end up beating Deltarune to its finale, or we\u2019ll end up lasting longer than Deltarune Chapter 7. I\u2019m kind of just joking about that. I have a feeling that Chapter 7 will beat us in releasing before we end it, because somehow every time we think it\u2019s over, we find a way to drag ourselves back in.</p><p>Most of it, I think, is me. I can\u2019t seem to let go because I have fun. I think it\u2019s fun. And maybe that\u2019s why I\u2019m still playing, because I find a way every time to come up with something new, even if it\u2019s not the best. I still kind of got to work on my villains, though. I think that\u2019s a key point I always seem to miss. I can make somebody seem evil, but I\u2019m too nice in real life to truly have them be a detriment in my story.</p><p class="sig">To the Valley and Time,<br>D0nkey</p></article>'+
LINKS+
'<p class="status" role="status"><i id="dot"></i><span id="say">Checking on the server...</span><span class="dim">Whitelist only.</span></p>'+
'<h2>From The Valley Video Archive</h2><div class="vids">'+ARCHIVE.map(card).join('')+'</div>'+
'<h2>From the main channel</h2><div class="vids">'+MAIN.map(card).join('')+'</div>'+
'<h2>Postcards from the server</h2><div class="photos">'+PHOTOS.map(photo).join('')+'</div>'+
'<footer><a href="/lore">Read the lore so far \u2192</a></footer>'],
'/lore':['The Lore \u2014 TVM','<header class="hero small"><p class="kicker"><a href="/">\u2190 TVM</a></p><h1>The Lore</h1><p class="sub">Everything that has happened in The Valley, in order. Up to date through November 27, 2026.</p></header>'+
'<div class="book" id="book"><nav class="tabs" aria-label="Chapters">'+LORE.map((e,i)=>'<button type="button" data-era="'+i+'">'+esc(e[0])+'</button>').join('')+'</nav>'+
'<div class="spread"><div class="clip"><div class="flow" id="flow"><section class="notes"><h2>Before you read</h2><ul>'+NOTES.map(n=>'<li>'+n+'</li>').join('')+'</ul></section>'+LORE.map(era).join('')+'<section class="fin"><p>To be continued.</p></section></div></div></div>'+
'<div class="turn"><button type="button" id="prev" aria-label="Previous pages">\u2190</button><span id="pg"></span><button type="button" id="next" aria-label="Next pages">\u2192</button></div></div>'+
'<footer><a href="/">\u2190 Back to TVM</a></footer>']
};
const NONE=['Not found \u2014 TVM','<header class="hero small"><p class="kicker">thevalley.work</p><h1>Nothing here</h1><p class="sub">This part of the valley does not exist. It may have been blown up.</p></header><footer><a href="/">\u2190 Back to TVM</a></footer>'];

// ---------- asks the Minecraft server how many people are on. Only a yes or no and a number leave this Worker.
const vi=n=>{const o=[];do{const b=n&127;n>>>=7;o.push(n?b|128:b)}while(n);return o};
async function ping(host,port){
 const s=connect({hostname:host,port});
 try{
  const h=new TextEncoder().encode(host),hs=[0,...vi(767),...vi(h.length),...h,port>>8,port&255,1];
  await s.writable.getWriter().write(new Uint8Array([...vi(hs.length),...hs,1,0]));
  const r=s.readable.getReader();let buf=new Uint8Array(0);
  const read=p=>{let v=0,i=0,b;do{if(p>=buf.length)return;b=buf[p++];v|=(b&127)<<7*i++}while(b&128);return[v,p]};
  for(;;){
   const a=read(0),c=a&&read(a[1]),d=c&&read(c[1]);
   if(d&&buf.length>=d[1]+d[0])return JSON.parse(new TextDecoder().decode(buf.subarray(d[1],d[1]+d[0]))).players?.online|0;
   const {value,done}=await r.read();if(done||buf.length>2e6)throw Error('short answer');
   const n=new Uint8Array(buf.length+value.length);n.set(buf);n.set(value,buf.length);buf=n;
  }
 }finally{s.close().catch(()=>{})}
}
const status=async e=>{if(!e.MC_HOST)return{};
 try{return{up:true,players:await Promise.race([ping(e.MC_HOST,+e.MC_PORT),new Promise((_,n)=>setTimeout(()=>n(Error('timeout')),5000))])}}catch{return{up:false}}};

const SAFE={'content-security-policy':"default-src 'none';script-src 'self';style-src 'self';img-src 'self';connect-src 'self';media-src 'self';frame-src https://www.youtube-nocookie.com;form-action 'none';base-uri 'none';frame-ancestors 'none'",'x-content-type-options':'nosniff','x-frame-options':'DENY','referrer-policy':'strict-origin-when-cross-origin','strict-transport-security':'max-age=31536000'};
const send=(body,type,code=200,age=0)=>new Response(body,{status:code,headers:{...SAFE,'content-type':type,'cache-control':age?'public, max-age='+age:'no-store'}});
const html=([t,b],code)=>send('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+t+'</title><meta name="description" content="A love letter to The Valley: the videos, the server and the lore behind TVM."><link rel="stylesheet" href="/style.css"></head><body><main>'+b+'</main><script src="/tvm.js" defer></script></body></html>','text/html;charset=utf-8',code);
const picture=async url=>{const r=await fetch(url,{cf:{cacheEverything:true,cacheTtl:2592000}});return r.ok?send(r.body,'image/jpeg',200,86400):html(NONE,404)};

export default{async fetch(q,env,ctx){
 const u=new URL(q.url);let p=u.pathname;while(p.length>1&&p.endsWith('/'))p=p.slice(0,-1);
 if(u.protocol==='http:'&&u.hostname==='thevalley.work'){u.protocol='https:';return Response.redirect(u,301)}
 if(q.method!=='GET'&&q.method!=='HEAD')return html(NONE,404);
 if(p==='/robots.txt')return send('User-agent: *\nAllow: /\n','text/plain');
 if(p.startsWith('/thumb/')&&p.endsWith('.jpg')&&IDS.includes(p.slice(7,-4)))return picture('https://i.ytimg.com/vi/'+p.slice(7,-4)+'/hqdefault.jpg');
 if(p.startsWith('/photo/')&&p.endsWith('.jpg')){const pic=PHOTOS[+p.slice(7,-4)-1];if(pic&&p===('/photo/'+two(+p.slice(7,-4))+'.jpg'))return picture('https://yt3.ggpht.com/'+pic+'=s1000-rj')}
 if(p==='/api/status'){
  const key=new Request('https://thevalley.work'+p),old=await caches.default.match(key);if(old)return old;
  const r=send(JSON.stringify(await status(env)),'application/json',200,30);ctx.waitUntil(caches.default.put(key,r.clone()));return r;
 }
 return Object.hasOwn(PAGES,p)?html(PAGES[p]):html(NONE,404);
}};
