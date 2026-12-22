// Shared helpers for the Playwright test scripts (run: node tests/<name>.test.js, server on :8765)
const {chromium,devices}=require('playwright');
const URL='http://localhost:8765/index.html';
async function open(time,{dark=false,block=null,fresh=false,device='Pixel 7'}={}){const b=await chromium.launch();const ctx=await b.newContext({...devices[device]});if(!fresh)await ctx.addInitScript(()=>{const k='rajab1448_v1',o=JSON.parse(localStorage.getItem(k)||'{}');o.setup=1;localStorage.setItem(k,JSON.stringify(o));});const pg=await ctx.newPage();pg.setDefaultTimeout(6000);if(block)await pg.route(block,r=>r.abort());const errs=[];
  pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))errs.push(m.text());});
  await pg.clock.setFixedTime(new Date(time));await pg.goto(URL);if(dark)await pg.evaluate(()=>{st.dark=true;save();applyPrefs();});await pg.waitForTimeout(250);return {b,pg,errs};}
let fails=0;function ok(c,msg){if(c)console.log('  ok  '+msg);else{fails++;console.log('  FAIL '+msg);}}
function done(errs){ok(errs.length===0,'no page errors '+JSON.stringify(errs));console.log(fails?`FAIL (${fails})`:'PASS');process.exit(fails?1:0);}
module.exports={open,ok,done};
