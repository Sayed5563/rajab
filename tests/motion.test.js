// الحركة: الحبّة، القوائم، الفتح والإغلاق، تراجع، الفاتح والداكن، تقليل الحركة
const {open,ok,done}=require('./_h.js'); const only=process.argv[2];
const T0='2026-12-22T09:00:00', W=(pg,ms)=>pg.waitForTimeout(ms);
const anims=pg=>pg.evaluate(()=>document.getAnimations().map(a=>({p:a.effect.pseudoElement||'',d:a.effect.getTiming().duration,dl:a.effect.getTiming().delay,k:Object.keys(a.effect.getKeyframes()[0]).filter(x=>!['offset','easing','composite','computedOffset'].includes(x)).join(),e:a.effect.getTiming().easing,c:a.effect.target?.className||''})));
const G={
 async pill(E){const {b,pg,errs}=await open(T0);
  const x=()=>pg.evaluate(()=>{const o=document.querySelector('#v-today .seg .on');return getComputedStyle(o,'::before').transform;});
  let r=await pg.evaluate(()=>{setHalf('night');const a=document.getAnimations().find(a=>a.effect.pseudoElement==='::before'&&a.effect.target.closest('.seg'));return a&&a.effect.getKeyframes()[0].transform;});
  ok(/translateX\(1\d\dpx\)/.test(r),'day to night: pill starts on the right (RTL) '+r);await W(pg,450);ok(await x()==='none','and settles');
  r=await pg.evaluate(()=>{setDay(14);return document.getAnimations().filter(a=>a.effect.target.closest('.strip')).length;});ok(r>5,'day strip slides');await W(pg,450);
  ok(await pg.evaluate(()=>{const a=document.querySelector('.strip .on').getBoundingClientRect(),s=document.querySelector('.strip').getBoundingClientRect();return Math.abs(a.left+a.width/2-s.left-s.width/2)<40;}),'chosen day in the middle');
  r=await pg.evaluate(()=>{show('duas');return document.getAnimations().some(a=>a.effect.pseudoElement==='::before'&&a.effect.target.closest('#tabs'));});ok(r,'tab pill slides');
  const A=await anims(pg);ok(A.length>3&&A.every(a=>a.d<=350&&a.dl<=100),'all within 350 ms, start within 100 ms');ok(A.every(a=>!/linear|ease-in(?!-out)/.test(a.e)),'ease-out curves');ok(A.every(a=>/^(opacity|transform|scale|,|rotate)*$/.test(a.k)),'only position, scale, opacity '+[...new Set(A.map(a=>a.k))]);
  await W(pg,450);ok((await anims(pg)).length===0,'nothing keeps running');E.push(...errs);await b.close();},
 async list(E){const {b,pg,errs}=await open(T0);
  const id=await pg.locator('#v-today .rows li:has(input)').first().getAttribute('data-r');await pg.locator('#v-today .rows input').first().click();await W(pg,260);
  ok(await pg.evaluate(()=>document.getAnimations().filter(a=>/translateY\(-?\d/.test(a.effect.getKeyframes()[0].transform||'')&&a.effect.target.matches('li,h3,h2,details')).length>2),'others slide up after a tick');
  await W(pg,400);ok(await pg.evaluate(id=>!!document.querySelector(`details.fin [data-r="${id}"]`)&&!document.querySelector(`#v-today .rows:not(details .rows) [data-r="${id}"]`),id),'row left the list');
  const D=pg.locator('details.fin');await D.locator('summary').click();ok(await pg.evaluate(()=>{const d=document.querySelector('details.fin');return d.open&&d.getAnimations().length>0;}),'fold opens with height');await W(pg,400);
  const h=(await D.boundingBox()).height;await D.locator('summary').click();await W(pg,60);await D.locator('summary').click();await W(pg,400);ok((await pg.evaluate(()=>document.querySelector("details.fin").open))&&Math.abs((await D.boundingBox()).height-h)<2,'quick close and open again ends open');
  await D.locator('summary').click();await W(pg,350);ok(!(await pg.evaluate(()=>document.querySelector('details.fin').open)),'closes');
  await pg.locator('#v-today .rt').first().click();await W(pg,300);ok(await pg.isVisible('#rd'),'deed page opens');await pg.goBack();ok(!(await pg.isVisible('#rd')),'closed at once');await W(pg,300);ok(await pg.locator('.ghost').count()===0&&await pg.evaluate(()=>document.body.style.overflow===''),'nothing left on top');
  E.push(...errs);await b.close();},
 async undo(E){const {b,pg,errs}=await open(T0);let dlg=0;pg.on('dialog',d=>{dlg++;d.dismiss();});
  await pg.evaluate(()=>{setCnt(0,'free',50);setCnt(11,'i70a',70);setDone('d11-0',true);show('count');freeReset();});ok(await pg.isVisible('#toast')&&await pg.evaluate(()=>st.cnt.free===0),'reset shows a message');
  await pg.evaluate(()=>setCnt(0,'free',3));await pg.click('#toast button');ok(await pg.evaluate(()=>st.cnt.free===53),'undo keeps what was counted after');
  await pg.evaluate(()=>zDone(11,'i70a'));ok(await pg.evaluate(()=>!st.cnt.d11_i70a),'unmark');await pg.click('#toast button');ok(await pg.evaluate(()=>st.cnt.d11_i70a===70),'undo unmark');
  await pg.evaluate(()=>{fscOpen(0,'free');fscReset();});ok(await pg.textContent('#fN')==='ابدأ','counter reset');await pg.click('#toast button');await W(pg,350);ok(await pg.textContent('#fN')==='٥٣','undo in the counter');await pg.goBack();await W(pg,300);
  const b4=await pg.evaluate(()=>JSON.stringify([Object.entries(st.done).sort(),Object.entries(st.cnt).filter(x=>x[1]).sort()]));
  await pg.evaluate(()=>{show('help');$('reset').click();});ok(await pg.isVisible('#yesReset'),'full wipe still asks first');await pg.click('#yesReset');ok(await pg.evaluate(()=>!Object.keys(st.done).length),'wiped');await pg.click('#toast button');
  ok(await pg.evaluate(()=>JSON.stringify([Object.entries(st.done).sort(),Object.entries(st.cnt).filter(x=>x[1]).sort()]))===b4,'undo brings all back');
  await pg.evaluate(()=>$('saveStart').click());ok(/تم الحفظ/.test(await pg.textContent('#toast')),'saved message');await W(pg,2900);ok(!(await pg.isVisible('#toast')),'message leaves');ok(dlg===0,'no confirm popups');E.push(...errs);await b.close();},
 async theme(E){const {b,pg,errs}=await open(T0);await pg.evaluate(()=>show('more'));await W(pg,300);const B=pg.locator('#v-more button',{hasText:'الوضع الداكن'});
  await B.click();await W(pg,60);ok(await pg.evaluate(()=>document.body.classList.contains('dark')&&document.getAnimations().some(a=>/view-transition/.test(a.effect.pseudoElement||''))),'cross-fade runs');await W(pg,500);
  ok(await pg.locator('#v-more button',{hasText:'الوضع الفاتح'}).count()===1,'button text follows');
  await pg.addInitScript(()=>{document.addEventListener('DOMContentLoaded',()=>{});new MutationObserver((m,o)=>{const n=document.getElementById('tabs');if(n){window.__d=document.body.classList.contains('dark');o.disconnect();}}).observe(document,{childList:true,subtree:true});});
  await pg.reload();ok(await pg.evaluate(()=>window.__d)===true,'dark before anything is drawn');E.push(...errs);await b.close();},
 async calm(E){const {b,pg,errs}=await open(T0);await pg.emulateMedia({reducedMotion:'reduce'});
  const c=await pg.evaluate(()=>{setHalf('night');show('month');goOcc();show('more');dark();dark();rdOpen('u:'+Object.keys(DUAS)[0]);rdCloseNow();return document.getAnimations().length;});ok(c===0,'reduced motion: no animations');
  await pg.evaluate(()=>{show('today');zDone(11,'i70a');zDone(11,'i70a');});ok(await pg.isVisible('#toast'),'undo still offered');E.push(...errs);await b.close();
  {const {b,pg,errs}=await open(T0,{block:'**/motion.js'});await pg.evaluate(()=>{setHalf('night');show('more');dark();});ok(await pg.evaluate(()=>document.body.classList.contains('dark')&&curView==='more'),'works without motion.js');E.push(...errs.filter(e=>!/ERR_FAILED/.test(e)));await b.close();}
  {const {b,pg,errs}=await open(T0,{fresh:true});await pg.evaluate(()=>{if($('ins').classList.contains('on'))insCloseNow();});await W(pg,300);await pg.click('#ob .oc >> nth=0');await pg.click('#obN');await pg.click('#obN');
   const r=await pg.evaluate(()=>{obDark(true);return new Promise(r=>setTimeout(()=>r([document.body.classList.contains('dark'),document.querySelector('.obz .on').textContent]),500));});ok(r[0]&&r[1]==='داكن','first-run colour choice');await pg.click('#obN');await W(pg,350);ok(!(await pg.isVisible('#ob'))&&await pg.locator('.ghost').count()===0,'first run finishes');E.push(...errs);await b.close();}}
};
(async()=>{const E=[];for(const k of only?[only]:Object.keys(G))await G[k](E);done(E);})();
