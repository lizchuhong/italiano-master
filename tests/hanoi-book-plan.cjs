// node tests/hanoi-book-plan.cjs http://127.0.0.1:8000/
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const root=process.argv[2]||'http://127.0.0.1:8000/';
const base='#tour-ha-noi-3012',key='italiano-hanoi-tour-20261230-v1';
const saved={transfer:{step:'tren-duong',cards:{'tren-duong':1}},reread:{'temple-1':{level:2,due:20820}},
  sprint:{minutes:85,21:{note:'Buongiorno!'},24:{checks:{review:true,learn:true,speak:true},note:'Vecchio'},timed:{academy:{done:true}}}};
async function run(){
  const browser=await chromium.launch({
    executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    proxy:process.env.PLAYWRIGHT_TEST_PROXY?{server:process.env.PLAYWRIGHT_TEST_PROXY}:undefined
  });
  try{
    for(const width of [390,1280]){
      const ctx=await browser.newContext({viewport:{width,height:844},timezoneId:'Asia/Ho_Chi_Minh'});
      const p=await ctx.newPage(),errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      p.on('request',r=>{if(r.url().includes('generativelanguage.googleapis.com'))errors.push('Unexpected grading');});
      p.setDefaultTimeout(15000);
      const goto=async path=>p.goto(root+base+path);
      const data=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
      const page=p.locator('.hn-page-select'),all=p.locator('.hn-page-strip input');
      const check=(id,part)=>p.locator('[data-chapter="'+id+'"] [data-part="'+part+'"] .hn-mark input');
      const at=async(n,line=1)=>p.waitForFunction(([n,line])=>{
        const strip=document.querySelector('.hn-page-strip');
        return Number(strip?.querySelector('select').value)===n&&strip.querySelector('small').textContent.startsWith('Đoạn '+line+'/');
      },[n,line]);
      await goto('/lich/24');
      await p.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key,saved]);
      await p.reload();
      const day=p.locator('.hn-plan[data-day="24"]');
      assert.equal(await day.locator('.hn-plan-part input:checked').count(),0);
      assert.match(await day.textContent(),/Vecchio/);
      assert.equal(await day.locator('.hn-plan-top select').inputValue(),'120');
      assert.match(await day.locator('.hn-study-link').first().textContent(),/Văn Miếu · tr. 5–12.*0\/28/);
      await day.locator('[data-kind=learn] a[href$="/ha-noi"]').click();await at(3);
      assert.equal(await page.locator('option').count(),75);
      assert.deepEqual(await data(),saved);
      await check('airport','ha-noi').check();
      assert(await all.evaluate(input=>input.indeterminate));
      assert.equal((await data()).reading.full['airport/ha-noi'],true);
      await goto('/lich/24');
      assert.match(await day.locator('.hn-airport-resume').textContent(),/tr. 3, đoạn 2/);
      await day.locator('.hn-airport-resume').click();await at(3,2);
      await p.locator('.hn-voice-jump').click();
      await p.locator('[data-chapter=airport] .lesson-voice[open] .voice-controls').waitFor();
      await p.locator('.hn-voice-jump').click();await at(3,2);
      assert.equal(await p.locator('.lesson-voice[open]').count(),0);
      await page.selectOption('5');await at(5);
      await p.reload();await at(5);
      await all.check();
      assert.equal(await p.locator('[data-page="5"] .hn-mark input:checked').count(),3);
      assert(!(await check('temple','1d').isChecked()));
      assert.match(await p.locator('[data-chapter=temple]>small').innerText(),/3\/28/);
      await goto('/lich/24');
      assert.match(await day.locator('.hn-study-link').first().textContent(),/3\/28.*tr. 6, đoạn 1/);
      await day.locator('.hn-study-link').first().click();await at(6);
      await goto('/tom-tat/temple');await at(5);
      assert.equal(await page.locator('option').count(),16);
      assert(!(await all.isChecked()));
      await all.check();
      assert.equal(await p.locator('[data-page="5"] .hn-mark input:checked').count(),4);
      await p.locator('[data-chapter=temple] .hn-book-info a').click();await at(6);
      await page.selectOption('5');await at(5);
      assert(await all.isChecked());
      await all.uncheck();
      assert.equal(await p.locator('[data-page="5"] .hn-mark input:checked').count(),0);
      const d=await data();
      assert.deepEqual(d.reading.full,{'airport/ha-noi':true,'airport/ha-noi~3':true});
      assert.equal(Object.keys(d.reading.brief).length,4);delete d.reading;assert.deepEqual(d,saved);
      const runs=await p.locator('.hn-timed-link').evaluateAll(links=>links.map(a=>[a.closest('.hn-chapter').dataset.chapter,a.hash]));
      assert.equal(runs.length,10);
      for(const [id,href] of runs){
        assert(href.endsWith('/tu-dan-'+id));
        await p.goto(root+href);
        const clock=p.locator('.hanoi-speaking');
        await clock.waitFor();
        const stop=await p.evaluate(id=>HanoiTalks.find(s=>s.id===id).title,id);
        assert.equal(await clock.locator('h4').first().textContent(),stop);
        assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      }
      assert.deepEqual((await data()).sprint,saved.sprint);
      await goto('/lich/24');await day.locator('.hn-record-link').click();
      await day.locator('.lesson-voice[open] .voice-controls').waitFor();
      await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
      await ctx.setOffline(true);
      await goto('/doc-lien/airport/ha-noi');await p.reload();await at(3);
      assert(await check('airport','ha-noi').isChecked());
      await p.evaluate(k=>{
        const set=Storage.prototype.setItem;
        Storage.prototype.setItem=function(name,...rest){
          if(name===k)throw new DOMException('full','QuotaExceededError');
          return set.call(this,name,...rest);
        };
      },key);
      await all.click();
      assert.match(await p.locator('.hn-book-status').textContent(),/Chưa lưu/);
      assert(await all.evaluate(input=>input.indeterminate));
      assert.deepEqual((await data()).reading.full,{'airport/ha-noi':true,'airport/ha-noi~3':true});
      assert.deepEqual(errors,[]);await ctx.close();
      console.log('PASS '+width+'px · page and paragraph marks · voice return · calendar resume · 10 practice routes · isolation · offline · quota');
    }
  }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
