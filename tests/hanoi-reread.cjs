// node tests/hanoi-reread.cjs http://127.0.0.1:8000/
// Only synthetic local state. A stub records the Italian sent to speech synthesis.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const guides=require('../hanoi-guides.js');
const root=process.argv[2]||'http://127.0.0.1:8000/';
const tour='#tour-ha-noi-3012',key='italiano-hanoi-tour-20261230-v1';
const review=tour+'/doc-lai';
const facts=guides.temple[0];

function content(){
  const texts=new Set();
  function pair(vi,it){
    assert(it&&it!==vi&&it.length>vi.length*0.75,'Short or missing reading for '+vi);
    assert(!texts.has(it),'Repeated reading');texts.add(it);
    const digits=s=>s.replace(/(\d)\.(?=\d{3}\b)/g,'$1').replace(/\bmille\b/g,'1000');
    for(const n of digits(vi).match(/\b\d{3,5}\b/g)||[])assert(digits(it).includes(n),'Missing number '+n+' in '+it);
  }
  for(const rows of Object.values(guides))for(const p of rows){
    const notes=[p.vi,...p.more||[]];
    assert.equal(p.spoken.length,notes.length,p.title);
    notes.forEach((vi,j)=>pair(vi,p.spoken[j]));
    if(p.extra)pair(p.extra.vi,p.extra.spoken);
    if(p.aside)assert(p.aside.vi&&p.aside.it);
  }
  assert.equal(texts.size,71);
  for(const [j,terms] of [['Hạ Mã','Tứ trụ','scendere da cavallo','nghê','fenici'],
    ['Văn Miếu Môn','tre passaggi','otto falde','Lê','Nguyễn','Novecento'],
    ['1070','Confucio','1076','esami']].entries()){
    for(const word of terms)assert(facts.spoken[j].includes(word),word);
  }
}
async function run(){
  content();
  const browser=await chromium.launch({
    executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    proxy:process.env.PLAYWRIGHT_TEST_PROXY?{server:process.env.PLAYWRIGHT_TEST_PROXY}:undefined
  });
  try{
    for(const width of [390,1280]){
      const ctx=await browser.newContext({viewport:{width,height:844},timezoneId:'America/Los_Angeles'});
      const page=await ctx.newPage(),errors=[];
      page.setDefaultTimeout(20000);
      page.on('pageerror',err=>errors.push(err.message));
      page.on('request',req=>{if(req.url().includes('generativelanguage.googleapis.com'))errors.push('Unexpected AI request');});
      const day=page.locator('.hn-day'),body=page.locator('.hn-review'),quick=page.locator('main .hn-quick:visible');
      const state=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
      const open=async(target,selector)=>{
        await page.goto(root+target);await page.locator(selector).waitFor();
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow on '+target);
      };
      const setDate=d=>page.clock.setFixedTime(new Date('2026-12-'+d+'T17:15:00Z'));
      // 00:15 on 16 Dec in Hanoi, still 15 Dec in the browser timezone.
      await setDate(15);
      await open('#studio','.hn-banner');
      for(const action of ['.hn-transfer-link','.hn-review-link']){
        const pos=await quick.locator(action).boundingBox();
        assert(pos&&pos.y+pos.height<844,'Shortcut below first screen');
      }
      await page.evaluate(k=>localStorage.setItem(k,JSON.stringify({
        literature:{note:'keep',longStops:{temple:{ms:904000,done:true}}},
        calendar:{14:{note:'saved',recall:{0:'Scrivo qui.'}}},study:{temple:{done:{0:true}}}
      })),key);
      await open(tour+'/lich/14/y-1','.hn-learn[data-step="y-1"]');
      const pairs=day.locator('.hn-pair');
      assert.equal(await pairs.count(),3);
      assert.deepEqual(await pairs.locator('[lang=vi]').allTextContents(),[facts.vi,...facts.more]);
      assert.deepEqual(await pairs.locator('.hn-spoken[lang=it]').allTextContents(),facts.spoken);
      const refs=day.locator('.hn-learn>.hn-refs');
      assert.equal(await day.locator('a[href^="https:"]:visible').count(),0);
      assert(await refs.evaluate(n=>n.previousElementSibling.classList.contains('hn-turn')));
      await refs.locator('summary').click();
      assert.equal(await refs.locator('a:visible').count(),facts.sources.length);
      await refs.locator('summary').click();
      await page.evaluate(()=>{window.spoken=[];window.say=t=>window.spoken.push(t);});
      for(const pair of await pairs.all()){
        await pair.getByText('Nghe mẫu',{exact:true}).click();
        await pair.getByText('Che tiếng Ý',{exact:true}).click();
        assert(await pair.locator('.hn-spoken').isHidden());
        assert(await pair.locator('[lang=vi]').isVisible());
        await pair.getByText('Xem tiếng Ý',{exact:true}).click();
        assert(await pair.locator('.hn-spoken').isVisible());
      }
      assert.deepEqual(await page.evaluate(()=>window.spoken),facts.spoken);
      const before=await state();
      await day.locator('.hn-drill-link').click();
      await body.waitFor();
      assert.equal(await body.locator('option').count(),58);
      await body.locator('.hn-echo summary').click();
      const echo=body.locator('.hn-echo');
      await echo.getByText('Nghe câu này',{exact:true}).click();
      assert.equal(await page.evaluate(()=>window.spoken.at(-1)),facts.spoken[0].split('. ')[0]+'.');
      await echo.getByText('Câu sau →',{exact:true}).click();
      assert.match(await echo.locator('[lang=it]').innerText(),/pilastri/);
      await body.getByText('Che tiếng Ý',{exact:true}).click();assert(await echo.isHidden());
      await body.getByText('Xem tiếng Ý',{exact:true}).click();
      const complete=async()=>{
        for(const txt of facts.spoken){
          assert.equal(await body.locator('.hn-spoken').innerText(),txt);
          await body.locator('button.hn-next').click();
        }
        await body.locator('.hn-tip').waitFor();
      };
      const checkDue=async d=>{
        const data=await state();
        assert.equal(new Date(data.reread['temple-1'].due*86400000).toISOString().slice(0,10),'2026-12-'+d);
        for(const field of ['literature','calendar','study'])assert.deepEqual(data[field],before[field]);
      };
      await complete();await checkDue(17);
      await body.getByText('Đọc lại từ đầu',{exact:true}).click();await complete();await checkDue(17);
      await setDate(16);
      await open('#on-tap','main .hn-quick');
      assert.match(await quick.locator('.hn-review-link').innerText(),/1/);
      await quick.locator('.hn-review-link').click();await body.waitFor();await complete();await checkDue(20);
      await setDate(19);
      await open(review+'/temple-1','.hn-review .hn-pair');
      await complete();await checkDue(27);
      await body.getByText('Đọc lại từ đầu',{exact:true}).click();
      await body.locator('.hn-retry').click();await checkDue(20);
      await body.locator('.hn-review-footer a').first().click();await day.locator('.hn-drill-link').waitFor();
      await quick.locator('.hn-transfer-link').click();
      await page.locator('.hn-transfer [data-step=san-bay]').waitFor();
      await day.locator('.hn-drill-link').click();
      await page.locator('[data-review=airport-san-bay]').waitFor();
      assert.match(await body.locator('.hn-spoken').innerText(),/Aurora/);
      await page.evaluate(()=>navigator.serviceWorker.ready);
      await page.waitForFunction(()=>Boolean(navigator.serviceWorker.controller));
      await ctx.setOffline(true);await page.reload();await body.waitFor();
      assert.match(await body.locator('.hn-spoken').innerText(),/Aurora/);
      await body.locator('select').selectOption('ngoc-son-5');
      await page.locator('[data-review=ngoc-son-5]').waitFor();
      assert.equal(await body.locator('.hn-spoken').innerText(),guides['ngoc-son'][4].spoken[0]);
      assert.deepEqual(errors,[]);
      await ctx.close();
      console.log('PASS '+width+'px · paired readings · sources below navigation · replay and hide · 58 drills · 1/3/7 day reminders · no credit changes · offline');
    }
  }finally{await browser.close();}
}
run().catch(err=>{console.error(err);process.exitCode=1;});
