// node tests/hanoi-calendar.cjs http://127.0.0.1:8000/
const assert = require('node:assert/strict');
const {chromium}=require('playwright');
const talks=require('../hanoi-talks.js');
const workshops=require('../hanoi-workshops.js');
const root=process.argv[2] || 'http://127.0.0.1:8000/';
const tour='italiano-hanoi-tour-20261230-v1';
const url=day=>root+'#tour-ha-noi-3012/lich/'+day;

async function run(){
  for(const s of talks){
    const w=workshops[s.id];
    assert.equal(s.guide.words.length,3);
    assert.equal(s.guide.titles.length,3);
    assert.equal(w.paragraphs.length,3);
    for(const p of w.paragraphs){
      assert.match(p.source,/^https:\/\//);
      assert(p.it.split(' ').length>=70 && p.vi && p.sourceLabel);
    }
    for(const key of ['guest','short','full','bridge','intro','hint','brief'])assert(s.guide[key]);
  }
  assert.equal(new Set(talks.flatMap(s=>[s.guide.guest,...s.blocks.map(b=>b.guest)])).size,60);
  const browser=await chromium.launch({
    executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    proxy:process.env.PLAYWRIGHT_TEST_PROXY?{server:process.env.PLAYWRIGHT_TEST_PROXY}:undefined
  });
  try{
    for(const width of [390,1280]){
      const ctx=await browser.newContext({viewport:{width,height:844},timezoneId:'America/Los_Angeles'});
      const errors=[];
      const page=await ctx.newPage();
      page.on('pageerror',err=>errors.push(err.message));
      page.on('request',req=>{if(req.url().includes('generativelanguage.googleapis.com'))errors.push('Unexpected grading');});
      page.setDefaultTimeout(15000);
      await page.clock.install({time:new Date('2026-12-12T17:15:00Z')});
      await page.goto(root);
      const banner=page.locator('.hn-banner');
      assert.equal(await banner.getAttribute('href'),'#tour-ha-noi-3012/lich/13');
      const original=await page.evaluate(k=>{
        localStorage.setItem(k,JSON.stringify({literature:{note:'old',longStops:{academy:{done:true}}}}));
        return localStorage.getItem('italiano-intensive-2026-v1');
      },tour);
      await banner.click();
      const day=page.locator('.hn-day'),read=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),tour);
      const show=async d=>{
        await page.goto(url(d));
        await page.locator('.hn-day[data-day="'+d+'"]').waitFor();
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+d);
      };
      const checkAll=async()=>{for(const check of await day.locator('.hn-sessions input').all())await check.check();};
      const manual=async value=>{
        const input=day.locator('#hanoi-external-minutes');
        if(!await input.isVisible())await day.getByText('Tôi dùng đồng hồ riêng',{exact:true}).click();
        await input.fill(String(value));
        await day.getByRole('button',{name:'Lưu lượt tự bấm giờ'}).click();
      };
      assert.equal(await day.locator('.hn-list a').count(),18);
      await checkAll();
      await day.locator('#hn-daily-note').fill('ripetere');
      await day.getByRole('button',{name:'Thử nói 3 phút',exact:true}).click();
      await day.getByRole('button',{name:'Bắt đầu nói',exact:true}).click();
      await page.clock.fastForward(177000);
      const confirm=day.getByRole('button',{name:'Xác nhận lượt vừa nói đủ 3 phút'});
      assert(await confirm.isDisabled());
      await page.clock.fastForward(4000);await confirm.click();
      assert.match(await day.locator('.hn-progress').textContent(),/✓/);
      assert(!(await read()).literature.longStops.temple);
      await page.reload();
      assert.equal(await day.locator('#hn-daily-note').inputValue(),'ripetere');
      await day.getByText('Ghi âm và sửa câu',{exact:true}).click();
      assert(await day.locator('.hn-notes>details:last-child').evaluate(n=>n.open));
      await day.locator('.hn-picker>summary').click();
      await day.locator('.hn-list a[data-day="14"]').click();
      await page.locator('.hn-day[data-day="14"]').waitFor();
      for(const [i,s] of talks.entries()){
        if(i)await show(14+i);
        assert.equal(await day.locator('h1').innerText(),s.title);
        assert.equal(await day.locator('.hn-story a').count(),3);
        assert.equal(await day.locator('dt').count(),3);
        assert.equal(await day.locator('.hanoi-speaking-block').count(),5);
        await day.locator('.hn-story summary').first().click();
        assert.equal(await day.locator('.hn-story[open] blockquote').innerText(),workshops[s.id].paragraphs[0].it);
        await day.locator('.hn-story summary').first().click();
        if(i===0){
          await checkAll();await manual(14);assert(!(await read()).literature.longStops.temple);
          await manual(15);assert((await read()).literature.longStops.temple.done);
          assert.match(await day.locator('.hn-progress').textContent(),/✓/);
        }
      }
      assert.equal((await read()).literature.note,'old');
      assert.equal((await read()).literature.longStops.academy.done,true);
      const reviewed=[];
      for(const d of [24,25,26]){
        await show(d);
        reviewed.push(...await day.locator('.hn-pocket>summary').allTextContents());
        const q=day.locator('.hn-deck blockquote').first(),old=await q.innerText();
        await day.getByRole('button',{name:'Rút câu khác'}).click();
        assert.notEqual(await q.innerText(),old);
      }
      assert.deepEqual(reviewed,talks.map(s=>s.title));
      await show(27);await checkAll();
      assert.match(await day.locator('.hn-progress').innerText(),/Còn 10 điểm/);
      for(const s of talks){
        await day.locator('#hanoi-speaking-stop').selectOption(s.id);
        await manual(15);
      }
      assert.match(await day.locator('.hanoi-speaking').innerText(),/150\/150/);
      assert.match(await day.locator('.hn-progress').innerText(),/✓/);
      assert.equal((await read()).hochiminh,undefined);
      await show(28);assert.match(await day.innerText(),/ripetere/);
      await show(29);assert.match(await day.innerText(),/valigia/);
      await show(30);assert.equal(await day.locator('.hn-pocket').count(),10);
      assert.equal(await day.locator('.hn-story a').count(),30);
      assert.deepEqual(await day.locator('.hn-pocket>blockquote').allTextContents(),talks.map(s=>s.guide.brief));
      assert.equal(await day.locator('[data-ai-task]').count(),0);
      await page.evaluate(()=>navigator.serviceWorker.ready);
      await page.waitForFunction(()=>Boolean(navigator.serviceWorker.controller));
      await ctx.setOffline(true);await page.reload();
      await day.locator('.hn-pocket>summary').last().click();
      await day.locator('.hn-pocket[open] .hn-story summary').first().click();
      assert.match(await day.locator('.hn-story[open]').innerText(),/1865/);
      // A shared link can include a release query that this device has never visited.
      const offlineLink=new URL(url(30));
      offlineLink.search='?v=offline-test';
      await page.goto(offlineLink.href);
      assert.equal(await day.locator('.hn-pocket').count(),10);
      offlineLink.pathname+='index.html';
      await page.goto(offlineLink.href);
      assert.equal(await day.locator('.hn-pocket').count(),10);
      await show(27);assert.match(await day.locator('.hanoi-speaking').innerText(),/150\/150/);
      assert.equal(await page.evaluate(()=>localStorage.getItem('italiano-intensive-2026-v1')),original);
      assert.deepEqual(errors,[]);
      await ctx.close();
      console.log('PASS '+width+'px · Vietnam date · 18 sessions · stories and sources · 3/15/150 minutes · rehearsal isolation · offline pocket guide');
    }
  } finally {await browser.close();}
}
run().catch(err=>{console.error(err);process.exitCode=1;});
