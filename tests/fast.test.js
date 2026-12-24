// صفحة الكتاب تظهر فوراً: مجهّزة مسبقاً، أو الصورة المحفوظة أولاً ثم الواضحة
const {open,ok,done}=require('./_h');
(async()=>{const {b,pg,errs}=await open('2026-12-22T09:00:00');
 const id=await pg.evaluate(()=>[...document.querySelectorAll('#v-today [data-r]')].map(x=>x.dataset.r).find(i=>rowOf(i).pages.book));
 await pg.evaluate(id=>rdOpen(id),id);
 await pg.waitForFunction(()=>pgHit('m'+RD.book,rdW()),null,{timeout:20000}); ok(true,'page drawn before it is asked for');
 ok(await pg.evaluate(()=>{rdTab('page');return document.querySelector('#rdB img').src.startsWith('blob:');}),'prepared page is set in the same instant');
 await pg.waitForFunction(()=>pgHit('m'+(RD.book+1),rdW()),null,{timeout:20000});
 ok(await pg.evaluate(()=>{rdBook(1);return document.querySelector('#rdB img').src.startsWith('blob:');}),'next page is ready too');
 // تقليب كثير: الذاكرة محدودة ولا صورة مكسورة
 for(let i=0;i<18;i++){await pg.evaluate(()=>rdBook(1));await pg.waitForTimeout(120);}
 await pg.waitForFunction(()=>{const i=document.querySelector('#rdB img');return i.src.startsWith('blob:')&&i.complete&&i.naturalWidth>0;},null,{timeout:20000});
 ok(await pg.evaluate(()=>PG.size<=14),'at most 14 pages kept');
 // إلى العارض الكبير والعودة: لا تُحذف صورة ما زالت معروضة
 await pg.evaluate(()=>pvBook(RD.book)); await pg.waitForFunction(()=>document.getElementById('pvI').naturalWidth>0,null,{timeout:20000});
 for(let i=0;i<8;i++){await pg.evaluate(()=>pvGo(1));await pg.waitForTimeout(100);}
 await pg.evaluate(()=>pvClose()); await pg.evaluate(()=>{rdTab('text');rdTab('page');});
 await pg.waitForFunction(()=>{const i=document.querySelector('#rdB img');return i.src.startsWith('blob:')&&i.complete&&i.naturalWidth>0;},null,{timeout:20000});
 ok(true,'page still fine after the big viewer');
 await b.close(); done(errs);})();
