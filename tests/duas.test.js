// The weekly duas open complete, from their first words to their last
const {open,ok,done}=require('./_h');
const bare=t=>t.replace(/[\u064b-\u0652\u0670]/g,'').replace(/[أإآ]/g,'ا');
(async()=>{const {b,pg,errs}=await open('2026-12-22T10:00:00');
 await pg.click('#tabs [data-v=duas]');
 if(process.env.SHOT)await pg.screenshot({path:process.env.SHOT+'q0.png'});
 for(const [k,n,parts] of [['ahd',330,['رب النور العظيم','ظهر الفساد في البر','ونراه قريبا','يا صاحب الزمان']],
  ['kumayl',1280,['برحمتك التي وسعت كل شيء','افمن كان مومنا','يا سريع الرضا','تسليما كثيرا']],
  ['nudba',1500,['الحمد لله رب العالمين','انما يريد الله ليذهب','الا المودة في القربى','ما سالتكم من اجر','اين بقية الله','متى ترانا ونراك','يا ارحم الراحمين']],
  ['jamia',1300,['السلام عليكم يا اهل بيت النبوة','عصمكم الله من الزلل','فالراغب عنكم مارق','ربنا لا تزغ قلوبنا','ونعم الوكيل']]]){
  await pg.click(`[data-r="u:${k}"] .rt`);await pg.waitForTimeout(250);
  const raw=await pg.$eval('#rd .dua',e=>e.innerText),t=bare(raw).replace(/ؤ/g,'و').replace(/\s+/g,' ');
  let at=-1;const miss=parts.filter(p=>{const i=t.indexOf(p,at+1);if(i<0)return true;at=i;return false;});
  ok(!miss.length,k+' has its parts in order '+miss);ok(t.split(' ').length>=n,k+' words: '+t.split(' ').length);
  ok(!/[A-Za-z{}\\]|undefined/.test(raw),k+' has no stray characters');
  ok(!(await pg.isVisible('#rdS'))&&!(await pg.isVisible('#rdOk')),k+' shows no book tab and no tick');
  ok(await pg.$eval('#rdB',e=>e.scrollWidth<=e.clientWidth+1),k+' fits the width');
  if(process.env.SHOT){await pg.screenshot({path:process.env.SHOT+k+'1.png'});await pg.$eval('#rdB',e=>e.scrollTop=e.scrollHeight);await pg.screenshot({path:process.env.SHOT+k+'2.png'});}
  await pg.goBack();await pg.waitForTimeout(150);}
 await b.close();done(errs);})();
