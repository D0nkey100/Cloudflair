// thevalley.work, the part that runs in the visitor's browser. Nothing secret may go in here.
(function(){
const $=i=>document.getElementById(i),el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e};
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)],wait=ms=>new Promise(r=>setTimeout(r,ms));
const cfg=JSON.parse(document.body.dataset.cfg||'{}');
document.documentElement.classList.add('js');

// ---------- server status line
const say=$('say');
if(say)fetch('/api/status').then(r=>r.json()).then(s=>{
 say.parentNode.classList.add(s.up?'up':s.up===false?'down':'unknown');
 say.textContent=s.up?'Up. '+(s.players?s.players+' online right now.':'Nobody is on right now.'):s.up===false?'Down right now.':'Could not reach the server.'}).catch(()=>{say.textContent='Could not reach the server.'});

// ---------- videos play in place
document.querySelectorAll('.vid').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();
 const f=el('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.id+'?autoplay=1';f.title=a.querySelector('b').textContent;f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;
 a.querySelector('.thumb').replaceChildren(f)}));

// ---------- the jukebox (songs are listed in site.config.js)
if($('juke')&&cfg.songs&&cfg.songs.length){
 const a=new Audio();let n=0;a.volume=.4;
 const load=(i,go)=>{n=(i+cfg.songs.length)%cfg.songs.length;a.src='/music/'+encodeURIComponent(cfg.songs[n][1]);$('song').textContent=cfg.songs[n][0];if(go)a.play().catch(()=>{})};
 load(0);
 $('jplay').onclick=()=>a.paused?a.play().catch(()=>{}):a.pause();
 a.onplay=()=>{$('jplay').textContent='Pause'};a.onpause=()=>{$('jplay').textContent='Play'};a.onended=()=>load(n+1,true);
 $('jprev').onclick=()=>load(n-1,!a.paused);$('jnext').onclick=()=>load(n+1,!a.paused);
 $('jvol').oninput=e=>{a.volume=e.target.value/100};
}

// ---------- the lore book: the text flows into page-wide columns, and turning a page slides two of them along
const flow=$('flow');
if(flow){
 const clip=flow.parentNode,tabs=[...document.querySelectorAll('.tabs button')];let at=0;
 const step=()=>clip.clientWidth+parseFloat(getComputedStyle(flow).columnGap);
 const count=()=>Math.max(1,Math.round((flow.scrollWidth+parseFloat(getComputedStyle(flow).columnGap))/step()));
 const where=s=>Math.floor((s.getBoundingClientRect().left-flow.getBoundingClientRect().left+2)/step());
 const eras=tabs.map(b=>$('era'+b.dataset.era));
 const show=(n,quick)=>{const c=count();at=Math.min(Math.max(n,0),c-1);
  if(!quick){flow.classList.add('turning');setTimeout(()=>flow.classList.remove('turning'),220)}
  flow.style.transform='translateX('+(-at*step())+'px)';
  $('pg').textContent=(at+1)+' / '+c;$('prev').disabled=at===0;$('next').disabled=at===c-1;
  let cur=-1;eras.forEach((s,i)=>{if(where(s)<=at)cur=i});tabs.forEach((b,i)=>i===cur?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))};
 $('prev').onclick=()=>show(at-1);$('next').onclick=()=>show(at+1);
 tabs.forEach((b,i)=>b.onclick=()=>show(where(eras[i])));
 addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)});
 let x0=null;clip.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
 clip.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(at+(d<0?1:-1));x0=null});
 addEventListener('resize',()=>show(at,true));show(0,true);
}

// ---------- the pulse wall: one pulser in the middle, and every hull block around it lights up a little later
// the farther away it is, the same way the charged hull does it in the mod
const wall=$('wall');
function buildWall(){
 const cols=Math.max(1,Math.floor(wall.clientWidth/48)),rows=Math.ceil(wall.clientHeight/48),cx=Math.round((cols-1)/2),cy=Math.floor((rows-1)/2),n=cols*rows;
 if(wall.childElementCount===n)return;wall.replaceChildren();
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const t=el('i'),d=Math.round(Math.hypot(x-cx,y-cy));
  t.style.animationDelay=(d*.09-2.88)+'s';if(d===0)t.className='core';wall.append(t)}
}
if(wall){buildWall();addEventListener('resize',buildWall)}

if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const fx=el('div','fx');fx.setAttribute('aria-hidden','true');document.body.append(fx);
const img=(n,c)=>{const i=el('img','px '+(c||''));i.src='/a/'+n+'.png';i.alt='';return i};

// ---------- boxes you can click lean toward the mouse
document.querySelectorAll('.tilt').forEach(t=>{
 t.addEventListener('pointermove',e=>{const b=t.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
  t.style.transform='perspective(500px) rotateY('+(x*18).toFixed(1)+'deg) rotateX('+(-y*18).toFixed(1)+'deg)'});
 t.addEventListener('pointerleave',()=>{t.style.transform=''});
});

// ---------- a wake behind the mouse when it crosses an empty part of the page
let lx=0,ly=0,lt=0;
addEventListener('pointermove',e=>{
 if(e.pointerType==='touch')return;const now=performance.now(),dx=e.clientX-lx,dy=e.clientY-ly,d=Math.hypot(dx,dy);
 if(now-lt<28||d<8)return;
 lx=e.clientX;ly=e.clientY;lt=now;if(d>300)return;
 const t=e.target;if(!(t===document.documentElement||t===document.body||t.matches('main,.cols,aside,.mainc,footer,.center')))return;
 const nx=-dy/d,ny=dx/d;
 for(const s of[-1,1]){const w=el('div','wake');w.style.left=e.clientX+'px';w.style.top=e.clientY+'px';fx.append(w);
  w.animate([{transform:'translate(0,0) scale(1)',opacity:.7},{transform:'translate('+(nx*s*26-dx/d*10)+'px,'+(ny*s*26-dy/d*10)+'px) scale(.4)',opacity:0}],{duration:650,easing:'ease-out'}).finished.then(()=>w.remove())}
},{passive:true});

// ---------- a character leans in from the side of the screen
async function peek(){
 const i=img(pick(cfg.peekers||['time']),'peek '+pick(['l','r']));i.style.top=rnd(12,70)+'vh';
 fx.append(i);await wait(60);i.classList.add('in');await wait(rnd(2600,4200));i.classList.remove('in');await wait(800);i.remove();
}
// ---------- a yellow prime crystal snake does one lap of a box you can click, then eats itself into the corner
// it started from. Bigger boxes get a longer snake.
async function snake(){
 const all=[...document.querySelectorAll('.letter,.btn,.vid .thumb,.box')].filter(e=>{const b=e.getBoundingClientRect();return b.bottom>120&&b.top<innerHeight-120&&b.width>0});
 if(!all.length)return;const b=pick(all).getBoundingClientRect(),m=7,W=b.width+m*2,H=b.height+m*2,L=2*(W-8+H-8),seg=Math.min(700,Math.max(50,L*.22)),ns='http://www.w3.org/2000/svg';
 const s=document.createElementNS(ns,'svg');s.setAttribute('class','snake');s.setAttribute('width',W);s.setAttribute('height',H);s.style.left=(b.left+scrollX-m)+'px';s.style.top=(b.top+scrollY-m)+'px';
 s.innerHTML='<defs><pattern id="pc" width="16" height="16" patternUnits="userSpaceOnUse"><image href="/a/crystal.png" width="16" height="16"/></pattern></defs><rect x="4" y="4" width="'+(W-8)+'" height="'+(H-8)+'" fill="none" stroke="url(#pc)" stroke-width="8"/>';
 s.querySelector('image').style.imageRendering='pixelated';const r=s.querySelector('rect');r.style.strokeDasharray='0 '+L;document.body.append(s);
 const t0=performance.now(),speed=.34;
 await new Promise(done=>{(function f(now){const d=(now-t0)*speed,head=Math.min(d,L),tail=Math.max(0,d-seg);
  if(tail>=L)return done();r.style.strokeDasharray=(head-tail)+' '+(L+10);r.style.strokeDashoffset=-tail;requestAnimationFrame(f)})(t0)});
 s.remove();
}
let n=0;
(async function loop(){
 await wait(n?rnd(5000,10000):3500);
 if(!document.hidden){n++;try{await(n%2?peek:snake)()}catch(e){}}
 loop();
})();

// ---------- the cardboard Gromble. Click him three times.
if(!say)return;
setTimeout(()=>{
 const g=el('button');g.id='grom';g.type='button';g.setAttribute('aria-label','Cardboard Gromble');const sp=el('span');sp.append(img('grom_back'),img('grom_front'));g.append(sp);document.body.append(g);
 const snd=new Audio(new Audio().canPlayType('audio/ogg; codecs=vorbis')?'/a/scare.ogg':'/a/scare.mp3');snd.preload='none';snd.volume=cfg.vol==null?.2:cfg.vol;let hits=0;
 setTimeout(()=>g.classList.add('in'),60);
 g.onclick=async()=>{hits++;
  if(hits<3){snd.load();g.classList.remove('wig');void g.offsetWidth;g.classList.add('wig');return}
  if(hits>3)return;g.classList.add('turn');await wait(3300);
  const sc=el('div','scare');sc.append(img('grom_front'));document.body.append(sc);snd.play().catch(()=>{});g.remove();await wait(1500);sc.remove();
 };
},12000);
})();
