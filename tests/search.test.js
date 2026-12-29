// البحث في صفحة الأدعية: بالاسم أو الوصف أو كلمة من النص، وقسم أدعية اليوم
const {open,ok,done}=require('./_h.js');const D=process.env.SHOT;
(async()=>{let E=[];const part=process.argv[2],W=(pg,t)=>pg.waitForTimeout(t);
 const res=async(pg,q)=>{await pg.fill('#dQ',q);return pg.$$eval('#dL [data-r]',L=>L.map(e=>e.dataset.r));};
 if(!part||part==='main'){const {b,pg,errs}=await open('2026-12-29T10:00:00');await pg.click('#tabs [data-v=duas]');await W(pg,300);
  ok(/^أدعية اليوم/.test(await pg.textContent('#dL h3'))&&await pg.locator('#dL > ul').first().locator('li').count()===4,"today's duas first");if(D)await pg.screenshot({path:D+'se0.png'});
  for(const [q,id] of [['كميل','u:kumayl'],['الندبه','u:nudba'],['ندبة','u:nudba'],['دعاء ام داوود','u:umdawud'],['امين الله','u:aminallah'],['أمِينَ اللّٰه','u:aminallah'],['الجامعة','u:jamia'],['عهد','u:ahd'],['زيارة الحسين','u:hussain']]){const R=await res(pg,q);ok(R[0]===id||(R.length<6&&R.includes(id)),q+' → '+R.slice(0,4));}
  const every=await pg.evaluate(()=>[...duaIx()].filter(d=>duaFind(rowOf(d.id).t)[0]?.[0].id!==d.id&&!duaFind(rowOf(d.id).t).some(x=>x[0].id===d.id||x[0].raw===d.raw)).map(d=>d.id));ok(!every.length,'every dua is found by its title '+every);
  ok((await res(pg,'زززز')).length===0&&/لم نجد/.test(await pg.textContent('#dL')),'says when nothing is found');
  ok((await res(pg,'<img src=x>')).length===0,'odd input is safe');
  let R=await res(pg,'متى ترانا ونراك');ok(R.join()==='u:nudba','words from the text');ok(await pg.evaluate(()=>norm(document.querySelector('#dL mark').textContent))==='متي ترانا ونراك','shows the words: '+await pg.textContent('#dL mark'));if(D)await pg.screenshot({path:D+'se1.png'});
  await pg.click('#dL .rt');await W(pg,500);const m=await pg.locator('#rdB mark').boundingBox();ok(m&&m.y>80&&m.y<600,'opens at the words '+(m&&m.y));if(D)await pg.screenshot({path:D+'se2.png'});
  await pg.goBack();await W(pg,400);ok(await pg.inputValue('#dQ')==='متى ترانا ونراك'&&await pg.locator('#dL [data-r]').count()===1,'search kept after closing');
  await pg.click('#dX');await W(pg,100);ok(await pg.locator('#dL h3').count()>=4,'clear brings the list back');
  await pg.evaluate(()=>scrollTo(0,900));await W(pg,200);const q=await pg.locator('#dQ').boundingBox();ok(q.y>=0&&q.y<30,'box stays on top '+q.y);
  ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'fits the width');
  await pg.evaluate(()=>scrollTo(0,0));await pg.locator('#dL input').first().click();await W(pg,300);ok(await pg.evaluate(()=>Object.keys(st.done).length)===1&&await pg.locator('#dL li.dn').count()===1,"today's dua can be ticked here");E.push(...errs);await b.close();}
 if(!part||part==='months')for(const [t,q,id] of [['2027-01-15T10:00:00','شعبانيه','u:munajat'],['2027-02-27T19:00:00','ابو حمزة','u:hamza'],['2027-02-27T19:00:00','الافتتاح','u:iftitah'],['2027-02-27T19:00:00','كن لوليك','u:kun']]){const {b,pg,errs}=await open(t,{dark:true});await pg.click('#tabs [data-v=duas]');const h=await pg.textContent('#dL h3');const R=await res(pg,q);ok(R.includes(id),h+' '+q+' → '+R.slice(0,4));if(D)await pg.screenshot({path:D+'se3.png'});E.push(...errs);await b.close();}
 if(!part||part==='all')for(const [m,t] of [['r','2026-12-29T10:00:00'],['s','2027-01-15T10:00:00'],['m','2027-02-15T10:00:00']]){const {b,pg,errs}=await open(t);await pg.click('#tabs [data-v=duas]');const n0=await pg.locator('#dL [data-r]').count();
  const ms=await pg.evaluate(()=>{const a=performance.now();duaFind('كميل');return performance.now()-a;});ok(ms<400,m+' first search is quick: '+Math.round(ms)+' ms');
  for(const [q,k,o] of [['الافتتاح','iftitah','m'],['ابو حمزة','hamza','m'],['المناجاة الشعبانية','munajat','s'],['ام داود','umdawud','r'],['يا من ارجوه','arjuhu','r']]){const R=await res(pg,q),w=o===m?'u:'+k:'u:'+o+'.'+k;ok(R[0]===w,m+' '+q+' → '+R.slice(0,3));
   if(o!==m){const l=await pg.textContent('#dL li .core');ok(l==={r:'رجب',s:'شعبان',m:'رمضان'}[o],'labelled '+l);if(D&&m==='r'&&k==='iftitah')await pg.screenshot({path:D+'se4.png'});await pg.click('#dL .rt');await W(pg,250);const x=await pg.textContent('#rdB');ok(x.length>150&&/المصدر/.test(x)&&!/undefined/.test(x),'opens: '+await pg.textContent('#rdB .srcs'));await pg.goBack();await W(pg,250);}}
  const bad=await pg.evaluate(()=>duaIx().filter(d=>{const r=rowOf(d.id);return !r.t||(r.it.dua&&d.raw.length<20)||/undefined/.test(srcOf(d.id)+r.t+r.s)||!duaFind(r.t).some(x=>x[0].id===d.id||x[0].raw===d.raw);}).map(d=>d.id));ok(!bad.length,'all '+await pg.evaluate(()=>duaIx().length)+' duas are found '+bad);
  if(m!=='r')ok((await res(pg,'زيارة النبي')).includes('l:1'),'book pages of Rajab too');
  await res(pg,'');ok(await pg.locator('#dL [data-r]').count()===n0,'the page itself is unchanged');E.push(...errs);await b.close();}
 if(!part||part==='months'){const {b,pg,errs}=await open('2026-12-01T10:00:00');await pg.click('#tabs [data-v=duas]');ok(!/أدعية اليوم|هذه الليلة/.test(await pg.textContent('#dL')),'before the month: no today section');E.push(...errs);await b.close();}
 done(E);})();
