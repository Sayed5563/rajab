// First-run questions, and ticks keeping their real date when the month start changes
const {open,ok,done}=require('./_h');const SHOT=process.env.SHOT,T='2026-12-22T10:00:00';
const on=pg=>pg.isVisible('#ob'),shot=(pg,n)=>SHOT?pg.screenshot({path:SHOT+n+'.png'}):0;
(async()=>{const E=[];
 let {b,pg,errs}=await open(T,{fresh:true});
 ok(await on(pg),'asks on first open');ok(await pg.isDisabled('#obN'),'no day chosen for the visitor');
 const t=await pg.innerText('#ob');ok(/الجمعة ١١ ديسمبر\s+اليوم ١٢ رجب/.test(t)&&/السبت ١٢ ديسمبر\s+اليوم ١١ رجب/.test(t),'both days with today\'s Rajab date');
 await pg.click('.oc:nth-of-type(1)');await shot(pg,'s1');await pg.click('#obN');
 for(let i=0;i<3;i++)await pg.click('[aria-label="قبل ٥ دقائق"]');ok(/٤:٤٥\s*مساءً/.test(await pg.innerText('.obt b')),'maghrib steps');await shot(pg,'s2');
 await pg.click('#obN');await pg.click('.obz >> text=أكبر');await pg.click('text=داكن');await shot(pg,'s3');await pg.click('text=فاتح');
 await pg.click('text=السابق');ok(/٤:٤٥/.test(await pg.innerText('.obt b')),'back keeps the answer');await pg.click('#obN');await pg.click('#obN');
 ok(!await on(pg)&&await pg.evaluate(()=>st.start==='2026-12-11'&&st.mg==='16:45'&&st.fs===1.1&&todayIndex()===12),'answers saved');
 ok(/غداً$/.test((await pg.innerText('#v-today .occ')).trim()),'occasion follows: tomorrow');
 await pg.reload();await pg.waitForTimeout(200);ok(!await on(pg),'not asked again');
 await pg.evaluate(()=>show('help'));await pg.click('text=أعد أسئلة البداية');ok(await on(pg)&&await pg.$eval('.oc',e=>e.classList.contains('on')),'reopen from settings, current day chosen');
 await pg.goBack();await pg.waitForTimeout(150);ok(!await on(pg)&&await pg.isVisible('#v-help'),'phone back closes it');
 await pg.click('text=أعد أسئلة البداية');await pg.click('text=يوم آخر');await pg.fill('#obD','2026-12-13');await pg.dispatchEvent('#obD','change');await pg.click('#obN');await pg.click('#obN');await pg.click('#obN');await pg.waitForTimeout(150);
 ok(!await on(pg)&&await pg.evaluate(()=>st.start==='2026-12-13'&&sd.value===st.start&&todayIndex()===10&&!document.body.style.overflow),'another day');E.push(...errs);await b.close();
 // an existing user with ticks
 ({b,pg,errs}=await open(T,{fresh:true}));
 await pg.evaluate(()=>{st.done={'c11-4':1,'c11-0':1,'n10-0':1,'w7-0':1,'c1-5':1};st.cnt={'d11_i70a':70,istighfar:200,'s-x-1':3};save();});await pg.reload();await pg.waitForTimeout(200);
 ok(await on(pg)&&await pg.$eval('.oc:nth-of-type(2)',e=>e.classList.contains('on')),'existing user asked once, current day chosen');
 const before=await pg.evaluate(()=>JSON.stringify([st.done,st.cnt]));
 const r=await pg.evaluate(()=>{setStart('2026-12-11');return [st.done,st.cnt];});
 ok(r[0]['c12-4']&&r[0]['c12-0']&&!r[0]['c11-4']&&!r[0]['c11-0']&&r[0]['w8-0'],'daily ticks stay on their real date');ok(r[0]['n10-0']===1,'night 10 prayer stays on night 10');ok(r[1]['d12_i70a']===70&&r[1].istighfar===200&&r[1]['s-x-1']===3,'counters kept');
 const same=await pg.evaluate(b=>{const [d,c]=JSON.parse(b);for(const x of ['2026-12-13','2026-12-10','2026-12-12'])setStart(x);return Object.keys(d).every(k=>st.done[k])&&Object.keys(c).every(k=>st.cnt[k]===c[k]);},before);ok(same,'changing back restores everything');
 E.push(...errs);await b.close();done(E);})();
