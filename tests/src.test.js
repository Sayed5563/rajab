// مصدر كل عمل + تصحيح أعداد الركعات (رجب)
const {open,ok,done}=require('./_h.js');
(async()=>{const {b,pg,errs}=await open('2026-12-23T12:00:00');
  const d=k=>pg.evaluate(k=>keyItem(k).it.d,k);
  ok(/ست ركعات/.test(await d('n5-0')),'night 5 is six rakahs');
  ok(/^ركعتان/.test(await d('n12-0')),'night 12 is two rakahs');
  ok(/والثانية الحمد، ألم نشرح، التوحيد، الفلق، الناس/.test(await d('n1-4')),'night 1 second rakah has tawhid');
  ok(/الكافرون مرة، التوحيد ٣/.test(await d('n1-6')),'ten rakahs: kafirun once');
  const miss=await pg.evaluate(()=>{const o=[];for(let n=1;n<=30;n++)keysOf(n).forEach(k=>{if(!srcOf(k))o.push(k);});return o;});
  ok(miss.length===0,'every deed has a source '+miss.slice(0,12));
  await pg.evaluate(()=>{SEL={n:5,h:'night'};renderToday();rdOpen('k:n5-0');});
  const t=await pg.textContent('#rdB');ok(/المصدر/.test(t)&&/إقبال الأعمال، ص ١٥٠/.test(t),'deed page shows its source');
  await pg.evaluate(()=>{rdCloseNow();rdOpen('z:5:is');});
  ok(/المراقبات، ص ١٠١/.test(await pg.textContent('#fS')),'counter shows its source');
  ok(await pg.evaluate(()=>$('fz').offsetWidth>=innerWidth-2),'counter keeps full width');
  await b.close();done(errs);})();
