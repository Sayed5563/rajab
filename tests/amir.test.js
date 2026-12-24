// زيارة أمير المؤمنين (أمين الله) لا تعرض ص ٤٤، فهي زيارة الإمام الحسين
const {open,ok,done}=require('./_h');
(async()=>{const {b,pg,errs}=await open('2026-12-24T14:00:00');
 for(const id of ['k:d13-2','u:aminallah']){
  await pg.evaluate(id=>{rdOpen(id);rdTab('page');},id);
  const r=await pg.evaluate(()=>[...document.querySelectorAll('#rdB img[data-p]')].map(i=>i.dataset.p).join());
  ok(r==='23,24',id+' shows only booklet pages 23,24 ('+r+')');}
 await pg.waitForFunction(()=>[...document.querySelectorAll('#rdB img')].every(i=>i.naturalWidth>0),null,{timeout:15000});await pg.waitForTimeout(500);
 await pg.screenshot({path:'/tmp/claude-0/s/748683000675/scratchpad/shots/amir.png'});
 ok(await pg.evaluate(()=>rowOf('u:hussain').pages.book)===44,'ziyarat al-Husayn keeps page 44');
 await b.close();done(errs);})();
