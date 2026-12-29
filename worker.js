// thevalley.work. This file builds the pages. What you would want to change is in site.config.js (words, links,
// videos, songs), public/theme.css (colours) and lore.js (the lore). The look is public/style.css, the moving
// parts public/tvm.js, the art and sounds public/a/.
// Settings on the Worker (secrets): MC_HOST, MC_PORT. They never leave this Worker.
import {connect} from 'cloudflare:sockets';
import C from './site.config.js';
import {LORE,NOTES} from './lore.js';

const esc=s=>String(s).split('&').join('&amp;').split('<').join('&lt;').split('"').join('&quot;');
const two=n=>String(n).padStart(2,'0');
const isId=s=>s.length===11&&[...s].every(c=>'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-'.includes(c));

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

// ---------- the Archive's videos, straight from YouTube, remembered for 15 minutes
const between=(s,a,b)=>{const i=s.indexOf(a);if(i<0)return'';const j=s.indexOf(b,i+a.length);return j<0?'':s.slice(i+a.length,j)};
const plain=s=>s.split('&lt;').join('<').split('&gt;').join('>').split('&quot;').join('"').split('&#39;').join("'").split('&amp;').join('&');
async function archive(ctx){
 const key=new Request('https://thevalley.work/_feed'),old=await caches.default.match(key);if(old)return old.json();
 let list=[];
 try{const r=await fetch('https://www.youtube.com/feeds/videos.xml?channel_id='+C.archiveChannel);
  if(r.ok)list=(await r.text()).split('<entry>').slice(1).map(e=>[between(e,'<yt:videoId>','</yt:videoId>'),plain(between(e,'<title>','</title>'))]).filter(v=>isId(v[0])&&v[1])}catch{}
 if(!list.length)return C.archiveFallback;
 ctx.waitUntil(caches.default.put(key,new Response(JSON.stringify(list),{headers:{'content-type':'application/json','cache-control':'public, max-age=900'}})));
 return list;
}

// ---------- pieces of a page
const box=(title,body,cls)=>'<section class="box '+(cls||'')+'"><h2 class="bar">'+title+'</h2><div class="in">'+body+'</div></section>';
const card=v=>'<a class="vid tilt" href="https://www.youtube.com/watch?v='+v[0]+'" data-id="'+v[0]+'"><span class="thumb"><img src="/thumb/'+v[0]+'.jpg" alt="" loading="lazy"><i aria-hidden="true"></i></span><b>'+esc(v[1])+'</b></a>';
const photo=(p,i)=>'<a href="/photo/'+two(i+1)+'.jpg"><img src="/photo/'+two(i+1)+'.jpg" alt="Screenshot from the Valley server" loading="lazy"></a>';
const link=l=>'<a class="btn tilt" href="'+esc(l[2])+'"><small>'+esc(l[0])+'</small>'+esc(l[1])+'</a>';
const era=(e,i)=>'<section id="era'+i+'"><h2><span>'+two(i+1)+'</span>'+esc(e[0])+'</h2><ol>'+e[1].map(x=>'<li><h3>'+esc(x[0])+(x[2]?'<time>'+x[2]+'</time>':'')+'</h3><p>'+esc(x[1])+'</p></li>').join('')+'</ol></section>';
const top=small=>'<header class="top'+(small?' small':'')+'"><div class="wall" id="wall" aria-hidden="true"></div><div class="logo"><a href="/"><h1>'+esc(C.title)+'</h1></a><p class="splash">'+esc(C.splash)+'</p></div></header>'+
 '<div class="ticker" aria-hidden="true"><p>'+esc(C.marquee)+'</p></div>';
const foot='<footer><p><span class="badge">Best viewed in Minecraft 1.21.1</span><span class="badge">Made with TVM</span><span class="badge">100% Gromble approved</span></p><p class="dim">thevalley.work</p></footer>';

const home=async ctx=>{const arc=await archive(ctx);return[C.title+' \u2014 The Valley',top()+
 '<div class="cols"><aside>'+
 box(esc(C.me.name),'<img class="px me" src="/a/'+esc(C.me.icon)+'.png" alt=""><p class="big">'+esc(C.me.name)+'</p><p>'+esc(C.me.line)+'</p>','profile')+
 box('Links','<nav class="links">'+C.links.map(link).join('')+'</nav>')+
 box('Server','<p class="status" role="status"><i id="dot"></i><span id="say">Checking on the server...</span></p><p class="dim">Whitelist only.</p>')+
 (C.songs.length?box('Jukebox','<div id="juke"><p id="song">'+esc(C.songs[0][0])+'</p><div class="row"><button type="button" class="btn" id="jprev" aria-label="Previous song">&lt;&lt;</button><button type="button" class="btn" id="jplay">Play</button><button type="button" class="btn" id="jnext" aria-label="Next song">&gt;&gt;</button></div><input type="range" id="jvol" min="0" max="100" value="40" aria-label="Volume"></div>'):'')+
 '</aside><div class="mainc">'+
 box('A letter','<article class="letter">'+C.letter.map(p=>'<p>'+esc(p)+'</p>').join('')+'<p class="sig">'+C.signature.map(esc).join('<br>')+'</p></article>')+
 box('The Valley Video Archive <small>newest first, updates by itself</small>','<div class="vids">'+arc.map(card).join('')+'</div>')+
 box('From the main channel','<div class="vids">'+C.mainVideos.map(card).join('')+'</div>')+
 box('Postcards from the server','<div class="photos">'+PHOTOS.map(photo).join('')+'</div>')+
 '<p class="center"><a class="btn wide tilt" href="/lore">Read the lore so far</a></p>'+
 '</div></div>'+foot]};

const lore=()=>['The Lore \u2014 '+C.title,top(1)+
 '<p class="center lead">Everything that has happened in The Valley, in order. Up to date through November 27, 2026.</p>'+
 '<div class="book" id="book"><nav class="tabs" aria-label="Chapters">'+LORE.map((e,i)=>'<button type="button" class="btn" data-era="'+i+'">'+esc(e[0])+'</button>').join('')+'</nav>'+
 '<div class="spread"><div class="clip"><div class="flow" id="flow"><section class="notes"><h2>Before you read</h2><ul>'+NOTES.map(n=>'<li>'+n+'</li>').join('')+'</ul></section>'+LORE.map(era).join('')+'<section class="fin"><p>To be continued.</p></section></div></div></div>'+
 '<div class="turn"><button type="button" class="btn" id="prev" aria-label="Previous pages">&lt;</button><span id="pg"></span><button type="button" class="btn" id="next" aria-label="Next pages">&gt;</button></div></div>'+
 '<p class="center"><a class="btn wide tilt" href="/">Back to '+esc(C.title)+'</a></p>'+foot];
const NONE=['Not found \u2014 '+C.title,top(1)+box('Nothing here','<p>This part of the valley does not exist. It may have been blown up.</p><p class="center"><a class="btn wide" href="/">Back to '+esc(C.title)+'</a></p>')+foot];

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


const SAFE={'content-security-policy':"default-src 'none';script-src 'self';style-src 'self';img-src 'self';font-src 'self';connect-src 'self';media-src 'self';frame-src https://www.youtube-nocookie.com;form-action 'none';base-uri 'none';frame-ancestors 'none'",'x-content-type-options':'nosniff','x-frame-options':'DENY','referrer-policy':'strict-origin-when-cross-origin','strict-transport-security':'max-age=31536000'};
const send=(body,type,code=200,age=0)=>new Response(body,{status:code,headers:{...SAFE,'content-type':type,'cache-control':age?'public, max-age='+age:'no-store'}});
const CFG=esc(JSON.stringify({peekers:C.peekers,vol:C.grombleVolume,songs:C.songs}));
const html=([t,b],code)=>send('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t)+'</title><meta name="description" content="A love letter to The Valley: the videos, the server and the lore behind TVM."><link rel="stylesheet" href="/theme.css"><link rel="stylesheet" href="/style.css"></head><body data-cfg="'+CFG+'"><main>'+b+'</main><script src="/tvm.js" defer></script></body></html>','text/html;charset=utf-8',code);
const picture=async url=>{const r=await fetch(url,{cf:{cacheEverything:true,cacheTtl:2592000}});return r.ok?send(r.body,'image/jpeg',200,86400):html(NONE,404)};

export default{async fetch(q,env,ctx){
 const u=new URL(q.url);let p=u.pathname;while(p.length>1&&p.endsWith('/'))p=p.slice(0,-1);
 if(u.protocol==='http:'&&u.hostname==='thevalley.work'){u.protocol='https:';return Response.redirect(u,301)}
 if(q.method!=='GET'&&q.method!=='HEAD')return html(NONE,404);
 if(p==='/robots.txt')return send('User-agent: *\nAllow: /\n','text/plain');
 if(p.startsWith('/thumb/')&&p.endsWith('.jpg')){const id=p.slice(7,-4);
  if(isId(id)&&(C.mainVideos.some(v=>v[0]===id)||(await archive(ctx)).some(v=>v[0]===id)))return picture('https://i.ytimg.com/vi/'+id+'/hqdefault.jpg')}
 if(p.startsWith('/photo/')&&p.endsWith('.jpg')){const pic=PHOTOS[+p.slice(7,-4)-1];if(pic&&p===('/photo/'+two(+p.slice(7,-4))+'.jpg'))return picture('https://yt3.ggpht.com/'+pic+'=s1000-rj')}
 if(p==='/api/status'){
  const key=new Request('https://thevalley.work'+p),old=await caches.default.match(key);if(old)return old;
  const r=send(JSON.stringify(await status(env)),'application/json',200,30);ctx.waitUntil(caches.default.put(key,r.clone()));return r;
 }
 if(p==='/')return html(await home(ctx));
 if(p==='/lore')return html(lore());
 return html(NONE,404);
}};
