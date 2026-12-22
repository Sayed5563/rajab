// Every section opens without errors on key dates (dates run in parallel)
const {open,ok,done}=require('./_h');
(async()=>{const R=await Promise.all(['2026-12-11T15:00:00','2026-12-18T10:30:00','2026-12-26T13:00:00','2027-01-07T20:00:00','2027-02-01T10:00:00'].map(async t=>{
 const {b,pg,errs}=await open(t);const wide=[];
 for(const v of ['today','month','duas','more','big','count','missed','pages','daily','hide','help']){await pg.evaluate(v=>show(v),v);await pg.waitForTimeout(60);
  if(await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth))wide.push(v);if((await pg.$eval('#v-'+v,e=>e.innerText.trim())).length<20)wide.push(v+' empty');}
 await b.close();return [t,errs,wide];}));
 R.forEach(([t,,w])=>ok(!w.length,t+' all sections open, no sideways scroll '+w));done(R.flatMap(r=>r[1]));})();
