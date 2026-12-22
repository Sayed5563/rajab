// Occasions follow the viewed day; Kumayl/Nudba on Friday; hiding deeds
const {open,ok,done}=require('./_h');
const one=x=>x.replace(/\s+/g,' ').trim(), SHOT=process.env.SHOT;
const occ=pg=>pg.$$eval('#v-today .occ',L=>L.map(e=>(e.classList.contains('big')?'BIG ':e.classList.contains('sm')?'SM ':'')+e.innerText)).then(L=>L.map(one));
const ids=pg=>pg.$$eval('#v-today [data-r]',L=>L.map(e=>e.dataset.r));
const P={
 occ:async()=>{const E=[];
  for(const [t,w] of [['2026-12-22T10:00:00',[/^ولادة أمير المؤمنين.*بعد غد$/]],['2026-12-23T10:00:00',[/^ولادة أمير المؤمنين.*غداً$/]],
   ['2026-12-23T18:00:00',[/^BIG الليلة ولادة أمير المؤمنين.*ويومها الخميس/,/^SM وفاة السيدة زينب.*بعد ٣ أيام$/]],
   ['2026-12-24T10:00:00',[/^BIG اليوم ولادة أمير المؤمنين/,/^SM وفاة السيدة زينب.*بعد غد$/]],
   ['2026-12-26T10:00:00',[/^BIG اليوم وفاة السيدة زينب.*النصف من رجب/,/^SM وفاة إبراهيم.*بعد ٣ أيام$/]],
   ['2027-01-08T10:00:00',[/^BIG اليوم خروج الإمام الحسين/]],['2027-01-10T10:00:00',[]]]){
   const {b,pg,errs}=await open(t);const o=await occ(pg);ok(o.length===w.length&&w.every((r,i)=>r.test(o[i])),t+' → '+o.join(' || '));
   if(SHOT&&/24T|26T/.test(t))await pg.screenshot({path:SHOT+'o'+t.slice(8,10)+'.png'});E.push(...errs);await b.close();}
  const {b,pg,errs}=await open('2026-12-22T10:00:00');
  await pg.click('.strip button:nth-child(12)');ok(/غداً$/.test((await occ(pg))[0]),'tapping tomorrow says غداً');
  await pg.click('.strip button:nth-child(13)');ok(/^BIG اليوم ولادة/.test((await occ(pg))[0]),'tapping Thursday shows it big');
  await pg.click('.now0');ok(/بعد غد$/.test((await occ(pg))[0]),'back to now says بعد غد');await b.close();return [...E,...errs];},
 friday:async()=>{let {b,pg,errs}=await open('2026-12-24T19:00:00');let I=await ids(pg),E=[...errs];
  ok(I.includes('k:w14-0')&&!I.includes('k:w14-1'),'Kumayl on Thursday night');const tl=await pg.textContent('#tally');
  if(SHOT)await pg.screenshot({path:SHOT+'k.png'});
  await pg.click('[data-r="k:w14-0"] .rt');ok(await pg.isVisible('#rd .dua'),'it opens');await pg.click('#rdOk');await pg.goBack();await pg.waitForTimeout(150);
  ok(await pg.evaluate(()=>st.done['w14-0']===1)&&(await pg.textContent('#tally'))===tl,'ticked, tally unchanged');await b.close();
  ({b,pg,errs}=await open('2026-12-25T09:00:00'));I=await ids(pg);ok(I[0]==='k:w14-1'&&!I.includes('k:w14-0'),'Nudba first on Friday morning');E.push(...errs);await b.close();
  ({b,pg,errs}=await open('2026-12-25T14:00:00'));I=await ids(pg);ok(I.filter(x=>x==='k:w14-1').length===1&&new Set(I).size===I.length,'afternoon: once, no repeats');E.push(...errs);await b.close();
  ({b,pg,errs}=await open('2026-12-23T19:00:00'));ok(!(await ids(pg)).some(x=>/k:w/.test(x)),'not on other nights');E.push(...errs);await b.close();return E;},
 hide:async()=>{const {b,pg,errs}=await open('2026-12-22T10:00:00');await pg.evaluate(()=>{st.done['c10-9']=1;st.done['c11-9']=1;save();});
  const n0=await pg.evaluate(()=>tally(11,'day').t),p0=await pg.evaluate(()=>[progress(10),progress(9).t]);
  await pg.click('#tabs [data-v=more]');await pg.click('text=إخفاء الأعمال');await pg.waitForTimeout(100);if(SHOT)await pg.screenshot({path:SHOT+'h.png',fullPage:true});
  ok(await pg.$$eval('#v-hide label span',L=>L.length===22&&L.every(e=>e.innerText.trim().length>3)),'22 named switches');
  for(const t of ['c9','is','th','tw'])await pg.click(`[data-h=${t}]`);
  ok(await pg.evaluate(()=>progress(9).t)===p0[1]-2,'hidden deeds leave the month percentage');ok(await pg.evaluate(()=>progress(10).d)===p0[0].d,'old ticks still count');
  await pg.click('#tabs [data-v=today]');let I=await ids(pg);ok(!I.some(x=>/c11-9|:is|:th|:tw/.test(x)),'gone from Today');ok(await pg.evaluate(()=>tally(11,'day').t)===n0-4,'tally shrinks');
  await pg.evaluate(()=>show('missed'));ok(!(await pg.$$eval('#v-missed [data-r]',L=>L.map(e=>e.dataset.r))).some(x=>/-9$|:is$/.test(x)),'gone from missed');
  await pg.reload();await pg.waitForTimeout(200);ok(!(await ids(pg)).includes('z:11:is'),'remembered after reload');
  await pg.evaluate(()=>show('hide'));await pg.click('text=أظهر كل الأعمال');await pg.evaluate(()=>show('today'));I=await ids(pg);
  ok(I.includes('z:11:is')&&await pg.evaluate(()=>st.done['c11-9']===1),'show all restores, tick kept');
  await pg.evaluate(()=>{HIDE.forEach(([,L])=>L.forEach(t=>st.hide[t]=1));save();show('today');show('month');show('missed');show('today');});ok(await pg.isVisible('.seg'),'everything hidden still works');await b.close();return errs;}};
(async()=>{const a=process.argv[2],E=[];for(const k of a?[a]:Object.keys(P))E.push(...await P[k]());done(E);})();
