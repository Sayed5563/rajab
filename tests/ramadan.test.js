// شهر رمضان والعيد: متى يبدأ، الهلال، أعماله ومصادرها، وفصل علاماته
const {open,ok,done}=require('./_h.js');
const h1=async pg=>(await pg.textContent('#v-today h1')).trim();
const re=async(pg,f,a)=>{await Promise.all([pg.waitForNavigation(),pg.evaluate(f,a)]);await pg.waitForTimeout(250);};
const btn=(pg,t)=>re(pg,t=>[...document.querySelectorAll('#v-today button')].find(x=>x.textContent.includes(t)).click(),t);
const T=pg=>pg.textContent('#v-today');
(async()=>{let E=[];
  for(const [t,h] of [['2027-02-09T12:00:00','٣٠ شعبان'],['2027-02-09T18:30:00','ليلة ١ رمضان'],['2027-02-10T10:00:00','١ رمضان'],['2027-02-27T19:00:00','ليلة ١٩ رمضان'],['2027-03-11T12:00:00','٣٠ رمضان'],['2027-03-11T18:30:00','ليلة العيد'],['2027-03-12T05:30:00','ليلة العيد'],['2027-03-12T08:00:00','عيد الفطر'],['2027-03-12T19:00:00','ليلة ٢ شوال'],['2027-03-20T12:00:00','عيد الفطر']]){
    const {b,pg,errs}=await open(t);const x=await h1(pg);ok(x===h,`${t} -> ${x}`);if(t.startsWith('2027-03-20'))ok(/انقضى شهر رمضان/.test(await T(pg)),'after Eid: closing note');E.push(...errs);await b.close();}
  /* هلال رمضان ثم هلال شوال */
  {const {b,pg,errs}=await open('2027-02-08T18:30:00');ok(await h1(pg)==='ليلة ٣٠ شعبان','29 Shaban evening');
    ok(/هل ثبت هلال شهر رمضان/.test(await T(pg)),'asks about the Ramadan crescent');
    await btn(pg,'نعم، ثبت الهلال');ok(await h1(pg)==='ليلة ١ رمضان','confirm starts Ramadan');
    await btn(pg,'لم يثبت');ok(await h1(pg)==='ليلة ٣٠ شعبان','undo');
    ok(await pg.evaluate(()=>!st.start.includes('2027-02')&&CM==='s'),'back in Shaban');E.push(...errs);await b.close();}
  {const {b,pg,errs}=await open('2027-03-10T18:30:00');ok(await h1(pg)==='ليلة ٣٠ رمضان','29 Ramadan evening');
    await pg.evaluate(()=>{setDone('c29-0',true);});
    ok(/هل ثبت هلال شوال/.test(await T(pg)),'asks about the Shawwal crescent');
    await pg.click('#v-today button:has-text("نعم، ثبت الهلال")');ok(await h1(pg)==='ليلة العيد','29-day month: Eid night');
    ok(/من مغرب الأربعاء ١٠ مارس/.test(await T(pg)),'Eid night date');
    ok(await pg.locator('#v-today .strip button').count()===30,'no day 30 in the strip');
    await pg.evaluate(()=>setHalf('day'));ok(await h1(pg)==='٢٩ رمضان','day tab goes to 29');
    await pg.evaluate(()=>setDay(31));ok(/الخميس ١١ مارس/.test(await T(pg)),'Eid day date');
    ok(await pg.evaluate(()=>{show('month');return !document.querySelector('#v-month').textContent.includes('٣٠ رمضان');}),'month has no 30');
    await pg.evaluate(()=>{for(const v of ['count','missed','hide','more','duas','big'])show(v);SEL=null;show('today');});
    await pg.clock.setFixedTime(new Date('2027-03-11T09:00:00'));await pg.reload();await pg.waitForTimeout(250);
    ok(await h1(pg)==='عيد الفطر','next morning is Eid');ok(await pg.evaluate(()=>!groupsOf(31,'day').some(g=>g[0]==='كل يوم'&&g[1].length)),'no fasting on Eid');
    await pg.click('#v-today button:has-text("لم يثبت")');ok(await h1(pg)==='٣٠ رمضان','and can be undone');E.push(...errs);await b.close();}
  /* فصل العلامات والتصدير */
  {const {b,pg,errs}=await open('2026-12-23T12:00:00');await pg.evaluate(()=>{setDone('c12-0',true);show('more');});
    ok(/شهر رمضان/.test(await pg.textContent('#v-more'))&&/شهر شعبان/.test(await pg.textContent('#v-more')),'More lists both months');
    await re(pg,()=>monGo('m'));ok(await h1(pg)==='ليلة ١ رمضان'&&/ارجع إلى رجب/.test(await T(pg)),'preview opens with a way back');
    ok(await pg.evaluate(()=>!st.done['c12-0']),'Rajab marks do not leak');
    await pg.evaluate(()=>{setDone('n19-2',true);setHide('c6',false);});await re(pg,()=>monGo('s'));
    ok(await pg.evaluate(()=>!st.done['n19-2']&&!st.hide.c6&&MN==='شعبان'),'nor Ramadan marks into Shaban');await re(pg,()=>monGo('r'));
    ok(await pg.evaluate(()=>st.done['c12-0']===1&&!st.done['n19-2']),'Rajab intact');
    await pg.evaluate(()=>{show('help');document.getElementById('exp').click();});const X=await pg.inputValue('#expT');
    await pg.evaluate(()=>localStorage.removeItem('ramadan1448_v1'));await pg.evaluate(t=>{document.getElementById('imp').click();document.getElementById('impT').value=t;document.getElementById('impGo').click();},X);
    ok(await pg.evaluate(()=>JSON.parse(localStorage.getItem('ramadan1448_v1')).done['n19-2']===1&&!('rm' in st)),'export and import keep Ramadan');E.push(...errs);await b.close();}
  /* المحتوى */
  {const {b,pg,errs}=await open('2027-02-19T09:00:00');ok(await h1(pg)==='١٠ رمضان','Friday 10 Ramadan');let t=await T(pg);
    for(const w of ['الصوم','دعاء اليوم ١٠','حصّتك من القرآن','الصلوات المروية','دعاء الندبة','السيدة خديجة'])ok(t.includes(w),'day shows '+w);
    await pg.evaluate(()=>setHalf('night'));t=await T(pg);for(const w of ['دعاء الافتتاح','أبي حمزة','الإفطار','السحور','ثلاثون ركعة'.replace('ثلاثون','عشرون')])ok(t.includes(w),'night shows '+w);
    const all=await pg.evaluate(()=>{const o=[];for(let n=1;n<=31;n++){keysOf(n).forEach(k=>o.push('k:'+k));dailyZ(n).forEach(z=>o.push(`z:${n}:${z.k}`));}Object.keys(BIG).forEach(b=>o.push('b:'+b));Object.keys(DUAS).forEach(b=>o.push('u:'+b));return o.map(i=>[i,srcOf(i),rowOf(i).pages.book||rowOf(i).pages.img]);});
    const bad=all.filter(x=>!x[1]||/كتيّب|مناهل/.test(x[1])||x[2]);ok(all.length>500&&!bad.length,`every deed names its book (${all.length}) `+JSON.stringify(bad.slice(0,5)));
    const weird=await pg.evaluate(()=>{const o=[];for(let n=1;n<=31;n++)for(const h of ['day','night']){const L=groupsOf(n,h).flatMap(g=>g[1]);if(!L.length||new Set(L).size!==L.length)o.push([n,h]);L.forEach(id=>{const r=rowOf(id);if(!r)return o.push(id);if(id[0]!=='z'){RD=null;rdOpen(id);const x=$('rdB').textContent;if(/undefined|\bnull\b/.test(x)||x.length<25)o.push(id);}});const K=keysOf(n),S=[...groupsOf(n,'day'),...groupsOf(n,'night')].flatMap(g=>g[1]);K.filter(k=>k[0]!=='f'&&k!==`c${n}-14`&&!S.includes('k:'+k)).forEach(k=>o.push('missing '+k));}rdCloseNow();return o;});
    ok(!weird.length,'all pages open, nothing missing '+JSON.stringify(weird.slice(0,6)));
    const d=await pg.evaluate(()=>[1,15,27,30].map(n=>plain(keyItem(`c${n}-3`).it.d)));ok(new Set(d).size===4&&/صِيامَ الصّائِمينَ|صيامَ الصّائِمينَ/.test(d[0])&&/لَيلَةِ القَدرِ/.test(d[2]),'daily dua changes');
    ok(await pg.evaluate(()=>!groupsOf(24,'night').flatMap(g=>g[1]).includes('k:c24-10')&&/ثلاثون/.test(keyItem('c21-9').it.t)&&/مئة ركعة/.test(keyItem('c23-9').it.d)),'nafila by night');
    const stray=await pg.evaluate(()=>{const o=[];for(const v of ['today','month','duas','big','count','missed','hide','help']){show(v);const x=$('v-'+v).textContent.replace(/ارجع إلى رجب/g,'');if(/رجب/.test(x))o.push(v);}return o;});ok(!stray.length,'no stray Rajab wording '+stray);
    ok(await pg.evaluate(()=>{const n=lastFri();return dateOf(n).getDay()===5&&keysOf(n).includes(`rt${n}-0`);}),'last Friday farewell');
    await pg.evaluate(()=>zDone(10,'sal'));ok(await pg.evaluate(()=>st.done['c10-14']===1),'counter ticks salawat');E.push(...errs);await b.close();}
  /* ليلة القدر */
  {const {b,pg,errs}=await open('2027-03-03T20:00:00');ok(await h1(pg)==='ليلة ٢٣ رمضان','night 23');const t=await T(pg);
    for(const w of ['نشر المصحف','العنكبوت والروم والدخان','اللهمّ كن لوليّك','الاستغفار ٧٠','ليلة القدر'])ok(t.includes(w),'night 23 shows '+w);
    await pg.evaluate(()=>rdOpen('k:n23-3'));const r=await pg.textContent('#rdB');ok(/بِفاطِمَةَ/.test(r)&&/بِالحُجَّةِ/.test(r)&&/المراقبات، ص ٢٤٧؛ إقبال الأعمال، ص ٤٧٤/.test(r),'mushaf steps and source');E.push(...errs);await b.close();}
  /* مستخدم جديد، وبلا الملف */
  {const {b,pg,errs}=await open('2027-02-20T12:00:00',{fresh:true});await pg.evaluate(()=>{if($('ins').classList.contains('on'))insCloseNow();});
    ok(/أول يوم من شهر رمضان/.test(await pg.textContent('#ob')),'first run asks about Ramadan');await pg.click('#ob .oc >> nth=0');for(let i=0;i<3;i++)await pg.click('#obN');await pg.waitForTimeout(200);
    ok(await h1(pg)==='١٣ رمضان','start 8 Feb -> 13');E.push(...errs);await b.close();}
  {const {b,pg}=await open('2027-02-20T12:00:00',{block:'**/ramadan.js'});ok(/شعبان/.test(await h1(pg)),'still opens if ramadan.js is missing');await b.close();}
  done(E);})();
