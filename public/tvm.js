// thevalley.work, the part that runs in the visitor's browser. Nothing secret may go in here.
(function(){
const $=i=>document.getElementById(i),el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e};
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)],wait=ms=>new Promise(r=>setTimeout(r,ms));
document.documentElement.classList.add('js');

// ---------- server status line
const say=$('say');
if(say)fetch('/api/status').then(r=>r.json()).then(s=>{
 say.parentNode.classList.add(s.up?'up':s.up===false?'down':'unknown');
 say.textContent=s.up?'The server is up. '+(s.players?s.players+' online right now.':'Nobody is on right now.'):s.up===false?'The server is down right now.':'Could not reach the server.'}).catch(()=>{say.textContent='Could not reach the server.'});

// ---------- videos play in place
document.querySelectorAll('.vid').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();
 const f=el('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.id+'?autoplay=1';f.title=a.querySelector('b').textContent;f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;
 a.querySelector('.thumb').replaceChildren(f)}));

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

// ---------- things from the mod that wander in
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const back=el('div','fx'),front=el('div','fx top');back.setAttribute('aria-hidden','true');front.setAttribute('aria-hidden','true');
document.body.prepend(back);document.body.append(front);
const img=(n,c)=>{const i=el('img','px '+(c||''));i.src='/a/'+n+'.png';i.alt='';return i};

// a character leans in from the side of the screen
async function peek(){
 const i=img(pick(['time','tvtime','donkey','ronkey','dave','tvoris']),'peek '+pick(['l','r']));i.style.top=rnd(12,70)+'vh';
 front.append(i);await wait(60);i.classList.add('in');await wait(rnd(2600,4200));i.classList.remove('in');await wait(800);i.remove();
}
// the background fades into the pulse block, beats once from the middle, and fades back
async function pulse(){
 const p=el('div','pulse px'),r=el('div','ring');back.append(p,r);await wait(60);p.classList.add('on');await wait(4200);
 p.classList.add('beat');const t=2400;
 r.animate([{transform:'scale(0)',opacity:1},{transform:'scale(5)',opacity:0}],{duration:t,easing:'ease-out'});
 const t0=performance.now();await new Promise(done=>{(function f(now){const k=Math.min(1,(now-t0)/t),c=k*120;
  p.style.setProperty('--r0',Math.max(0,c-22)+'%');p.style.setProperty('--r1',c+'%');p.style.setProperty('--r2',(c+6)+'%');k<1?requestAnimationFrame(f):done()})(t0)});
 p.classList.remove('beat','on');await wait(4200);p.remove();r.remove();
}
// a prime greatsword gets flung across the screen
async function sword(){
 const s=img('sword','sword'),w=innerWidth,h=innerHeight,ltr=Math.random()<.5,y0=rnd(.5,.9)*h,y1=rnd(.05,.4)*h;front.append(s);
 const a=s.animate([{transform:'translate('+(ltr?-160:w+40)+'px,'+y0+'px) rotate(0deg)'},{transform:'translate('+w/2+'px,'+(Math.min(y0,y1)-h*.18)+'px) rotate('+(ltr?540:-540)+'deg)',offset:.5},{transform:'translate('+(ltr?w+40:-160)+'px,'+y1+'px) rotate('+(ltr?1080:-1080)+'deg)'}],{duration:2400,easing:'linear'});
 await a.finished;s.remove();
}
// Ronald walks out behind the page, stops, and slips back to the side
async function ronald(){
 const r=el('div','ron'),i=img('ronald'),ltr=Math.random()<.5,w=innerWidth,far=rnd(.25,.6)*w,off=ltr?-140:w+30,to=ltr?far:w-far-110;r.append(i);back.append(r);
 i.animate([{transform:'translateY(0) rotate(-3deg)'},{transform:'translateY(-7px) rotate(3deg)'}],{duration:380,iterations:Infinity,direction:'alternate',easing:'steps(2,end)'});
 const a=r.animate([{transform:'translateX('+off+'px)'},{transform:'translateX('+to+'px)',offset:.42},{transform:'translateX('+to+'px)',offset:.58},{transform:'translateX('+off+'px)'}],{duration:15000,easing:'linear'});
 await a.finished;r.remove();
}
// a yellow prime crystal border circles something you can click, like the snake in Snake
async function snake(){
 const all=[...document.querySelectorAll('.letter,.links a,.vid .thumb,.tabs button,.turn button')].filter(e=>{const b=e.getBoundingClientRect();return b.bottom>120&&b.top<innerHeight-120&&b.width>0});
 if(!all.length)return;const b=pick(all).getBoundingClientRect(),m=7,W=b.width+m*2,H=b.height+m*2,L=2*(W+H),ns='http://www.w3.org/2000/svg';
 const s=document.createElementNS(ns,'svg');s.setAttribute('class','snake');s.setAttribute('width',W);s.setAttribute('height',H);s.style.left=(b.left+scrollX-m)+'px';s.style.top=(b.top+scrollY-m)+'px';
 s.innerHTML='<defs><pattern id="pc" width="16" height="16" patternUnits="userSpaceOnUse"><image href="/a/crystal.png" width="16" height="16"/></pattern></defs><rect x="4" y="4" width="'+(W-8)+'" height="'+(H-8)+'" fill="none" stroke="url(#pc)" stroke-width="8" stroke-dasharray="'+L*.22+' '+L+'"/>';
 s.querySelector('image').style.imageRendering='pixelated';document.body.append(s);
 const a=s.querySelector('rect').animate([{strokeDashoffset:L*.22},{strokeDashoffset:-2*L}],{duration:Math.min(8000,Math.max(4000,L*5)),easing:'linear'});
 await a.finished;s.remove();
}
// the first few come in a fixed order so a short visit still sees them; after that it is random
const acts=[peek,snake,pulse,sword,ronald],bag=[peek,peek,peek,snake,snake,snake,pulse,sword,ronald];let n=0,last;
(async function loop(){
 await wait(n?rnd(5000,11000):3500);
 if(!document.hidden){let f=n<acts.length?acts[n]:pick(bag);if(n>=acts.length&&f===last)f=pick(bag);last=f;n++;try{await f()}catch(e){}}
 loop();
})();

// ---------- the cardboard Gromble. Click him three times.
if(!say)return;
setTimeout(()=>{
 const g=el('button');g.id='grom';g.type='button';g.setAttribute('aria-label','Cardboard Gromble');const sp=el('span');sp.append(img('grom_back'),img('grom_front'));g.append(sp);document.body.append(g);
 const snd=new Audio(new Audio().canPlayType('audio/ogg; codecs=vorbis')?'/a/scare.ogg':'/a/scare.mp3');snd.preload='none';snd.volume=.7;let hits=0;
 setTimeout(()=>g.classList.add('in'),60);
 g.onclick=async()=>{hits++;
  if(hits<3){snd.load();g.classList.remove('wig');void g.offsetWidth;g.classList.add('wig');return}
  if(hits>3)return;g.classList.add('turn');await wait(3300);
  const sc=el('div','scare');sc.append(img('grom_front'));document.body.append(sc);snd.play().catch(()=>{});g.remove();await wait(1500);sc.remove();
 };
},12000);
})();
