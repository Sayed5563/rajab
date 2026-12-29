/* ===== الحركة والإحساس =====
   طبقة فوق الموقع: تلفّ دوال الرسم ولا تغيّر عملها. لو لم يُحمّل هذا الملف يعمل كل شيء كما هو بلا حركة.
   القواعد: تحريك المكان والحجم والشفافية فقط، ١٥٠–٣٥٠ ملّي ثانية، وتبدأ مع اللمسة نفسها. */
(()=>{
const OUT='cubic-bezier(.2,.8,.2,1)', SPRING='cubic-bezier(.34,1.56,.64,1)', root=document.documentElement;
const mq=matchMedia('(prefers-reduced-motion:reduce)'), off=()=>mq.matches||!root.animate, lite=()=>root.classList.contains('lite');
const vh=()=>window.innerHeight, now=()=>document.timeline.currentTime||0;
const an=(el,kf,ms,o={})=>{if(!el||off())return null;watch();return el.animate(kf,{duration:ms,easing:OUT,...o});};
/* حركة واحدة لكل عنصر: الجديدة تلغي القديمة، فلا تتراكم مع الضغط السريع */
const last=new WeakMap(), once=(el,...a)=>{last.get(el)?.cancel();const x=an(el,...a);if(x)last.set(el,x);return x;};
const rise=(el,delay=0,y=14)=>el&&once(el,[{opacity:0,transform:`translateY(${y}px)`},{opacity:1,transform:'none'}],250,{delay,fill:'backwards'});
const onScreen=el=>{const b=el.getBoundingClientRect();return b.height>0&&b.bottom>0&&b.top<vh();};

/* هاتف بطيء: ثلاث حركات متتالية تحت ٣٠ إطاراً في الثانية توقف الزيادات (التتابع والظلال) */
let slow=0,watching=false;
function watch(){if(watching||lite()||document.hidden)return;watching=true;let n=0,t0=0;
  const f=t=>{if(!t0)t0=t;n++;const d=t-t0;if(d<280)return requestAnimationFrame(f);watching=false;if(document.hidden||d>1500)return;
    slow=(n-1)/d*1000<30?slow+1:0;if(slow>=3)root.classList.add('lite');};requestAnimationFrame(f);}

/* ===== ظهور المحتوى: كل سطر بعد الذي قبله بقليل، والمجموع أقل من عُشر ثانية ===== */
const PARTS='li,h2,h3,.note,.warn,.seg,.card,.link,.occ>*,.alldone,.navday,.back,.moonrow,.cal,details,p,.thumbs';
function enter(box,skip){if(!box||off())return;
  let L=[...box.querySelectorAll(PARTS)].filter(e=>!(skip&&skip(e))&&onScreen(e));L=L.filter(e=>!L.some(p=>p!==e&&p.contains(e)));
  if(lite()){L.forEach(e=>rise(e));return;}
  L.forEach((e,i)=>rise(e,Math.min(90,i*12)));}

/* ===== الحبّة المنزلقة: ننطلق من مكان الخيار القديم. offset بالبكسل فيعمل من اليمين واليسار ===== */
const pos=el=>el?{x:el.offsetLeft,y:el.offsetTop}:null;
function slide(a,el,sx=0){if(!a||!el)return;const dx=a.x-el.offsetLeft+sx;if(!dx||off())return;watch();
  try{el.animate({transform:[`translateX(${dx}px)`,'none']},{duration:300,easing:OUT,pseudoElement:'::before'});}catch(e){}}

/* ===== الأرقام: عدّ سريع. النص النهائي يوضع أولاً فلا يضيع لو توقفت الحركة ===== */
const DG=/[٠-٩]+/g, val=x=>+x.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
function tween(el,from){const to=el.textContent;if(off()||from===to||from==null||el.children.length)return;
  const A=(from.match(DG)||[]).map(val),B=(to.match(DG)||[]).map(val);
  if(!A.length||A.length!==B.length||from.replace(DG,'#')!==to.replace(DG,'#')||A.every((a,i)=>Math.abs(a-B[i])<2))return;
  const t0=now(),f=()=>{const p=Math.min(1,(now()-t0)/250),e=1-(1-p)**3;if(!el.isConnected)return;
    if(p>=1){el.textContent=to;return;}
    let i=0;el.textContent=to.replace(DG,()=>{const v=AR(Math.round(A[i]+(B[i]-A[i])*e));i++;return v;});requestAnimationFrame(f);};
  requestAnimationFrame(f);}

/* ===== إعادة الرسم: نتذكر الأماكن ثم ينزلق كل عنصر إلى مكانه الجديد ===== */
const NUM='#tally,.cv,.val,.c,h3 small,.tap,.steps>.muted';
function parts(box){const m=new Map(),seen={};box.querySelectorAll('li[data-r],h2,h3,.link,.note,.alldone,.card,details[data-o]').forEach(e=>{
    let k=e.dataset.r||e.dataset.o||e.tagName+(e.firstChild?.textContent||'').replace(DG,'').slice(0,14);seen[k]=(seen[k]||0)+1;m.set(k+'#'+seen[k],e);});return m;}
const texts=box=>[...box.querySelectorAll(NUM)].map(e=>e.textContent), bars=box=>[...box.querySelectorAll('.bar i,.cal u i')].map(e=>parseFloat(e.style.width)||0);
const snap=box=>{const top=new Map();parts(box).forEach((e,k)=>{const b=e.getBoundingClientRect();if(b.height)top.set(k,b.top);});return {top,T:texts(box),B:bars(box)};};
function play(box,s){if(off())return;const P=parts(box),moved=[];let q=0;
  P.forEach((e,k)=>{const b=e.getBoundingClientRect();if(!b.height)return;const a=s.top.get(k);
    if(a==null){if(b.top<vh()&&b.bottom>0)moved.push([e,null]);return;}
    const d=a-b.top;if(Math.abs(d)>1&&((b.top<vh()&&b.bottom>0)||(a<vh()&&a>0)))moved.push([e,d]);});
  for(const [e,d] of moved){if(moved.some(([p])=>p!==e&&p.contains(e)))continue;
    if(d==null)rise(e,lite()?0:Math.min(60,q++*12));else once(e,{transform:[`translateY(${Math.max(-vh(),Math.min(vh(),d))}px)`,'none']},300);}
  const N=[...box.querySelectorAll(NUM)];if(N.length===s.T.length)N.forEach((e,i)=>{if(e.textContent!==s.T[i]&&onScreen(e))tween(e,s.T[i]);});
  const W=[...box.querySelectorAll('.bar i,.cal u i')];if(W.length===s.B.length)W.forEach((e,i)=>{const w=parseFloat(e.style.width)||0;
    if(w&&Math.abs(w-s.B[i])>.4)an(e,{transform:[`scaleX(${s.B[i]/w})`,'none'],transformOrigin:['right','right']},300);});}

/* ===== تنقّل الشاشات ===== */
let busy=0; const quiet=f=>{busy++;try{return f();}finally{busy--;}};
const view=()=>document.querySelector('section.view.on');
const show0=show;show=function(v,h){const same=v===curView&&!RD,tab=$('tabs').querySelector('.on'),a=pos(tab),y=window.scrollY;
  quiet(()=>show0(v,h));const t=$('tabs').querySelector('.on');if(t!==tab)slide(a,t);
  if(same){if(y>0&&!off()){window.scrollTo(0,y);window.scrollTo({top:0,behavior:'smooth'});}return;}
  enter(view());};
goOcc=function(){show('month');const o=$('occs');o.scrollIntoView({behavior:off()?'auto':'smooth'});};
const today0=renderToday;renderToday=function(){const el=$('v-today'),sky=el.querySelector('.sky');
  if(busy||off()||curView!=='today'||!sky)return today0();
  const seg=pos(el.querySelector('.seg .on')),st0=el.querySelector('.strip'),day=pos(st0.querySelector('.on')),x0=st0.scrollLeft,cls=sky.classList[1],T=texts(el),occ=[...el.querySelectorAll('.occ')].map(x=>x.innerHTML),n0=stripFor;
  today0();
  const s1=el.querySelector('.sky'),st1=el.querySelector('.strip'),on=el.querySelector('.seg .on'),d1=st1.querySelector('.on'),dx=st1.scrollLeft-x0;
  slide(seg,on);
  /* الشريط: يتحرك إلى اليوم الجديد بدل القفز */
  if(stripFor!==n0){if(dx&&!lite())[...st1.children].filter(b=>{const l=b.offsetLeft-st1.offsetLeft-st1.scrollLeft;return l>-420-Math.abs(dx)&&l<st1.clientWidth+420+Math.abs(dx);}).forEach(b=>an(b,{transform:[`translateX(${dx}px)`,'none']},300));slide(day,d1);}
  if(s1.classList[1]!==cls){const i=document.createElement('i');i.className='skyx '+cls;s1.prepend(i);const a=an(i,{opacity:[1,0]},300);if(a)a.onfinish=()=>i.remove();else i.remove();}
  rise(s1.querySelector('.moonrow'),0,6);enter(el,e=>e.closest('.sky')||e.classList.contains('seg')||occ.includes(e.closest('.occ')?.innerHTML));
  const t=$('tally');if(t)tween(t,T[0]);};
resetDay=function(){SEL=null;renderToday();window.scrollTo({top:0,behavior:off()?'auto':'smooth'});};
const flip=(name,f,box)=>function(...a){const b=box();if(busy||off()||!b)return f.apply(this,a);const s=snap(b),r=quiet(()=>f.apply(this,a));play(b,s);return r;};
refreshViews=flip('refresh',refreshViews,()=>RD||F?($('fsc').classList.contains('on')?null:$('rdB')):view());
renderCount=flip('count',renderCount,()=>curView==='count'?$('v-count'):null);
renderHide=flip('hide',renderHide,()=>curView==='hide'?$('v-hide'):null);
const mon0=monGo;monGo=function(m){if(!off()){try{sessionStorage.setItem('moIn','1');}catch(e){}an(document.querySelector('main'),{opacity:[1,0]},150,{fill:'forwards'});}mon0(m);};

/* ===== صفحة العمل ===== */
const rdDraw0=rdDraw;let rdWas='';rdDraw=function(keep){const S=$('rdS'),a=pos(S.querySelector('.on')),open=$('rd').classList.contains('on')&&!!rdWas,B=$('rdB');
  const o0=S.querySelector('.on');rdDraw0(keep);const o1=S.querySelector('.on');if(!RD)return;
  const k=RD.id+RD.tab+RD.book;if(o1!==o0&&a&&open)slide(a,o1);
  if(!keep&&open&&k!==rdWas){rise(B,0,18);rise($('rdT'),0,6);}rdWas=k;};
/* إغلاق النوافذ: تبقى صورة منها تنزل وتتلاشى، والصفحة تحتها جاهزة فوراً */
function ghost(el,fill){document.querySelectorAll('.ghost').forEach(x=>x.remove());if(off()||!el.classList.contains('on'))return null;const g=el.cloneNode(false);g.removeAttribute('id');g.removeAttribute('role');g.setAttribute('aria-hidden','true');g.inert=true;g.classList.add('ghost');g.style.animation='none';
  fill(g);g.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));document.body.appendChild(g);
  const a=an(g,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(24px)'}],200,{fill:'forwards'});a.onfinish=a.oncancel=()=>g.remove();return g;}
const kids=(g,el)=>[...el.children].forEach(c=>g.appendChild(c.cloneNode(true)));
const rdClose0=rdCloseNow;rdCloseNow=function(){if(!RD)return rdClose0();const B=$('rdB'),y=B.scrollTop,z=B.contains($('fz')),kid=!off()&&!z?[...B.childNodes]:null;let gb;
  const g=ghost($('rd'),g=>{[...$('rd').children].forEach(c=>{const k=c.cloneNode(c!==B||z);if(c===B)gb=k;g.appendChild(k);});if(kid)gb.append(...kid);});
  if(g)gb.scrollTop=y;rdWas='';rdClose0();};
const fscC0=fscCloseNow;fscCloseNow=function(){if(F&&!RD)ghost($('fsc'),g=>kids(g,$('fsc')));fscC0();};
const pvC0=pvCloseNow;pvCloseNow=function(){ghost($('pv'),g=>{const im=$('pvI'),b=im.parentNode;[...$('pv').children].forEach(c=>{const k=c.cloneNode(c!==b);if(c===b&&im.naturalWidth){
    const r=im.getBoundingClientRect(),cv=document.createElement('canvas'),q=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*q;cv.height=innerHeight*q;cv.style.cssText=`position:absolute;inset:0;width:100%;height:100%`;
    try{cv.getContext('2d').drawImage(im,r.left*q,r.top*q,r.width*q,r.height*q);k.appendChild(cv);}catch(e){}}g.appendChild(k);});});pvC0();};
const obC0=obCloseNow;obCloseNow=function(){ghost($('ob'),g=>kids(g,$('ob')));obC0();};
const insC0=insCloseNow;insCloseNow=function(){ghost($('ins'),g=>kids(g,$('ins')));insC0();};
const obD0=obDraw;let obWas=-1;obDraw=function(){const el=$('ob'),a=pos(el.querySelector('.obz .on')),t=el.querySelector('.obt b')?.firstChild?.textContent,y=el.querySelector('.in0')?.scrollTop||0,i=OB.i;obD0();
  if(i!==obWas)enter(el.querySelector('.in0'));else{el.querySelector('.in0').scrollTop=y;slide(a,el.querySelector('.obz .on'));}obWas=i;};
const obO0=obOpen;obOpen=function(a){obWas=-1;obO0(a);};
const insD0=insDraw;insDraw=function(m){insD0(m);enter($('ins').querySelector('.in0'));};

/* ===== العدّاد ===== */
const fsc0=fscShow;fscShow=function(){const n=$('fN'),a=n.textContent;fsc0();if(n.textContent!==a){tween(n,a==='ابدأ'?'٠':a);once(n,[{scale:.9},{scale:1}],250,{easing:SPRING});}};

/* ===== الفاتح والداكن: تلاشٍ للشاشة كلها ===== */
theme=f=>{if(off())return f();
  if(document.startViewTransition&&!document.hidden){const t=document.startViewTransition(()=>quiet(f));[t.ready,t.finished].forEach(p=>p.catch(()=>{}));return;}
  root.classList.add('thx');void document.body.offsetWidth;quiet(f);setTimeout(()=>root.classList.remove('thx'),380);};

/* ===== الفتح والإغلاق: الارتفاع ينساب والسهم يدور ===== */
document.addEventListener('click',e=>{const s=e.target.closest('summary');if(!s||off()||e.target.closest('a,button,input'))return;const d=s.parentNode;if(d.tagName!=='DETAILS')return;
  e.preventDefault();const h0=d.offsetHeight;d._a&&d._a.cancel();const open=!d.open||d.classList.contains('shut');
  d.classList.remove('shut');d.open=open;const h1=d.offsetHeight,cap=vh()+Math.min(h0,h1);
  if(!open){d.open=true;d.classList.add('shut');}
  d.style.overflow='hidden';const a=d._a=an(d,{height:[Math.min(h0,cap)+'px',Math.min(h1,cap)+'px']},open?280:220,{fill:open?'none':'forwards'});
  const end=()=>{d.style.overflow='';d._a=null;if(!open&&d.classList.contains('shut')){d.open=false;d.classList.remove('shut');}};
  a.onfinish=()=>{end();a.cancel();};a.oncancel=()=>{if(d._a===a){d._a=null;}};
  if(open)[...d.children].slice(1).forEach(c=>an(c,{opacity:[0,1]},250));});

/* ===== علامة الإنجاز: نبضة صغيرة، ثم يتلاشى السطر ويصعد ما تحته ===== */
document.addEventListener('change',e=>{const i=e.target;if(!i.matches('input[type=checkbox][data-k]'))return;
  an(i,[{scale:.8},{scale:1}],250,{easing:SPRING});
  if(['today','missed'].includes(curView)&&!RD&&i.closest('.rows'))an(i.closest('li'),[{opacity:1},{opacity:1,offset:.35},{opacity:0}],220,{fill:'forwards'});});

/* ===== اللمس ===== */
const TICK='#tabs button,.seg button,.strip button,.cal button,.obz button,.oc,.obt button,.go1,.nx1,.bx,.tap,.sws input,.btn,.now0,.rtop button,#toast button,summary,.vw,.lt,.fs1,.rback button';
document.addEventListener('click',e=>{const b=e.target.closest(TICK);if(b&&e.isTrusted&&!b.disabled)vib(8);},true);
/* الزر الذي أعيد رسمه يكمل ارتداده */
document.addEventListener('click',e=>{const b=e.target.closest?.('button[onclick]');if(!b||b.isConnected||off())return;const k=b.getAttribute('onclick');
  const n=[...(document.querySelector('.ob.on')||view()).querySelectorAll('button[onclick]')].find(x=>x.getAttribute('onclick')===k);if(n)an(n,[{scale:.96},{scale:1}],250,{easing:SPRING});});
document.addEventListener('touchstart',()=>{},{passive:true}); /* آيفون: يفعّل :active */
document.addEventListener('contextmenu',e=>{if(e.target.closest('button,summary,nav,label,a[href^="#"],.thumbs figure')&&matchMedia('(pointer:coarse)').matches)e.preventDefault();});
/* صورة الصفحة تظهر بنعومة حين تجهز */
document.addEventListener('load',e=>{if(e.target.matches?.('.rbody figure img')&&!e.target.dataset.f&&(e.target.dataset.f=1))an(e.target,{opacity:[0,1]},200);},true);

/* ===== الرسائل، و«تراجع» بدل سؤال التأكيد ===== */
const tb=document.createElement('div');tb.id='toast';tb.setAttribute('role','status');document.body.appendChild(tb);let tT=0,tU=null;
function hide(){clearTimeout(tT);tU=null;if(!tb.classList.contains('on'))return;const a=an(tb,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(12px)'}],200,{fill:'forwards'});
  const end=()=>{tb.classList.remove('on');tb.innerHTML='';};if(a)a.onfinish=()=>{end();a.cancel();};else end();}
function toast(t,undo){clearTimeout(tT);tb.getAnimations?.().forEach(a=>{a.onfinish=null;a.cancel();});tb.innerHTML='<span></span>'+(undo?'<button>تراجع</button>':'');tb.firstChild.textContent=t;tU=undo;
  if(undo)tb.lastChild.onclick=()=>{const u=tU;hide();u&&u();};
  tb.classList.add('on');rise(tb,0,24);tT=setTimeout(hide,undo?5000:2500);}
sure=()=>true;
/* نرجع فقط ما غيّره هذا المسح، وما عددته بعده يبقى */
const canUndo=(f,t,when=()=>true)=>function(...a){if(!when(...a))return f.apply(this,a);const d0={...st.done},c0={...st.cnt};f.apply(this,a);
  const D=[],C=[];new Set([...Object.keys(d0),...Object.keys(st.done)]).forEach(k=>{if(d0[k]!==st.done[k])D.push([k,d0[k]]);});
  new Set([...Object.keys(c0),...Object.keys(st.cnt)]).forEach(k=>{const x=(c0[k]||0)-(st.cnt[k]||0);if(x)C.push([k,x]);});
  if(!D.length&&!C.length)return;
  toast(t,()=>{D.forEach(([k,v])=>{if(v)st.done[k]=v;else delete st.done[k];});C.forEach(([k,x])=>{st.cnt[k]=Math.max(0,(st.cnt[k]||0)+x);});save();if(F)fscShow();else refreshViews();});};
zDone=canUndo(zDone,'أُلغيت علامة الإتمام',(n,k)=>(st.cnt[n?dKey(n,k):k]||0)>=(fItem(n,k).g||Infinity));
fscReset=canUndo(fscReset,'صُفّر العدّاد');stepsReset=canUndo(stepsReset,'بدأت القائمة من جديد');freeReset=canUndo(freeReset,'صُفّرت السبحة');
const rs=$('reset'),rs0=rs.onclick;rs.onclick=()=>{rs0();const y=$('yesReset');y.onclick=canUndo(y.onclick,'مُسحت العلامات');};
/* الرسائل القصيرة تصعد من أسفل. ما فيه أزرار أو خانة يبقى في مكانه */
const msg0=msg;msg=function(h){if(!h||/</.test(h)){msg0(h);if(h)rise($('msgBox'));return;}msg0();if(!tU)toast(h);};
window.MO={off,lite,watch,toast};
})();
