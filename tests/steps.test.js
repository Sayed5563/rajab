// الأعمال قليلاً قليلاً في صفحة اليوم، وحفظ مكان القراءة في الأدعية الطويلة
const {open,ok,done}=require('./_h.js');const D=process.env.SHOT;
const W=(pg,t)=>pg.waitForTimeout(t);
const steps=pg=>pg.$$eval('#v-today h3.go + ul.rows li',L=>L.map(e=>e.dataset.r));
const set=(pg,o)=>pg.evaluate(o=>{Object.assign(st,o);save();renderToday();},o);
(async()=>{let E=[];const part=process.argv[2];
 if(!part||part==='list'){const {b,pg,errs}=await open('2026-12-29T10:00:00');
  ok(/جديد:/.test(await pg.textContent('#v-today'))&&await pg.evaluate(()=>st.vn===undefined&&!!document.querySelector('#v-today [data-r="k:c18-9"]')),'existing user keeps the full list, with a hint');
  await pg.click('text=جرّبه');ok(await pg.isVisible('#vw')&&await pg.evaluate(()=>st.vn)===3,'try it opens the choice at 3');
  if(D)await pg.screenshot({path:D+'st0.png'});await pg.goBack();await W(pg,200);ok(!await pg.isVisible('#vw'),'back button closes it');
  let L=await steps(pg);ok(L.length===3&&L[0]==='k:c18-4','three deeds, core first '+L);if(D)await pg.screenshot({path:D+'st1.png',fullPage:true});
  ok(await pg.evaluate(()=>!document.querySelector('h3.go + ul [data-r^="z:"]')&&/عدّادات اليوم/.test(document.querySelector('#v-today').textContent)),'counters are on their own');
  ok(/ابدأ بعمل واحد/.test(await pg.textContent('#tally')),'kind opening line');
  await pg.locator('h3.go + ul input').first().click();await W(pg,700);let M=await steps(pg);ok(M.length===3&&!M.includes(L[0])&&M[0]===L[1],'one done, the next one comes '+M);
  await pg.locator('h3.go + ul .lt').first().click();await W(pg,400);let N=await steps(pg);ok(N.length===3&&!N.includes(M[0])&&N[0]===M[1],'later sends it to the end');
  await pg.reload();await W(pg,300);ok((await steps(pg)).join()===N.join(),'order kept after reopening');
  await pg.locator('h3.go + ul .rt').first().click();await W(pg,300);const nx=await pg.evaluate(()=>rdNextId());ok(nx===N[1],'next deed follows the same order');await pg.goBack();await W(pg,300);
  await pg.click('text=عرض كل الأعمال');await W(pg,300);ok(await pg.locator(`#v-today [data-r="${M[0]}"]`).count()===1&&await pg.evaluate(()=>st.vn)===3,'show all is temporary');
  await pg.click('text=ارجع إلى ٣');await W(pg,300);ok((await steps(pg)).length===3,'and back to 3');
  await pg.click('.fs1');await W(pg,400);ok(await pg.evaluate(()=>st.done['c18-0']===1&&!document.querySelector('.fin [data-r="k:c18-0"]'))&&/صائم ✓/.test(await pg.textContent('.fs1'))&&(await steps(pg)).length===3,'fasting: one button, stays in place');
  await pg.click('.fs1');await W(pg,400);ok(await pg.evaluate(()=>!st.done['c18-0']),'and can be undone');await pg.click('.fs1');
  if(D){await pg.evaluate(()=>{obDark(true);vwOpen();});await W(pg,500);await pg.screenshot({path:D+'st4.png'});await pg.goBack();await W(pg,300);await pg.screenshot({path:D+'st5.png',fullPage:true});}
  await set(pg,{vn:5,vm:0});ok((await steps(pg)).length===4,'5 enough, 1 already done: 4 left');
  for(let i=0;i<4;i++){await pg.locator('h3.go + ul input').first().click();await W(pg,500);}
  ok(/أتممت ما اخترته لليوم/.test(await pg.textContent('#v-today'))&&(await steps(pg)).length===0,'stops at the chosen number');
  await pg.click('text=أريد عملاً آخر');await W(pg,300);ok((await steps(pg)).length===1,'one more on request');
  await pg.evaluate(()=>setDay(12));ok(await pg.locator('h3.go').count()===0,'other days show everything');
  await pg.evaluate(()=>{resetDay();vwNum(0);});ok(await pg.locator('h3.go').count()===0&&await pg.locator('text=اختر كم عملاً يظهر لك').count()===1,'all: the old view');E.push(...errs);await b.close();}
 if(!part||part==='days'){
  /* كل يوم وليلة في الأشهر الثلاثة: لا يضيع عمل ولا يتكرر */
  for(const [t,m] of [['2026-12-29T10:00:00','r'],['2027-01-15T10:00:00','s'],['2027-02-15T10:00:00','m']]){const {b,pg,errs}=await open(t);await W(pg,200);
   const bad=await pg.evaluate(()=>{const o=[];st.done={};for(let n=1;n<=MX;n++)for(const h of['day','night']){if(!DL().includes(n))continue;const s={n,h},G=groupsOf(n,h),all=G.flatMap(g=>g[1]),S=stepsOf(s,G),x=[...S.q,...S.fast,...S.cnt,...S.guide];if(x.length!==all.length||new Set(x).size!==new Set(all).size||all.some(i=>!x.includes(i)))o.push(n+h+x.length+'/'+all.length);}return CM+':'+o.join();});
   ok(bad===m+':','every deed is reachable, month '+bad);E.push(...errs);await b.close();}
  {const {b,pg,errs}=await open('2027-02-27T19:00:00');await set(pg,{vn:3});const L=await steps(pg);ok(L[0]==='k:c19-1','night 19 Ramadan: iftar first '+L);if(D)await pg.screenshot({path:D+'st2.png',fullPage:true});
   await pg.evaluate(()=>{st.vn=5;save();});ok(await pg.evaluate(()=>JSON.parse(localStorage.rajab1448_v1).vn)===5,'choice is shared between months');E.push(...errs);await b.close();}
  {const {b,pg,errs}=await open('2026-12-29T10:00:00',{fresh:true});await pg.evaluate(()=>{obSet('2026-12-12');obGo(1);obGo(1);obGo(1);});await W(pg,300);ok(await pg.evaluate(()=>st.vn)===3,'new user starts with 3');E.push(...errs);await b.close();}}
 if(!part||part==='read'){const {b,pg,errs}=await open('2026-12-29T10:00:00');
  const top=()=>pg.evaluate(()=>$('rdB').scrollTop),go=async()=>{await pg.evaluate(()=>{show('duas');rdOpen('u:nudba');});await W(pg,400);},to=async f=>{await pg.evaluate(f=>{const b=$('rdB');b.scrollTop=(b.scrollHeight-b.clientHeight)*f;},f);await W(pg,700);};
  await go();ok(await top()===0&&await pg.isVisible('#rdP'),'starts at the top with a line');await to(.5);const y=await top(),w=()=>pg.evaluate(()=>$('rdB').getBoundingClientRect().top+[...$('rdB').querySelectorAll('br')].filter(e=>e.getBoundingClientRect().top>120).length);
  ok(Math.abs(await pg.evaluate(()=>+/scaleX\((.*)\)/.exec($('rdP').firstElementChild.style.transform)[1])-.5)<.02,'line shows half');
  await pg.goBack();await W(pg,300);ok(!await pg.isVisible('#rdP'),'line goes with the page');await pg.reload();await W(pg,300);await go();const y2=await top();ok(Math.abs(y2-y)<90,`returns to the place ${y} ${y2}`);ok(await pg.isVisible('.rback'),'says so');if(D)await pg.screenshot({path:D+'st3.png'});
  const f=()=>pg.evaluate(()=>$('rdB').scrollTop/$('rdB').scrollHeight),f0=await f();await pg.click('[aria-label="تكبير الخط"]');await W(pg,200);ok(Math.abs(await f()-f0)<.01,'bigger text keeps the place');
  await pg.evaluate(()=>rdTop());await W(pg,200);ok(await top()===0,'from the start');await pg.goBack();await W(pg,300);await go();ok(await top()===0,'and stays at the start');
  await to(1);await pg.goBack();await W(pg,300);await go();ok(await top()===0,'finished: next time from the start');
  await to(.4);await pg.goBack();await W(pg,300);await pg.clock.setFixedTime(new Date('2027-01-03T10:00:00'));await go();ok(await top()===0,'forgotten after three days');await pg.goBack();await W(pg,200);
  await pg.evaluate(()=>rdOpen('u:sajjad'));await W(pg,300);ok(!await pg.isVisible('#rdP'),'short dua: no line');E.push(...errs);await b.close();}
 done(E);})();
