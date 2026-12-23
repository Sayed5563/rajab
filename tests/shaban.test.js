// شهر شعبان: متى يبدأ، أعماله ومصادرها، وفصل علاماته عن رجب
const {open,ok,done}=require('./_h.js');
const h1=pg=>pg.textContent('#v-today h1');
const re=async(pg,f,a)=>{await Promise.all([pg.waitForNavigation(),pg.evaluate(f,a)]);await pg.waitForTimeout(250);};
(async()=>{let E=[];
  /* متى يظهر شعبان */
  for(const [t,h] of [['2027-01-09T12:00:00','٢٩ رجب'],['2027-01-10T10:00:00','٣٠ رجب'],['2027-01-10T18:00:00','ليلة ١ شعبان'],['2027-01-11T03:00:00','ليلة ١ شعبان'],['2027-01-11T07:00:00','١ شعبان'],['2027-01-25T12:00:00','١٥ شعبان'],['2027-02-09T10:00:00','٣٠ شعبان'],['2027-02-20T10:00:00','١١ رمضان']]){
    const {b,pg,errs}=await open(t);const x=(await h1(pg)).trim();ok(x===h,`${t} -> ${x}`);E.push(...errs);await b.close();}
  /* سؤال الهلال مساء ٢٩ */
  {const {b,pg,errs}=await open('2027-01-09T18:30:00');
    ok(/ليلة ٣٠ رجب/.test(await h1(pg)),'night 30 until crescent is confirmed');
    await re(pg,()=>[...document.querySelectorAll('#v-today button')].find(x=>/ثبت الهلال/.test(x.textContent)).click());
    ok(/ليلة ١ شعبان/.test(await h1(pg)),'confirming the crescent starts Shaban');
    ok(await pg.evaluate(()=>fmt(dateOf(1)))==='الأحد ١٠ يناير','day 1 is 10 Jan');
    await re(pg,()=>[...document.querySelectorAll('#v-today button')].find(x=>/لم يثبت/.test(x.textContent)).click());
    ok(/ليلة ٣٠ رجب/.test(await h1(pg)),'and it can be undone');E.push(...errs);await b.close();}
  /* التصفح المسبق لا يلمس رجب */
  {const {b,pg,errs}=await open('2026-12-23T12:00:00');
    await pg.evaluate(()=>{setDone('d3-0',true);setDone('c12-0',true);setHide('c5',false);show('more');});
    ok(/شهر شعبان/.test(await pg.textContent('#v-more')),'More has Shaban');
    await re(pg,()=>monGo('s'));
    ok(/ليلة ١ شعبان/.test(await h1(pg)),'preview opens');
    ok(/ارجع إلى رجب/.test(await pg.textContent('#v-today')),'way back is visible');
    ok(await pg.evaluate(()=>!st.done['d3-0']&&!Object.keys(st.hide).length),'Rajab marks do not leak');
    await pg.evaluate(()=>{setDone('d3-0',true);setDone('n5-0',true);fsz(1);setHide('c4',false);});
    await re(pg,()=>monGo('r'));
    ok(await pg.evaluate(()=>st.done['c12-0']===1&&!st.done['n5-0']&&st.hide.c5===1&&!st.hide.c4&&st.fs===1.1),'Rajab intact, font shared');
    await pg.evaluate(()=>{show('help');document.getElementById('exp').click();});
    const T=await pg.inputValue('#expT');ok(JSON.parse(T).sh.done['n5-0']===1&&JSON.parse(T).done['c12-0']===1,'export has both months');
    await pg.evaluate(()=>{localStorage.removeItem('shaban1448_v1');});
    await pg.evaluate(t=>{document.getElementById('imp').click();document.getElementById('impT').value=t;document.getElementById('impGo').click();},T);
    ok(await pg.evaluate(()=>JSON.parse(localStorage.getItem('shaban1448_v1')).done['n5-0']===1&&!('sh' in st)),'import restores both');
    E.push(...errs);await b.close();}
  /* المحتوى */
  {const {b,pg,errs}=await open('2027-01-14T12:30:00');/* الخميس ٤ شعبان */
    ok((await h1(pg)).trim()==='٤ شعبان','Thursday is 4 Shaban');
    const t=await pg.textContent('#v-today');
    for(const w of ['صلاة الخميس','المناجاة الشعبانية','شجرة النبوة','الصوم'])ok(t.includes(w),'today shows '+w);
    const all=await pg.evaluate(()=>{const o=[];for(let n=1;n<=30;n++){keysOf(n).forEach(k=>o.push(['k:'+k]));dailyZ(n).forEach(z=>o.push([`z:${n}:${z.k}`]));}Object.keys(BIG).forEach(b=>o.push(['b:'+b]));Object.keys(DUAS).forEach(b=>o.push(['u:'+b]));return o.map(([i])=>[i,srcOf(i),rowOf(i).pages.book||rowOf(i).pages.img]);});
    ok(all.length>200&&all.every(x=>x[1]&&!/كتيّب|مناهل/.test(x[1])),'every deed names its book '+JSON.stringify(all.filter(x=>!x[1]||/كتيّب|مناهل/.test(x[1])).slice(0,5)));
    ok(all.every(x=>!x[2]),'no Rajab book pages '+JSON.stringify(all.filter(x=>x[2]).slice(0,5)));
    const D=k=>pg.evaluate(k=>keyItem(k).it.d,k);
    ok(/أربعون ركعة/.test(await D('n4-0'))&&/ركعتان/.test(await D('n5-0'))&&/٥٠٠/.test(await D('n5-0'))&&/ثلاثون ركعة/.test(await D('n23-0')),'night prayers');
    const txt=await pg.evaluate(()=>{const o=[];for(const v of ['today','month','duas','more','big','count','missed','hide','help']){show(v);if(/رجب/.test($('v-'+v).textContent.replace(/شهر رجب|أعمال رجب|ارجع إلى رجب/g,'')))o.push(v);}return o;});
    ok(!txt.length,'no stray Rajab wording '+txt);
    await pg.evaluate(()=>{show('today');rdOpen('z:4:i70');for(let i=0;i<70;i++)fscAdd(1);});
    ok(await pg.evaluate(()=>st.done['c4-2']===1),'counter ticks istighfar');
    await pg.evaluate(()=>{rdCloseNow();zDone(4,'th');zDone(4,'f100');});
    ok(await pg.evaluate(()=>st.done['c4-5']===1&&st.done['f4-1']===1&&st.cnt.tahlil===34),'other counters tick');
    ok(await pg.evaluate(()=>{const n=lastFri();return dateOf(n).getDay()===5&&n+7>29&&keysOf(n).includes(`rt${n}-0`);}),'last Friday');
    E.push(...errs);await b.close();}
  /* ليلة النصف */
  {const {b,pg,errs}=await open('2027-01-24T19:00:00');
    ok((await h1(pg)).trim()==='ليلة ١٥ شعبان','mid-Shaban night');
    const t=await pg.textContent('#v-today');for(const w of ['ولادة الإمام المهدي','دعاء كميل','مئة ركعة','زيارة الإمام الحسين','بعد صلاة العشاء'])ok(t.includes(w),'night 15 shows '+w);
    await pg.evaluate(()=>rdOpen('k:n15-1'));const r=await pg.textContent('#rdB');
    ok(/يا رَبّ/.test(r)&&/الكافرون/.test(r)&&/المراقبات، ص/.test(r),'after-isha prayer steps');
    await pg.click('#rdB input[data-k="s-nisf2-1"]');ok(await pg.evaluate(()=>st.done['s-nisf2-1']===1),'step ticks');
    for(let n=1;n<=30;n++)await pg.evaluate(n=>keysOf(n).forEach(k=>{RD=null;rdOpen('k:'+k);}),n);
    ok(!(await pg.textContent('#rdB')).includes('undefined'),'all deed pages open');
    E.push(...errs);await b.close();}
  /* مستخدم جديد في شعبان، وبلا shaban.js */
  {const {b,pg,errs}=await open('2027-01-20T12:00:00',{fresh:true});await pg.evaluate(()=>{if($('ins').classList.contains('on'))insCloseNow();});
    ok(/أول يوم من شعبان/.test(await pg.textContent('#ob')),'first-run asks about Shaban');
    await pg.click('#ob .oc >> nth=0');for(let i=0;i<3;i++)await pg.click('#obN');await pg.waitForTimeout(200);
    ok((await h1(pg)).trim()==='١١ شعبان','start 10 Jan -> 11 Shaban');E.push(...errs);await b.close();}
  {const {b,pg}=await open('2027-01-20T12:00:00',{block:'**/shaban.js'});ok(/رجب/.test(await h1(pg)),'still opens if shaban.js is missing');await b.close();}
  /* خطأ قديم: إخفاء الأعمال مع بداية ١١ ديسمبر */
  {const {b,pg,errs}=await open('2026-12-23T12:00:00');await pg.evaluate(()=>{setStart('2026-12-11');save();show('hide');});
    ok(/الجمعة/.test(await pg.textContent('#v-hide')),'hide page opens with an 11 Dec start');E.push(...errs);await b.close();}
  done(E);})();
