const {open,ok,done}=require('./_h');
const S='/tmp/claude-0/s/748683000675/scratchpad/';
const txt=(pg,s)=>pg.$eval(s,e=>e.innerText.trim());
const ids=pg=>pg.$$eval('#v-today [data-r]',x=>x.map(e=>e.dataset.r));
// parts run separately: node tests/moon.test.js main|state|times|rows (no argument = all)
const P=process.argv[2],on=x=>!P||P===x;
(async()=>{let all=[],b,pg,errs;
 if(on('main')){
 // morning of day 11
 ({b,pg,errs}=await open('2026-12-22T10:00:00')); await pg.waitForTimeout(300);
 ok(/١١ رجب/.test(await txt(pg,'#v-today h1')),'day 11 shown');
 ok(/ولادة أمير المؤمنين[\s\S]*بعد غد/.test(await txt(pg,'.occ')),'next occasion: '+(await txt(pg,'.occ')).replace(/\s+/g,' '));
 let I=await ids(pg); ok(I[0]==='z:11:i70a','first row is morning istighfar'); ok(!I.includes('k:c11-1')&&!I.includes('k:n11-0'),'no night deeds in the day list');
 ok(new Set(I).size===I.length,'no repeated rows');
 ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'no sideways scroll');
 await pg.screenshot({path:S+'m1.png'});
 // reader
 await pg.evaluate(()=>document.querySelector('[data-r="k:c11-5"]').scrollIntoView({block:'center'})); const y0=await pg.evaluate(()=>scrollY);
 await pg.click('[data-r="k:c11-5"] .rt'); await pg.waitForTimeout(300);
 ok(await pg.isVisible('#rd .dua')&&/حَوائِجَ/.test(await txt(pg,'#rd .dua')),'deed opens its own page with the text');
 await pg.screenshot({path:S+'m2.png'});
 await pg.click('#rdS [data-t=page]'); await pg.waitForFunction(()=>document.querySelector('#rdB img').naturalWidth>600,null,{timeout:15000});
 ok(/٢٧/.test(await txt(pg,'#rdB figcaption')),'book page 27 inside the deed page'); await pg.screenshot({path:S+'m3.png'});
 await pg.click('#rdB img'); ok(await pg.isVisible('#pv'),'tap opens zoom viewer'); await pg.waitForTimeout(400);
 await pg.goBack(); await pg.waitForTimeout(150); ok(!(await pg.isVisible('#pv'))&&await pg.isVisible('#rd'),'back closes zoom, deed page stays');
 await pg.click('#rdOk'); ok(await pg.evaluate(()=>st.done['c11-5']===1),'أتممت saves c11-5'); ok(/تراجع/.test(await txt(pg,'#rdOk')),'button offers undo');
 const nx=await txt(pg,'#rdN span'); await pg.click('#rdN'); ok((await txt(pg,'#rdT'))===nx,'next deed: '+nx);
 await pg.goBack(); await pg.waitForTimeout(200); ok(!(await pg.isVisible('#rd')),'back closes the deed page'); ok(Math.abs(await pg.evaluate(()=>scrollY)-y0)<3,'list is where it was');
 ok(!(await pg.isVisible('[data-r="k:c11-5"]')),'finished row folded'); await pg.click('details.fin summary'); ok(await pg.isVisible('[data-r="k:c11-5"]'),'fold shows it');
 // fasting links + tick from the list
 await pg.evaluate(()=>scrollTo(0,0)); await pg.click('[data-r="k:c11-0"] input'); await pg.waitForTimeout(350); ok(await pg.evaluate(()=>!!st.done['c11-0']),'tick from list'); ok(await pg.$eval('details.fin',d=>d.open),'open fold stays open');
 // counter
 await pg.click('[data-r="z:11:i70a"] .rt'); for(let k=0;k<5;k++)await pg.click('#fN'); ok((await txt(pg,'#fN'))==='٥','moon counts 5'); await pg.waitForTimeout(500); await pg.evaluate(()=>{for(let k=0;k<30;k++)fscAdd(1)}); await pg.screenshot({path:S+'m4.png'});
 await pg.click('text=تراجع >> visible=true'); ok(await pg.evaluate(()=>st.cnt.d11_i70a===34),'undo one');
 await pg.click('#rdOk'); ok(await pg.evaluate(()=>st.cnt.d11_i70a===70&&!st.done['c11-2']),'أتممت fills the counter'); await pg.goBack(); await pg.waitForTimeout(150);
 await pg.evaluate(()=>zDone(11,'i70b')); ok(await pg.evaluate(()=>st.done['c11-2']===1),'both 70s tick the parent deed');
 // night switch
 await pg.evaluate(()=>scrollTo(0,0)); await pg.click('text=أعمال الليلة >> visible=true'); ok(/ليلة ١٢ رجب/.test(await txt(pg,'#v-today h1')),'night switch goes to the coming night'); await pg.screenshot({path:S+'m5.png'});
 await pg.click('text=أعمال النهار >> visible=true'); ok(/^١١ رجب/.test(await txt(pg,'#v-today h1')),'and back');
 await pg.click('.strip button:nth-child(13)'); ok(/^١٣ رجب/.test(await txt(pg,'#v-today h1')),'strip opens day 13'); await pg.click('.now0'); ok(/^١١/.test(await txt(pg,'#v-today h1')),'return to now');
 // month
 await pg.click('#tabs [data-v=month]'); await pg.waitForTimeout(150); await pg.screenshot({path:S+'m6.png',fullPage:true});
 const m=await pg.textContent('#v-month'); ok(/شهادة الإمام علي الهادي/.test(m)&&/شهادة الإمام موسى الكاظم/.test(m)&&/وفاة السيدة زينب/.test(m),'occasions listed'); ok(!/مولد الإمام الهادي/.test(await pg.content()),'wrong day-3 label gone');
 // duas, major deeds
 await pg.click('#tabs [data-v=duas]'); await pg.click('[data-r="u:arjuhu"] .rt'); ok(await pg.isVisible('#rd .dua'),'dua opens'); ok(!(await pg.isVisible('#rdOk')),'no tick for a plain dua'); await pg.goBack(); await pg.waitForTimeout(150);
 await pg.click('[data-r="l:0"] .rt'); ok(await pg.isVisible('#rdB img'),'book-only text opens on the page'); await pg.goBack(); await pg.waitForTimeout(150);
 await pg.click('#tabs [data-v=more]'); await pg.screenshot({path:S+'m7.png'}); await pg.click('text=الأعمال الكبرى'); await pg.click('[data-r="b:umdawud"] .rt');
 await pg.locator('#rd input[data-k="s-umdawud-3"]').click(); await pg.waitForTimeout(100); ok(await pg.isChecked('#rd input[data-k="s-umdawud-3"]'),'steps tick inside the page'); await pg.screenshot({path:S+'m8.png'});
 await pg.locator('#rd .go').first().click(); await pg.waitForTimeout(100); await pg.click('#fN'); await pg.goBack(); await pg.waitForTimeout(150); ok(await pg.isVisible('#rd')&&await pg.evaluate(()=>st.cnt['s-umdawud-7']===1),'step counter returns to the steps');
 all.push(...errs);await b.close();
 }
 if(on('state')){
 // old progress: parent ticked without counts
 ({b,pg,errs}=await open('2026-12-22T10:00:00')); await pg.evaluate(()=>{st.done['c11-2']=1;save();}); await pg.reload(); await pg.waitForTimeout(200);
 ok(await pg.$eval('[data-r="z:11:i70a"]',e=>e.classList.contains('dn')),'old tick shows counters as done'); await pg.evaluate(()=>setCnt(11,'is',1)); ok(await pg.evaluate(()=>!!st.done['c11-2']),'counting something else keeps it'); all.push(...errs);await b.close();
 // fasting linked on day 13
 ({b,pg,errs}=await open('2026-12-24T10:00:00')); await pg.click('[data-r="k:c13-0"] input'); await pg.waitForTimeout(350); ok(await pg.evaluate(()=>st.done['d13-0']&&st.done['s-umdawud-0']),'fasting ticks linked'); ok(/اليوم/.test(await txt(pg,'.occ.big .wh')),'occasion today'); all.push(...errs);await b.close();
 }
 if(on('times')){
 for(const [t,h] of [['2026-12-22T18:00:00','ليلة ١٢ رجب'],['2026-12-23T03:00:00','ليلة ١٢ رجب'],['2026-12-23T06:10:00','١٢ رجب'],['2026-12-11T20:00:00','ليلة ١ رجب'],['2026-12-05T10:00:00','ليلة ١ رجب'],['2027-01-10T10:00:00','٣٠ رجب'],['2027-01-10T20:00:00','ليلة ١ شعبان'],['2027-01-15T10:00:00','٥ شعبان']]){
  ({b,pg,errs}=await open(t)); ok((await txt(pg,'#v-today h1'))===h,t+' → '+await txt(pg,'#v-today h1')); await pg.click('text=أعمال النهار >> visible=true'); await pg.click('text=أعمال الليلة >> visible=true'); all.push(...errs); await b.close();}
 }
 if(on('rows')){
 // every row on every day opens
 ({b,pg,errs}=await open('2026-12-26T13:00:00',{dark:true})); const bad=await pg.evaluate(()=>{const B=[];for(let n=1;n<=30;n++)for(const h of ['day','night'])for(const [,L] of groupsOf(n,h))for(const id of L){try{const r=rowOf(id);if(!r||!r.t)throw 1;rdOpen(id);if(!$('rdB').children.length)throw 2;rdCloseNow();history.replaceState({v:'today'},'');}catch(e){B.push(id+' '+e)}}return B;}); ok(!bad.length,'every row of all 30 days opens '+bad.slice(0,5));
 await pg.evaluate(()=>{SEL=null;applyPrefs();renderToday();scrollTo(0,0)}); await pg.screenshot({path:S+'m9.png'}); await pg.click('#v-today .rt'); await pg.waitForTimeout(300); await pg.screenshot({path:S+'m10.png'}); all.push(...errs);await b.close();
 }
 done(all);})();
