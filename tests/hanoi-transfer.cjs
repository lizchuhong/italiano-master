// Run in fresh Chromium contexts using only local samples. No API keys or microphone.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=process.argv[2]||'http://127.0.0.1:8000/';
const route='#tour-ha-noi-3012/don-khach';
const tour='italiano-hanoi-tour-20261230-v1';
const steps=['san-bay','hanh-ly','len-xe','tren-duong','ha-noi','sap-den','le-tan','hen-gap','thuc-hanh'];
const answers=[0,1,1,0,1,0,1,0];

async function run(){
  const browser=await chromium.launch({
    executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    proxy:process.env.PLAYWRIGHT_TEST_PROXY?{server:process.env.PLAYWRIGHT_TEST_PROXY}:undefined
  });
  try{
    for(const width of [390,1280]){
      const ctx=await browser.newContext({viewport:{width,height:844}});
      const p=await ctx.newPage(),errors=[];
      p.setDefaultTimeout(15000);
      p.on('pageerror',e=>errors.push(e.message));
      p.on('request',req=>{if(req.url().includes('generativelanguage.googleapis.com'))errors.push('Unexpected Google request');});
      await p.goto(root+'#giao-trinh');
      const saved={welcome:{note:'ghi chú cũ'},calendar:{resumeDay:13,13:{step:'y-1'}},study:{temple:{part:4}}};
      await p.evaluate(([k,t])=>{
        localStorage.setItem(k,JSON.stringify(t));
        localStorage.setItem('italiano-tour-ai-v1:stage-logistics','{"text":"old draft"}');
      },[tour,saved]);
      const view=p.locator('.hn-transfer');
      const step=async key=>{
        await view.locator('[data-step="'+key+'"]').waitFor();
        assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Overflow at '+key);
      };
      await p.locator('main a[href="'+route+'"]').first().click();
      for(const [n,right] of answers.entries()){
        await step(steps[n]);
        assert.equal(await view.locator('.hn-learn-top span').innerText(),'Bước '+(n+1)+'/9 · Đã đáp đúng '+n+'/8');
        assert(await view.locator('.hn-anchor blockquote[lang=it]').count()>=4);
        assert.equal(await view.locator('.hn-anchor p').count(),await view.locator('.hn-anchor blockquote').count());
        if(n===0)await view.locator('.hn-anchor button').first().click();
        if(n===3||n===4){
          assert(await view.locator('.hn-cite').count()>0);
          assert.match(await view.locator('.hn-cite').first().getAttribute('href'),/^https:/);
        }
        const options=view.locator('.hn-mini button[lang=it]');
        await options.nth(1-right).click();
        assert.match(await view.locator('.hn-mini p').innerText(),/Thử lại/);
        await options.nth(right).click();
        assert.match(await view.locator('.hn-mini p').innerText(),/Đúng rồi/);
        if(n===3){
          await p.reload();await step(steps[n]);
          assert.match(await view.locator('.hn-mini p').innerText(),/Đúng rồi/);
          await p.goBack();await step('len-xe');await p.goForward();await step('tren-duong');
          await p.goto(root+'#studio');
          await p.locator('main a[href="'+route+'"]').first().click();await step('tren-duong');
        }
        await view.locator('.hn-turn .hn-next').click();
      }
      await step('thuc-hanh');
      assert.match(await view.locator('.hn-learn-top').innerText(),/8\/8/);
      const checks=view.locator('.hn-transfer-round input');
      assert.equal(await checks.count(),3);
      for(const c of await checks.all())await c.check();
      assert.match(await view.innerText(),/đủ ba lượt/);
      assert.equal(await view.locator('.hn-transfer-brief').count(),3);
      await view.locator('.hn-transfer-brief summary').last().click();
      assert.match(await view.innerText(),/otto e un quarto/);
      await view.locator('.hn-transfer-round summary').last().click();
      assert.match(await view.innerText(),/otto e un quarto/);
      const grading=view.getByText('Ghi âm, nộp bài hoặc đọc nhận xét',{exact:true});
      await grading.click();
      await view.locator('#ai-file-airport-transfer').setInputFiles(path.join(__dirname,'../mau.webm'));
      await view.locator('.hn-turn button').click();await step('hen-gap');
      await view.locator('.hn-next').click();await step('thuc-hanh');
      assert.equal(await view.locator('#ai-file-airport-transfer').evaluate(e=>e.files[0].name),'mau.webm');
      await view.locator('#ai-mode-airport-transfer').selectOption('text');
      await view.locator('#ai-text-airport-transfer').fill('Benvenuti in Vietnam!');
      await p.reload();await step('thuc-hanh');
      assert.equal(await view.locator('.hn-transfer-round input:checked').count(),3);
      await grading.click();
      assert.equal(await view.locator('#ai-text-airport-transfer').inputValue(),'Benvenuti in Vietnam!');
      assert.equal(await p.evaluate(()=>localStorage.getItem('italiano-tour-ai-v1:stage-logistics')),'{"text":"old draft"}');
      const data=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),tour);
      delete data.transfer;assert.deepEqual(data,saved);
      await view.locator('.hn-turn a').click();
      await p.locator('.hn-day[data-day="29"] .hn-transfer-link').click();await step('thuc-hanh');
      await p.goto(root+'#tour-ha-noi-3012/lich/28');
      await p.locator('.hn-day[data-day="28"] .hn-transfer-link').click();await step('thuc-hanh');
      await p.goto(root+'#tour-ha-noi-3012');
      await p.locator('.hanoi-course .hn-transfer-link:visible').click();await step('thuc-hanh');
      await view.locator('.hn-map summary').click();
      await view.locator('.hn-map select').selectOption('le-tan');await step('le-tan');
      await p.evaluate(()=>navigator.serviceWorker.ready);
      await p.waitForFunction(()=>Boolean(navigator.serviceWorker.controller));
      await ctx.setOffline(true);await p.reload();await step('le-tan');
      assert.match(await view.innerText(),/check-in/);
      assert.deepEqual(errors,[]);await ctx.close();
      console.log('PASS '+width+'px · 8 dialogues, feedback, resume, 3 practice rounds, WebM, draft isolation, calendar and offline');
    }
  }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
