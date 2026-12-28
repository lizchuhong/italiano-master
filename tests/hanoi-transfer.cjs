// Run in fresh Chromium contexts using only local samples. No API keys or microphone.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=process.argv[2]||'http://127.0.0.1:8000/';
const route='#tour-ha-noi-3012/don-khach';
const tour='italiano-hanoi-tour-20261230-v1';
const steps=['san-bay','hanh-ly','len-xe','tren-duong','ha-noi','sap-den','le-tan','hen-gap','thuc-hanh'];
const lengths=[2,13,8,2,28,2,16,2];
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
      const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),tour);
      const card=async n=>view.locator('.hn-card[data-card="'+n+'"]').waitFor();
      const next=view.locator('.hn-turn .hn-next');
      // A v86 learner stopped at the start of route B, after 6 cues plus route A.
      await p.evaluate(k=>localStorage.setItem(k,JSON.stringify({transfer:{step:'ha-noi',cards:{'ha-noi':11}}})),tour);
      await p.goto(root+route);await step('ha-noi');await card(24);
      await p.reload();await step('ha-noi');await card(24);
      await p.goto(root+'#giao-trinh');
      // A real v76 record has a scene ID but no short-card position.
      const previous={...saved,transfer:{step:'tren-duong',opened:{'len-xe':true},answers:{'len-xe':1},checks:{0:true}}};
      await p.evaluate(([k,data])=>localStorage.setItem(k,JSON.stringify(data)),[tour,previous]);
      await p.goto(root+'#studio');
      const banner=p.locator('.hn-quick .hn-transfer-link');
      assert.match(await banner.innerText(),/Học tiếp đón khách · Bước 4 · Câu 1/);
      await banner.click();await step('tren-duong');await card(1);
      await next.click();await card(2);
      const rest=await view.locator('.hn-spoken').innerText();
      assert.match(rest,/vi lascio riposare/);
      await view.locator('.hn-pause').click();
      await view.getByRole('heading',{name:'Tạm nghỉ'}).waitFor();
      assert.match(await view.locator('.hn-tip').innerText(),/quý vị nghỉ/);
      await p.reload();await next.click();await card(2);
      await p.goto(root+'#studio');
      assert.match(await banner.innerText(),/Bước 4 · Câu 2/);
      await banner.click();await step('tren-duong');await card(2);
      assert.equal(await view.locator('.hn-spoken').innerText(),rest);
      await next.click();await step('sap-den');await card(1);
      await view.locator('.hn-turn .secondary').click();await step('tren-duong');await card(2);
      await next.click();await step('sap-den');
      const after=(await read()).transfer;
      assert.deepEqual(after.answers,previous.transfer.answers);
      assert.deepEqual(after.checks,previous.transfer.checks);
      assert.equal(after.opened['ha-noi'],undefined);
      assert.equal((await read()).reread,undefined);
      await p.goto(root+'#tour-ha-noi-3012/lich/13');
      await p.locator('.hn-day[data-day="13"]').waitFor();
      await p.goto(root+'#studio');
      assert.equal(await banner.getAttribute('href'),route);
      assert.match(await p.locator('.hn-banner').getAttribute('href'),/lich\/(2\d|30)$/);
      await p.locator('.hn-quick .hn-transfer-link').click();await step('sap-den');
      await view.locator('.hn-map summary').click();
      await view.locator('.hn-map select').selectOption('tren-duong');await step('tren-duong');await card(2);
      await view.locator('.hn-turn .secondary').click();await card(1);
      await view.locator('.hn-story-option').click();await step('ha-noi');
      await p.evaluate(([k,t])=>localStorage.setItem(k,JSON.stringify(t)),[tour,saved]);
      await p.goto(root+'#giao-trinh');
      await p.locator('main a[href="'+route+'"]').first().click();
      for(const [n,right] of answers.entries()){
        await step(steps[n]);
        await card(1);
        assert.equal(await view.locator('.hn-learn-top span').innerText(),'Bước '+(n+1)+'/8 · Câu 1/'+lengths[n]);
        assert.match(await view.locator('.hn-hero span').textContent(),new RegExp('Lượt '+(n<2?1:n<5?2:3)+'/3'));
        const rows=await p.evaluate(n=>HanoiTransfer.scenes[n].quick,n);
        assert.equal(rows.length,lengths[n]);
        for(const [j,[cue,it,vi]] of rows.entries()){
          await card(j+1);
          const shown=view.locator('.hn-card');
          assert.equal(await shown.locator('[lang=it]:visible').count(),1);
          assert.equal(await shown.locator('[lang=it]').innerText(),it);
          assert.equal(await shown.locator('[lang=vi]').innerText(),vi);
          assert.equal(await shown.locator('.hn-pair-label').first().innerText(),cue);
          assert.equal(await view.locator('.hn-anchor:visible').count(),0);
          assert(it!==vi&&it.split(/\s+/).length<22);
          await p.evaluate(()=>{window.say=t=>{window.pairSpoken=t;};});
          await shown.getByText('Nghe mẫu',{exact:true}).click();
          assert.equal(await p.evaluate(()=>window.pairSpoken),it);
          await shown.getByText('Che tiếng Ý',{exact:true}).click();
          assert(await shown.locator('[lang=it]').isHidden());
          assert(await shown.locator('[lang=vi]').isVisible());
          await shown.getByText('Xem tiếng Ý',{exact:true}).click();
          if(n===1&&j===2){
            assert.match(it,/euro in dong vietnamiti/);
            await p.reload();await step('hanh-ly');await card(3);
            assert.equal(await view.locator('.hn-spoken').innerText(),it);
            assert.equal(await view.locator('.hn-refs a').getAttribute('href'),require('../hanoi-history.js').airportExchange[2]);
          }
          if(n===4&&j>=18){
            const route=require('../hanoi-transfer.js').breakfast[j<23?0:1];
            const hrefs=await shown.locator('.hn-walks a').evaluateAll(links=>links.map(a=>a.href));
            assert.deepEqual(hrefs,route.legs.map(leg=>leg.href));
            assert.equal(it,route.cues[(j-18)%5][1]);
          }
          if(n===6&&j>=2)assert.match(await shown.locator('.hn-pair-label').last().innerText(),
            /Nói với khách/);
          if(n===6&&j>=4){
            const maps=shown.locator('.hn-walks a');
            assert.equal(await maps.count(),j<7?3:1);
            if(j>=7)assert.equal(await maps.getAttribute('href'),require('../hanoi-transfer.js').walks[Math.floor((j-7)/3)].href);
          }
          if(n===6&&j===2){
            assert.match(it,/scheda SIM è un piccolo omaggio/);
            assert.match(cue,/lễ tân The Oriental Jade/);
          }
          if(n===6&&j===3)assert.equal(it,'A chi di voi posso consegnarla?');
          if(n===2&&j===2){
            assert.match(it,/massaggio alle diciotto e trenta/);
            await p.reload();await step('len-xe');await card(3);
            assert.equal(await view.locator('.hn-spoken').innerText(),it);
          }
          if(j<rows.length-1)await next.click();
        }
        assert.equal(await view.locator('.hn-recall-tip .hn-tip').count(),[1,3,4,7].includes(n)?1:0);
        await view.locator('.hn-full summary').click();
        await view.locator('.hn-quiz summary').click();
        assert.equal(await view.locator('.hn-quiz small').innerText(),'Đã đáp đúng '+n+'/8');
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
          await p.reload();await step(steps[n]);await card(2);
          await view.locator('.hn-quiz summary').click();
          assert.match(await view.locator('.hn-mini p').innerText(),/Đúng rồi/);
          await p.goBack();await step('len-xe');await p.goForward();await step('tren-duong');
          await p.goto(root+'#studio');
          await p.locator('main a[href="'+route+'"]').first().click();await step('tren-duong');
        }
        if(n===3)await view.locator('.hn-story-option').click();
        else await next.click();
      }
      await step('thuc-hanh');
      assert.match(await view.locator('.hn-content>small').innerText(),/8\/8/);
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
      await ctx.setOffline(true);await p.reload();await step('le-tan');await card(16);
      assert.match(await view.locator('.hn-spoken').innerText(),/posizione/);
      for(let j=15;j>=2;j--){
        await view.locator('.hn-turn .secondary').click();await card(j);
      }
      assert.match(await view.innerText(),/check-in/);
      // Browser quota failures must not show a successful pause or advance the saved card.
      await p.evaluate(k=>{
        const set=Storage.prototype.setItem;
        Storage.prototype.setItem=function(key,value){
          if(key===k)throw new DOMException('full','QuotaExceededError');
          return set.call(this,key,value);
        };
      },tour);
      await view.locator('.hn-turn .secondary').click();await card(1);
      await view.locator('.hn-pause').click();
      assert.match(await view.locator('.hn-bookmark').innerText(),/Chưa lưu được/);
      assert.equal((await read()).transfer.cards['le-tan'],1);
      assert.deepEqual(errors,[]);await ctx.close();
      console.log('PASS '+width+'px · 73 paired cues, v76 resume, pause, both bus choices, 8 dialogues, feedback, 3 practice rounds, WebM, draft isolation, calendar and offline');
    }
  }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
