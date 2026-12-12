const {open,ok,done}=require('./_h');
const keys=pg=>pg.$$eval('#tnow input[data-k]',x=>x.map(i=>i.dataset.k));
(async()=>{let all=[];
 // morning, day 1
 let {b,pg,errs}=await open('2026-12-12T09:00:00');
 ok(await pg.$('#tnow')!==null,'now card exists');
 const first=await pg.$eval('#tnow .zk .cnt, #tnow li.t1',e=>e.getAttribute('onclick')||'');
 ok(/'i70a'/.test(first),'morning: first item is i70a counter ('+first+')');
 let k=await keys(pg); ok(k.includes('c1-3'),'morning has c1-3 '+k);
 ok(k.length+await pg.$$eval('#tnow .zk',x=>x.length)<=5,'at most 5 items');
 ok(/أخرى/.test(await pg.$eval('#tnow .more',e=>e.textContent).catch(()=>'')),'overflow line "و N أخرى"');
 await pg.evaluate(()=>document.querySelector('#tnow input[data-k="c1-3"]').scrollIntoView({block:'center'})); const y0=await pg.evaluate(()=>scrollY);
 await pg.locator('#tnow input[data-k="c1-3"]').click(); await pg.waitForTimeout(100);
 ok(await pg.$eval('#tcommon + .card input[data-k="c1-3"]',i=>i.checked),'tick in now syncs to day list');
 ok(!(await keys(pg)).includes('c1-3'),'ticked item leaves now card');
 ok(Math.abs(await pg.evaluate(()=>scrollY)-y0)<2,'no scroll jump');
 // tick in day list removes from now card
 await pg.evaluate(()=>document.querySelector('#tcommon + .card input[data-k="c1-4"]').scrollIntoView({block:'center'}));
 const y1=await pg.evaluate(()=>scrollY), t1=await pg.$eval('#tcommon + .card input[data-k="c1-4"]',e=>e.getBoundingClientRect().top);
 await pg.locator('#tcommon + .card input[data-k="c1-4"]').check(); await pg.waitForTimeout(100);
 ok(!(await keys(pg)).includes('c1-4'),'tick in day list removes from now card');
 ok(Math.abs(await pg.$eval('#tcommon + .card li:has(input[data-k="c1-5"])',e=>e.getBoundingClientRect().top)-t1)<80,'list stays in place after now card shrinks');
 all.push(...errs); await b.close();
 // evening and after midnight
 for(const t of ['2026-12-12T20:00:00','2026-12-13T03:00:00']){({b,pg,errs}=await open(t));k=await keys(pg);
   ok(k.includes('n2-0')&&k.includes('c2-1')&&!k.includes('c1-3'),t+' night items '+k); all.push(...errs); await b.close();}
 // no jump even without browser scroll anchoring (iOS Safari): tick a night item below the Now card at 20:00
 ({b,pg,errs}=await open('2026-12-12T20:00:00'));
 await pg.addStyleTag({content:'*{overflow-anchor:none!important}'});
 const hN0=await pg.$eval('#tnow',e=>e.offsetHeight);
 await pg.evaluate(()=>document.querySelector('.card.night input[data-k="n2-0"]').scrollIntoView({block:'center'}));
 const u0=await pg.$eval('.card.night h3',e=>e.getBoundingClientRect().top);
 await pg.evaluate(()=>document.querySelector('.card.night input[data-k="n2-0"]').click()); await pg.waitForTimeout(100);
 const u1=await pg.$eval('.card.night h3',e=>e.getBoundingClientRect().top), hN1=await pg.$eval('#tnow',e=>e.offsetHeight);
 ok(hN1<hN0,'now card shrank ('+hN0+'→'+hN1+')');
 ok(Math.abs(u1-u0)<2,'night card stays put when Now card shrinks, no anchoring (moved '+(u1-u0).toFixed(1)+'px)');
 all.push(...errs); await b.close();
 // edges
 for(const t of ['2026-12-11T20:00:00','2027-01-10T21:00:00','2027-01-10T09:00:00']){({b,pg,errs}=await open(t));
   ok(await pg.$('#v-today .card')!==null,t+' renders'); all.push(...errs); await b.close();}
 done(all);})();
