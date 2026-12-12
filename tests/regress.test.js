const {chromium}=require('playwright');const S='/tmp/claude-0/s/748683000675/scratchpad/';
(async()=>{const b=await chromium.launch();const errs=[];
 for(const c of ['2026-12-11T15:00:00','2026-12-18T10:30:00','2026-12-26T13:00:00','2027-01-07T20:00:00','2027-02-01T10:00:00']){
 const pg=await b.newPage({viewport:{width:390,height:844}});pg.on('pageerror',e=>errs.push(c+' '+e.message));
 await pg.clock.setFixedTime(new Date(c));await pg.goto('http://localhost:8765/index.html');await pg.waitForTimeout(300);
 if(await pg.$('#v-today .cnt:visible')){await pg.click('#v-today .cnt:visible >> nth=0');for(let k=0;k<5;k++)await pg.click('#fz');await pg.click('#fsc >> text=✕ إغلاق');
   console.log(c, await pg.$eval('#v-today .cnt',e=>e.innerText));}
 for(const t of ['جدول الشهر','تفاصيل يوم','أعمال كل يوم','الأدعية','الأعمال الكبرى','الكتاب','العدّادات','ما فاتني','الإعدادات']) await pg.click('nav >> text='+t);
 await pg.mouse.wheel(0,2000);await pg.waitForTimeout(400);console.log('totop',await pg.$eval('#totop',e=>e.className));
 await pg.close();}
 console.log('errs',errs);await b.close();console.log(errs.length?'FAIL':'PASS');process.exit(errs.length?1:0);})();
