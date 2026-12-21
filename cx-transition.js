/*! cx-transition.js: big "X" transition + correct/wrong marks (self-contained, no dependencies)
   Put this file in the SAME FOLDER as your index.html, then add:  <script src="cx-transition.js"></script>

   CXFX.go(fn)             tab/screen change: X grows from center, fn() runs while covered, X widens/zooms/fades (~0.8 s)
   CXFX.feedback(true)     green check   |  CXFX.feedback(false)  red X   (0.8 s, see FB_MS, returns a Promise)
   CXFX.wrap(window,'showTab')   auto-wrap an existing global function so every call gets the transition
   <a href="records.html" data-cx>   multi-page sites: link plays the cover, the next page plays the reveal
   Duration is optional 2nd arg in ms (tabs: 500-2000, default 800; marks: 500-2000, default 800). */
(function(){
'use strict';
if(window.CXFX)return;
const CSS=`
.cx-ov{position:fixed;inset:0;display:none;background:#fff;opacity:0;overflow:hidden}
.cx-ov.on{display:block}
#cxT{z-index:2147483000}#cxF{z-index:2147483001}
.cx-bot{position:absolute;left:0;right:0;bottom:0;height:54%;background:#0000ff}
.cx-xw{--s:min(112vw,82vh);position:absolute;left:50%;top:46%;width:var(--s);height:var(--s);margin:calc(var(--s)/-2) 0 0 calc(var(--s)/-2);will-change:transform,opacity}
#cxF{background:transparent}#cxF .cx-bot{display:none}
.cx-wash{position:absolute;left:50%;top:46%;width:170vmax;height:170vmax;margin:-85vmax 0 0 -85vmax;border-radius:50%;transform:scale(0);will-change:transform}
.cx-xw svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.cx-lab{position:absolute;left:0;right:0;bottom:9%;text-align:center;color:#fff;font:800 26px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:.05em;text-shadow:0 2px 0 #000,0 0 12px rgba(0,0,0,.5)}`;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const TAB_MS=800, FB_MS=800;                   // tab transition / answer marks: gone after 0.8 s                              // tab transition: X is fully gone after 0.8 s (change here)
const clamp=(ms,lo=1500)=>reduce?600:Math.min(2000,Math.max(lo,ms));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const anim=(el,kf,o)=>{const t=(o.duration||0)+(o.delay||0);
  try{const a=el.animate(kf,{fill:'forwards',...o});return Promise.race([a.finished,wait(t+150)]).catch(()=>{});}
  catch(e){return wait(t);}};
const tween=(ms,fn,ease=x=>x)=>new Promise(res=>{const t0=performance.now();
  const step=now=>{const p=Math.min(1,(now-t0)/ms);fn(ease(p));p<1?requestAnimationFrame(step):res()};requestAnimationFrame(step)});
const outC=x=>1-Math.pow(1-x,3), inC=x=>x*x*x;
const sm=(x,a,b)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
  /* geometry */
  const bez=(a,b,c,d,n)=>{const o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;
    o.push([u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]])}return o};
  const mk=(pts,wf)=>{const n=pts.length,nx=[],ny=[],w=[];
    for(let i=0;i<n;i++){const a=pts[Math.max(i-1,0)],b=pts[Math.min(i+1,n-1)];
      const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;nx.push(-dy/l);ny.push(dx/l);w.push(wf(i/(n-1)))}
    return{pts,nx,ny,w,n}};
  const swell=(a,b,k)=>t=>a+b*Math.pow(Math.sin(Math.PI*t),k);
  const closest=(A,B)=>{let best=1e9,ia=0,ib=0;A.forEach((p,i)=>B.forEach((q,j)=>{const d=(p[0]-q[0])**2+(p[1]-q[1])**2;if(d<best){best=d;ia=i;ib=j}}));return[ia,ib]};
  const blobD=(cx,cy,rx,ry)=>`M${cx-rx} ${cy}a${rx} ${ry} 0 1 0 ${2*rx} 0a${rx} ${ry} 0 1 0 ${-2*rx} 0Z`;

  const thickA=bez([150,22],[190,40],[200,250],[318,352],90), tail=bez([318,352],[350,368],[380,350],[372,322],50);
  const Xthick=mk(thickA.concat(tail.slice(1)),(()=>{const f=swell(5,34,.7),nA=thickA.length,N=nA+tail.length-1;
      return t=>{const i=t*(N-1);return i<=nA-1?f(i/(nA-1)):12-7*((i-(nA-1))/(tail.length-1))}})());
  const Xthin=mk(bez([362,22],[280,70],[150,230],[44,296],110),swell(5,5,.8));
  const[ct,cn]=closest(Xthick.pts,Xthin.pts);
  Xthick.c=ct; Xthin.c=cn;
  const SPEC_X={strokes:[Xthick,Xthin],blobs:[[372,320,9,9],[30,296,24,13],[364,20,17,9],[128,28,24,8]]};

  const chk=mk(bez([40,215],[110,320],[160,290],[350,55],130),t=>10+30*Math.pow(Math.sin(Math.PI*Math.min(1,t*1.05)),.6)*(.5+.5*t));
  chk.c=chk.pts.reduce((m,p,i,a)=>p[1]>a[m][1]?i:m,0);
  const SPEC_C={strokes:[chk],blobs:[[40,215,12,12]]};

  const strokeD=(s,g,wm)=>{const i0=Math.round(s.c-g*s.c),i1=Math.round(s.c+g*(s.n-1-s.c));
    if(i1-i0<1)return'';const L=[],R=[];
    for(let i=i0;i<=i1;i++){const h=s.w[i]*wm/2,p=s.pts[i];
      L.push((p[0]+s.nx[i]*h).toFixed(1)+' '+(p[1]+s.ny[i]*h).toFixed(1));R.push((p[0]-s.nx[i]*h).toFixed(1)+' '+(p[1]-s.ny[i]*h).toFixed(1))}
    return'M'+L.join('L')+'L'+R.reverse().join('L')+'Z'};

  /* a drawable symbol: black/colour fill + white outline + drop shadow (the logo's X effect) */
  const make=(host,spec,fill,ghost)=>{
    const n=spec.strokes.length+spec.blobs.length,ps='<path/>'.repeat(n);
    host.innerHTML=ghost
      ?`<svg viewBox="0 0 400 400" style="transform:scaleY(-1)"><g fill="#fff" opacity=".3" class="f">${ps}</g></svg>`
      :`<svg viewBox="0 0 400 400"><g transform="translate(10 12)" fill="#000" opacity=".35" class="s">${ps}</g><g fill="#fff" stroke="#fff" stroke-width="16" stroke-linejoin="round" class="o">${ps}</g><g fill="${fill}" class="f">${ps}</g></svg>`;
    const groups=[...host.querySelectorAll('g')].map(g=>[...g.children]);
    return{draw(g,wm){
      const ds=spec.strokes.map(s=>strokeD(s,g,wm)).concat(spec.blobs.map(b=>{const k=sm(g,.7,1);return blobD(b[0],b[1],b[2]*k*Math.max(.6,wm),b[3]*k*Math.max(.6,wm))}));
      groups.forEach(gr=>gr.forEach((p,i)=>p.setAttribute('d',ds[i])))}}
  };


let busy=false,T,F;
const EASE_IN='cubic-bezier(.2,.8,.2,1)', EASE_OUT='cubic-bezier(.5,0,.9,.4)';
function ensure(){
  if(T)return;
  const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  const box=document.createElement('div');
  box.innerHTML='<div class="cx-ov" id="cxT"><div class="cx-bot"></div><div class="cx-xw cx-gh"></div><div class="cx-xw cx-main"></div></div>'+
                '<div class="cx-ov" id="cxF"><div class="cx-bot"></div><div class="cx-wash"></div><div class="cx-xw cx-gh"></div><div class="cx-xw cx-main"></div><div class="cx-lab"></div></div>';
  document.body.append(...box.children);
  T=document.getElementById('cxT');F=document.getElementById('cxF');
}
const parts=ov=>({bot:ov.querySelector('.cx-bot'),m:ov.querySelector('.cx-main'),g:ov.querySelector('.cx-gh')});
function cover(ov,IN,syms,swipe){            // X grows from the center, tails/tips extend
  const{bot,m,g}=parts(ov);
  syms.forEach(s=>s.draw(0,.2)); ov.classList.add('on');
  anim(ov,[{opacity:0},{opacity:1}],{duration:200});
  anim(bot,[{transform:'translateY(100%)'},{transform:'none'}],{duration:IN,easing:EASE_IN});
  anim(m,[{transform:swipe?'translate(-18%,14%) rotate(-8deg) scale(.55)':'scale(.6)',opacity:0},{transform:'none',opacity:1}],{duration:IN+120,easing:EASE_IN});
  anim(g,[{transform:swipe?'translate(18%,-14%) rotate(8deg) scale(.55)':'scale(.6)',opacity:0},{transform:'none',opacity:1}],{duration:IN+120,easing:EASE_IN});
  return tween(IN+Math.min(250,IN*.4),p=>syms.forEach(s=>s.draw(p,.2+.8*p)),outC);
}
async function reveal(ov,OUT,syms){           // width expands, X zooms out and fades
  const{m,g}=parts(ov);
  tween(OUT,p=>syms.forEach(s=>s.draw(1,1+1.8*p)),inC);
  anim(m,[{transform:'none',opacity:1},{transform:'scale(5)',opacity:0}],{duration:OUT,easing:EASE_OUT});
  anim(g,[{transform:'none',opacity:1},{transform:'scale(6.5)',opacity:0}],{duration:OUT,easing:EASE_OUT});
  await anim(ov,[{opacity:1},{opacity:0}],{duration:OUT,delay:40});
  ov.classList.remove('on');
}
const symsFor=(ov,spec,fill)=>{const{m,g}=parts(ov);return[make(m,spec,fill,false),make(g,spec,'#fff',true)]};

function hardReset(ov){                     // force the X off the screen, whatever happened
  if(!ov)return;
  try{[ov,...ov.querySelectorAll('*')].forEach(e=>e.getAnimations&&e.getAnimations().forEach(a=>a.cancel()));}catch(e){}
  ov.classList.remove('on'); ov.style.opacity='';
}
async function go(swap,ms=TAB_MS){
  if(busy){swap&&swap();return;}              // never lose the tab change if an effect is already playing
  busy=true;ms=clamp(ms,500);ensure();
  const IN=ms*.375,OUT=ms*.45,hold=ms-IN-OUT,syms=symsFor(T,SPEC_X,'#000');   // 800 ms -> 300 in / 140 hold / 360 out
  const dog=setTimeout(()=>{hardReset(T);busy=false},ms+1200);   // watchdog
  try{
    cover(T,IN,syms,true);
    await wait(IN+hold*.45);
    try{ swap&&swap(); }catch(e){ console.error('CXFX: error inside the tab change:',e); }  // an error there must not leave the X on screen
    await wait(hold*.55);
    await reveal(T,OUT,syms);
  }catch(e){ console.error('CXFX:',e); }
  finally{ clearTimeout(dog); hardReset(T); busy=false; }
}
async function feedback(ok,ms=FB_MS){        // green check = correct, red X = incorrect; grows from the center to the whole screen
  if(busy)return; busy=true;ms=clamp(ms,500);ensure();
  const IN=ms*.35,OUT=ms*.45,hold=ms-IN-OUT,sp=ok?SPEC_C:SPEC_X;
  F.querySelector('.cx-lab').textContent=ok?'Correct!':'Try again';
  const wash=F.querySelector('.cx-wash'); wash.style.background=ok?'#16a34a':'#dc2626';
  const syms=symsFor(F,sp,'#000');
  const dog=setTimeout(()=>{hardReset(F);busy=false},ms+1200);
  try{
    cover(F,IN,syms,false);
    anim(wash,[{transform:'scale(0)'},{transform:'scale(1)'}],{duration:IN,easing:EASE_IN});   // color floods out from the center
    await wait(IN+hold); await reveal(F,OUT,syms);
  }catch(e){ console.error('CXFX:',e); }
  finally{ clearTimeout(dog); hardReset(F); busy=false; }
}
/* multi-page sites: cover here, reveal on the next page */
async function nav(url){
  if(busy)return; busy=true;ensure();
  const syms=symsFor(T,SPEC_X,'#000');
  await cover(T,480,syms,true); await wait(150);
  try{sessionStorage.setItem('cxIn','1')}catch(e){}
  location.href=url;
}
async function resume(){
  let f=null;try{f=sessionStorage.getItem('cxIn');sessionStorage.removeItem('cxIn')}catch(e){}
  if(!f)return; busy=true;ensure();
  const{bot,m,g}=parts(T),syms=symsFor(T,SPEC_X,'#000');
  syms.forEach(s=>s.draw(1,1)); T.classList.add('on'); T.style.opacity=1;
  [bot,m,g].forEach(e=>{e.getAnimations().forEach(a=>a.cancel());e.style.transform='none';e.style.opacity=1});
  await wait(450); T.style.opacity=''; await reveal(T,560,syms); busy=false;
}
function wrap(obj,name){
  const orig=obj[name]; if(typeof orig!=='function')return console.warn('CXFX.wrap: '+name+' is not a function');
  obj[name]=function(...a){ if(busy)return; return go(()=>orig.apply(this,a)); };
}
document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a[data-cx]');
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank')return;
  e.preventDefault(); nav(a.href);
});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',resume);else resume();
window.CXFX={go,feedback,nav,wrap,get busy(){return busy}};
})();
