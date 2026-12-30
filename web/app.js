{
const CATS={E:['Oil, gas and heat','#cf9540'],M:['Metals and minerals','#bd8fae'],F:['Farms and forests','#b9d077'],S:['Sea life and fishing','#5aa6c4'],N:['Wild nature','#74b98f'],I:['Industry and technology','#e79278'],T:['Trade and finance','#a09cd9'],H:['Tourism and heritage','#f4db8b']};
const $=id=>document.getElementById(id),cv=$('cv'),cx=cv.getContext('2d'),box=$('map'),tip=$('tip');
const U=1e-4;                       // border files store whole numbers of 1/10,000 map unit
const byCode=Object.fromEntries(ASSETS.map(a=>[a.k,a]));
const esc=s=>s.replace(/[&<>"']/g,m=>`&#${m.charCodeAt()};`);
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let P=[],L=null,W=0,H=0,dpr=1,k=1,tx=0,ty=0,k0=1,cat=null,sel=null,hov=null,detail=false,col={},spots=[],spotsKey='',raf=0,anim=0,touched=false;

/* ---------- view ---------- */
const readColors=()=>{const s=getComputedStyle(document.documentElement);for(const n of['sea','sea2','grid','ink','paper','accent','off'])col[n]=s.getPropertyValue('--'+n).trim()};
const paint=()=>{raf||=requestAnimationFrame(()=>{raf=0;draw()})};
const KMAX=30000;
function clamp(){k=Math.min(KMAX,Math.max(k0,k));const w=1000*k,h=L.h*k,m=(size,world,t)=>world<=size?(size-world)/2:Math.min(size*.35,Math.max(size*.65-world,t));tx=m(W,w,tx);ty=m(H,h,ty)}
function size(){const r=box.getBoundingClientRect();if(!r.width||!L)return;const cxw=(W/2-tx)/k,cyw=(H/2-ty)/k,was=W;W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;const phone=W<560;k0=Math.min(W/1000,H/L.h)*.98;
  if(!was||!touched){k=phone?Math.max(k0,H/L.h*.8):k0;tx=W/2-(phone?560:500)*k;ty=H/2-L.h/2*k}else{tx=W/2-cxw*k;ty=H/2-cyw*k}clamp();paint()}
function zoomAt(x,y,f){touched=true;const n=Math.min(KMAX,Math.max(k0,k*f));tx=x-(x-tx)*n/k;ty=y-(y-ty)*n/k;k=n;clamp();paint()}
function fly(K,wx,wy){touched=true;cancelAnimationFrame(anim);K=Math.min(KMAX,Math.max(k0,K));const a={k,x:(W/2-tx)/k,y:(H/2-ty)/k},set=(q,x,y)=>{k=q;tx=W/2-x*q;ty=H/2-y*q;clamp();paint()};
  if(calm.matches)return set(K,wx,wy);const t0=performance.now(),D=750;const step=t=>{let u=Math.min(1,(t-t0)/D);u=u<.5?4*u**3:1-((2-2*u)**3)/2;const q=a.k*(K/a.k)**u,m=Math.abs(K-a.k)<1e-6?u:(1/a.k-1/q)/(1/a.k-1/K);set(q,a.x+(wx-a.x)*m,a.y+(wy-a.y)*m);if(u<1)anim=requestAnimationFrame(step)};anim=requestAnimationFrame(step)}
const flyTo=p=>{const [a,b,c,d]=p.m;fly(Math.min(W*.62/(c-a),H*.62/(d-b)),(a+c)/2,(b+d)/2)};

/* ---------- pictures ---------- */
const pics={};
function pic(key,px){const n=Math.min(512,2**Math.ceil(Math.log2(Math.max(24,px*dpr))));const o=pics[key]||={};if(o[n])return o[n];
  if(!o.img){o.img=new Image();o.img.onload=()=>{o.ok=1;paint()};o.img.src='data:image/svg+xml,'+encodeURIComponent(ICONS.svg(key).replace('<svg ','<svg width="512" height="512" '))}
  if(!o.ok)return null;
  const mk=()=>{const c=document.createElement('canvas');c.width=c.height=n;return c},ring=n*.022,s=mk(),x=s.getContext('2d'),m=n*.03;
  x.drawImage(o.img,m,m,n-2*m,n-2*m);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,n,n);
  const c=mk(),y=c.getContext('2d');for(let i=0;i<12;i++)y.drawImage(s,Math.cos(i*Math.PI/6)*ring,Math.sin(i*Math.PI/6)*ring);y.drawImage(o.img,m,m,n-2*m,n-2*m);return o[n]=c}

/* ---------- where each picture goes: inside the borders if it fits, else in a circle over open sea ---------- */
const on=p=>!cat||p.d.c===cat;
const inside=(p,wx,wy)=>wx>=p.b[0]&&wx<=p.b[2]&&wy>=p.b[1]&&wy<=p.b[3]&&cx.isPointInPath(p.lo,(wx-p.b[0])/U,(wy-p.b[1])/U,'evenodd');
const landAt=(wx,wy)=>P.find(p=>inside(p,wx,wy));
function layout(){const key=k.toFixed(5)+cat;if(key===spotsKey)return;spotsKey=key;spots=[];const taken=[];cx.setTransform(1,0,0,1,0,0);
  const hits=(x,y,r)=>taken.some(t=>Math.hypot(t[0]-x,t[1]-y)<t[2]+r);
  const small=[];
  for(const p of P){if(!on(p))continue;const s=Math.min(300,2.05*p.c[2]*k);if(s>=14){spots.push({p,x:p.c[0]*k,y:p.c[1]*k,s});taken.push([p.c[0]*k,p.c[1]*k,s*.5])}else small.push(p)}
  const R=13;
  for(const p of small){const x=p.c[0]*k,y=p.c[1]*k;const reach=[(p.m[2]-p.m[0])*k/2,(p.m[3]-p.m[1])*k/2];
    find:for(const far of[20,31])for(let i=0;i<8;i++){const a=i*Math.PI/4,X=x+Math.cos(a)*(far+Math.min(24,reach[0])),Y=y+Math.sin(a)*(far+Math.min(24,reach[1]));
      if(X<R||X>1000*k-R||hits(X,Y,R+1))continue;
      let sea=true;for(const [u,v] of[[0,0],[.8,0],[-.8,0],[0,.8],[0,-.8]])if(landAt((X+u*R)/k,(Y+v*R)/k)){sea=false;break}
      if(!sea)continue;spots.push({p,x:X,y:Y,s:R*2,ax:x,ay:y});taken.push([X,Y,R]);break find}}}

/* ---------- drawing ---------- */
const at=p=>cx.setTransform(dpr*k*U,0,0,dpr*k*U,dpr*(tx+p.b[0]*k),dpr*(ty+p.b[1]*k));
const seen=b=>b[2]*k+tx>-4&&b[0]*k+tx<W+4&&b[3]*k+ty>-4&&b[1]*k+ty<H+4;
function draw(){if(!L||!W)return;const world=()=>cx.setTransform(dpr*k,0,0,dpr*k,dpr*tx,dpr*ty),screen=()=>cx.setTransform(dpr,0,0,dpr,0,0);
  layout();screen();cx.fillStyle=col.sea2;cx.fillRect(0,0,W,H);
  world();cx.fillStyle=col.sea;cx.fill(L.sphere);cx.strokeStyle=col.grid;cx.lineWidth=.8/k;cx.stroke(L.grat);
  const hi=detail&&k>k0*2.6;cx.lineJoin='round';
  const shapes=(p,fn)=>{at(p);if(!hi)return fn(p.lo);p.hi||=p.raw.map(([b,s])=>[b,new Path2D(s)]);for(const [b,q] of p.hi)if(seen(b))fn(q)};
  for(const p of P)if(seen(p.b)){cx.fillStyle=on(p)?CATS[p.d.c][1]:col.off;shapes(p,q=>cx.fill(q,'evenodd'))}
  // stripes over territories shown by the UN position rather than by control
  cx.save();cx.setTransform(dpr*k*U,0,0,dpr*k*U,dpr*tx,dpr*ty);cx.clip(L.hatch,'evenodd');screen();cx.strokeStyle='#13242e55';cx.lineWidth=1.4;cx.beginPath();const o=((tx+ty)%8+8)%8;for(let x=-H+o-8;x<W+8;x+=8){cx.moveTo(x+H,0);cx.lineTo(x,H)}cx.stroke();cx.restore();
  cx.strokeStyle='#22343fb0';const lw=Math.min(1.3,.45+k/k0*.12);
  for(const p of P)if(seen(p.b)){cx.lineWidth=lw/(k*U);shapes(p,q=>cx.stroke(q))}
  if(k>k0*1.8){world();cx.lineWidth=2.6/k;cx.strokeStyle='#fff';cx.stroke(L.lines);cx.setLineDash([5/k,4/k]);cx.lineWidth=1.5/k;cx.strokeStyle='#13242e';cx.stroke(L.lines);cx.setLineDash([])}
  for(const [p,w] of[[hov,2],[sel,3.2]])if(p&&seen(p.b)){cx.strokeStyle=w>3?'#c4126f':'#13242e';cx.lineWidth=w/(k*U);shapes(p,q=>cx.stroke(q))}
  screen();cx.textAlign='center';cx.textBaseline='top';cx.lineJoin='round';
  for(const s of spots){const x=s.x+tx,y=s.y+ty;if(x<-s.s||x>W+s.s||y<-s.s||y>H+s.s)continue;
    if(s.ax!==undefined){const ax=s.ax+tx,ay=s.ay+ty;for(const [f,w,r] of[['#ffffffd0',3,3],['#13242e',1,1.8]]){cx.strokeStyle=cx.fillStyle=f;cx.lineWidth=w;cx.beginPath();cx.moveTo(ax,ay);cx.lineTo(x,y);cx.stroke();cx.beginPath();cx.arc(ax,ay,r,0,7);cx.fill()}
      cx.beginPath();cx.arc(x,y,13,0,7);cx.fillStyle='#fff';cx.fill();cx.strokeStyle=s.p===sel?'#c4126f':CATS[s.p.d.c][1];cx.lineWidth=2;cx.stroke();const c=pic(s.p.d.i,20);if(c)cx.drawImage(c,x-10,y-10,20,20);continue}
    const c=pic(s.p.d.i,s.s);let up=0;
    if(s.s>=40){const f=Math.min(17,Math.max(13,s.s/7));cx.font=`700 ${f}px "Overpass Variable",Overpass,sans-serif`;const w=cx.measureText(s.p.d.n).width;if(w<s.s*1.7){up=f*.55;const ly=y+s.s*.43-up;cx.lineWidth=3.5;cx.strokeStyle='#ffffffe0';cx.strokeText(s.p.d.n,x,ly);cx.fillStyle='#13242e';cx.fillText(s.p.d.n,x,ly)}}
    const z=up?s.s*.88:s.s;if(c)cx.drawImage(c,x-z/2,y-z/2-up,z,z)}}

/* ---------- pointing ---------- */
function pick(x,y){let best=null;for(const s of spots)if(s.ax!==undefined&&Math.hypot(s.x+tx-x,s.y+ty-y)<17)best=s.p;if(best)return best;
  cx.setTransform(1,0,0,1,0,0);const wx=(x-tx)/k,wy=(y-ty)/k,c=P.filter(p=>inside(p,wx,wy)).sort((a,b)=>a.a-b.a)[0];if(c)return c;
  let d=9;for(const p of P){if((p.b[2]-p.b[0])*k>40)continue;const q=Math.hypot(p.c[0]*k+tx-x,p.c[1]*k+ty-y);if(q<d){d=q;best=p}}return best}
const ptr=new Map();let moved=0,pinch=0;
const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
const hover=(p,x,y)=>{if(p!==hov){hov=p;paint()}cv.classList.toggle('hit',!!p);tip.style.visibility=p?'visible':'hidden';if(p){tip.innerHTML=`<b>${esc(p.d.n)}</b>${esc(p.d.a)}`;const w=tip.offsetWidth,h=tip.offsetHeight;tip.style.transform=`translate(${Math.max(4,Math.min(W-w-4,x+14))}px,${y+18+h>H?y-h-10:y+18}px)`}};
cv.addEventListener('pointerdown',e=>{if(!L)return;cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,pos(e));if(ptr.size===1)moved=0;cancelAnimationFrame(anim);pinch=0});
cv.addEventListener('pointermove',e=>{if(!L)return;const n=pos(e),o=ptr.get(e.pointerId);if(!o){if(e.pointerType==='mouse')hover(pick(...n),...n);return}
  if(ptr.size===1){const dx=n[0]-o[0],dy=n[1]-o[1];moved+=Math.hypot(dx,dy);if(moved>5){touched=true;hover(null);cv.classList.add('drag');tx+=dx;ty+=dy;clamp();paint()}ptr.set(e.pointerId,n)}
  else{ptr.set(e.pointerId,n);const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;moved=99;if(pinch){tx+=mx-pinch[1];ty+=my-pinch[2];zoomAt(mx,my,d/pinch[0])}pinch=[d,mx,my]}});
const up=e=>{if(!ptr.delete(e.pointerId))return;pinch=0;cv.classList.remove('drag');if(e.type==='pointerup'&&!ptr.size&&moved<=5){const p=pick(...pos(e));hover(null);go(p?p.k:'')}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>hover(null));
cv.addEventListener('wheel',e=>{if(!L)return;e.preventDefault();cancelAnimationFrame(anim);const n=pos(e);hover(null);zoomAt(...n,Math.exp(-Math.max(-80,Math.min(80,e.deltaY*(e.deltaMode?30:1)))*(e.ctrlKey?.012:.0035)))},{passive:false});
cv.addEventListener('dblclick',e=>{if(L)zoomAt(...pos(e),2)});
cv.addEventListener('keydown',e=>{if(!L)return;const m={ArrowLeft:[80,0],ArrowRight:[-80,0],ArrowUp:[0,80],ArrowDown:[0,-80]}[e.key];if(m){tx+=m[0];ty+=m[1];touched=true;clamp();paint()}else if(e.key==='+'||e.key==='=')zoomAt(W/2,H/2,1.5);else if(e.key==='-')zoomAt(W/2,H/2,1/1.5);else if(e.key==='Escape')go('');else return;e.preventDefault()});
$('zin').onclick=()=>L&&fly(k*2,(W/2-tx)/k,(H/2-ty)/k);$('zout').onclick=()=>L&&fly(k/2,(W/2-tx)/k,(H/2-ty)/k);$('zall').onclick=()=>L&&fly(k0,500,L.h/2);

/* ---------- side panel ---------- */
$('cats').innerHTML=Object.entries(CATS).map(([c,[n,f]])=>`<button id="cat-${c}" data-c="${c}" aria-pressed="false"><i style="background:${f}"></i>${n}</button>`).join('');
$('cats').onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=cat===b.dataset.c?null:b.dataset.c;for(const x of $('cats').children)x.setAttribute('aria-pressed',x.dataset.c===cat);list();paint()};
const sorted=[...ASSETS].sort((a,b)=>a.n.localeCompare(b.n,'en'));
$('list').innerHTML=sorted.map(a=>`<button data-k="${a.k}"><span class="pic" data-i="${esc(a.i)}"></span><span><b>${esc(a.n)}</b><small>${esc(a.a)}</small></span></button>`).join('');
const rows=[...$('list').children].map((el,i)=>({el,a:sorted[i],t:fold([sorted[i].n,sorted[i].a,sorted[i].w,CATS[sorted[i].c][0]].join(' '))}));
const lazy=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.innerHTML=ICONS.svg(e.target.dataset.i);lazy.unobserve(e.target)}},{root:$('body'),rootMargin:'300px'});
for(const r of rows)lazy.observe(r.el.querySelector('.pic'));
function list(){const q=fold($('q').value.trim());let n=0;for(const r of rows){const ok=(!cat||r.a.c===cat)&&(!q||r.t.includes(q));r.el.hidden=!ok;n+=ok}
  const names=rows.filter(r=>!r.el.hidden&&q).sort((a,b)=>rank(a,q)-rank(b,q));for(const r of q?names:rows)$('list').append(r.el);$('none').hidden=n>0}
const rank=(r,q)=>{const n=fold(r.a.n);return n.startsWith(q)?0:n.includes(q)?1:fold(r.a.a).includes(q)?2:3};
$('q').oninput=()=>{if(sel)go('');list();$('body').scrollTop=0};
$('q').onkeydown=e=>{if(e.key==='Enter'){const f=[...$('list').children].find(x=>!x.hidden);if(f){$('q').blur();go(f.dataset.k)}}};
$('list').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.k)};
$('back').onclick=()=>go('');
let scroll=0;
function go(code){if(('#'+code)===(location.hash||'#'))return show();try{location.hash=code}catch{show(code)}}
function show(code=location.hash.slice(1)){const a=byCode[code],was=sel;if(!was&&a)scroll=$('body').scrollTop;sel=a?P.find(p=>p.k===code)||null:null;
  $('card').hidden=$('back').hidden=!a;$('all').hidden=$('top').hidden=!!a;
  if(a){const [n,f]=CATS[a.c];$('card').innerHTML=`<div class="in"><div class="hero" style="background:${f}">${ICONS.svg(a.i)}</div><div class="txt"><h2>${esc(a.n)}</h2><h3>${esc(a.a)}</h3><p>${esc(a.w)}</p>${a.s?`<p class="note">${esc(a.s)}</p>`:''}<div class="row"><button class="go" id="near">Zoom in</button><button id="far">Whole world</button></div><div class="kind"><i style="background:${f}"></i>${n}</div></div></div>`;
    $('near').onclick=()=>sel&&flyTo(sel);$('far').onclick=()=>$('zall').click();$('body').scrollTop=0;if(sel&&sel!==was)flyTo(sel)}
  else $('body').scrollTop=scroll;paint()}
addEventListener('hashchange',()=>show());

/* ---------- start ---------- */
const json=async f=>{const r=await fetch(f);if(!r.ok)throw Error(f+' '+r.status);return r.json()};
(async()=>{readColors();
  try{const [w,[x]]=await Promise.all([json('borders-world.json'),json('lines.json')]);
    P=w.filter(p=>byCode[p.k]).map(p=>({...p,d:byCode[p.k],lo:new Path2D(p.p),p:null})).sort((a,b)=>b.a-a.a);
    L={h:x.h,sphere:new Path2D(x.sphere),grat:new Path2D(x.grat),lines:new Path2D(x.lines),hatch:new Path2D(x.hatch)};
    $('wait').remove();size();show();document.fonts?.ready.then(paint)}
  catch(e){$('wait').textContent='The borders could not be loaded. Check the connection and open the map again.';console.error(e);return}
  try{const d=Object.fromEntries((await json('borders-detail.json')).map(x=>[x.k,x.p]));for(const p of P)p.raw=d[p.k];detail=true;paint()}catch(e){console.error(e)}})();
const ro=new ResizeObserver(size);ro.observe(box);
const recolor=()=>{readColors();paint()};
const mo=new MutationObserver(recolor);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',recolor);
// Offline copy for the installed web app. The Android app already carries every file.
if('serviceWorker'in navigator&&location.protocol==='https:'&&!location.hostname.endsWith('.invalid'))try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch{}
}
