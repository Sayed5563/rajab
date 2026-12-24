// أرقام صفحات أعمال رمضان كما روجعت على صفحات الكتاب نفسها
const {open,ok,done}=require('./_h.js');
(async()=>{const {b,pg,errs}=await open('2027-02-27T19:00:00');
  const s=k=>pg.evaluate(k=>srcOf(k),k);
  ok(/إقبال الأعمال، ص ٤٥٠/.test(await s('n19-1')),'night 19 ghusl is on page 450: '+await s('n19-1'));
  ok(/إقبال الأعمال، ص ٤٨٥/.test(await s('n21-1')),'night 21 ghusl stays on 485');
  ok(/إقبال الأعمال، ص ٤٩٩/.test(await s('n23-1')),'night 23 ghusl stays on 499');
  const q=await pg.evaluate(()=>['dan','dakhir','baha','hamza','kun'].map(k=>String(DUAS[k].src.q)));
  ok(q.join('|')==='٣٠٦–٣٠٨|٤٧٥–٤٧٦|٣٤٥–٣٤٦|٣٣٤–٣٤٥|357','duas give their full page range '+q.join('|'));
  await b.close();done(errs);})();
