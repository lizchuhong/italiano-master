// Usage: node tests/hanoi-sprint.cjs http://127.0.0.1:8000/
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=process.argv[2]||'http://127.0.0.1:8000/';
const tour='#tour-ha-noi-3012',path=tour+'/lich',key='italiano-hanoi-tour-20261230-v1';
const talks=require('../hanoi-talks.js'),ids=talks.map(s=>s.id);
const old={
  calendar:{resumeDay:20,20:{checks:[true,true,true],step:'nho-2',note:'old'}},
  transfer:{step:'tren-duong',cards:{'tren-duong':1},answers:{'len-xe':1},checks:{0:true}},
  study:{temple:{done:{0:true}}},reread:{'temple-1':{due:20932,level:1}},
  rehearsal:{runStops:{temple:{done:true}}},literature:{longStops:{temple:{done:true}}}
};
async function run(){
  const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    proxy:process.env.PLAYWRIGHT_TEST_PROXY?{server:process.env.PLAYWRIGHT_TEST_PROXY}:undefined});
  try{
    for(const width of [390,1280]){
      const ctx=await browser.newContext({viewport:{width,height:844},timezoneId:'America/Los_Angeles'});
      const p=await ctx.newPage(),errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      p.on('request',r=>{if(r.url().includes('generativelanguage.googleapis.com'))errors.push('Unexpected grading');});
      p.setDefaultTimeout(15000);
      await p.clock.install({time:new Date('2026-12-23T17:15:00Z')});
      const plan=p.locator('.hn-plan'),picker=plan.locator('.hn-picker'),budget=plan.locator('.hn-plan-top select');
      const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
      const goto=async d=>{
        await p.goto(root+path+(d?'/'+d:''));await p.locator('.hn-plan[data-day="'+(d||24)+'"]').waitFor();
        assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+d);
      };
      await goto();
      assert.equal(await plan.getAttribute('data-day'),'24');
      await p.goto(root+path+'/22/tu-dan-temple');
      await plan.locator('.hanoi-speaking').waitFor();
      assert.equal(await plan.getAttribute('data-day'),'24');
      await goto();
      assert.match(await plan.locator('h1').textContent(),/đón sân bay/);
      const link=plan.locator('[data-kind=learn] a').first();
      assert.equal(await link.getAttribute('href'),tour+'/doc-lien/airport/len-xe~toi');
      await p.evaluate(k=>localStorage.setItem(k+'-continuous',JSON.stringify({id:'airport',part:'ha-noi~2'})),key);
      await p.reload();assert.equal(await link.getAttribute('href'),tour+'/doc-lien/airport/ha-noi~2');
      await p.evaluate(([k,data])=>localStorage.setItem(k,JSON.stringify(data)),[key,old]);
      await p.goto(root+'#studio');
      const banner=p.locator('.hn-banner');
      assert.equal(await banner.getAttribute('href'),path+'/24');
      assert.match(await p.locator('.hn-transfer-link').textContent(),/Bước 4 · Câu 2/);
      await banner.click();await plan.waitFor();
      assert.equal(await link.getAttribute('href'),tour+'/don-khach');
      assert.deepEqual(await read(),old);
      assert.equal(await budget.inputValue(),'120');
      assert.equal(await plan.locator('.hn-blocks p').count(),2);
      assert.deepEqual(await plan.locator('.hn-part-header b').allTextContents(),['15 phút','75 phút','15 phút','15 phút']);
      assert.equal(await plan.locator('input:checked').count(),0);
      await picker.locator('summary').click();
      assert.deepEqual(await picker.locator('a').evaluateAll(a=>a.map(e=>e.hash)),Array.from({length:8},(_,n)=>path+'/'+(n+23)));
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      await picker.locator('summary').click();
      await plan.locator('.hn-plan-note textarea').fill('Ricordatevi dei bagagli.');
      await plan.locator('[data-kind=review] input').check();await budget.selectOption('60');
      await p.reload();assert.equal(await budget.inputValue(),'60');
      assert(await plan.locator('[data-kind=review] input').isChecked());
      assert.equal(await plan.locator('.hn-plan-note textarea').inputValue(),'Ricordatevi dei bagagli.');
      await plan.locator('.hn-bottom .hn-next').click();
      await plan.locator('.hn-plan-recall').waitFor();
      assert.match(await plan.locator('.hn-plan-recall').textContent(),/Ricordatevi/);
      await plan.locator('.hn-study-link').first().click();await p.waitForFunction(()=>document.querySelector('.hn-book-bar select')?.value==='square');
      assert.equal(await p.locator('.hn-book .hn-paragraph').count(),233);
      await p.goBack();await p.locator('.hn-plan[data-day="25"]').waitFor();
      const map=await p.evaluate(()=>HanoiSprint.days.map(d=>HanoiSprint.plan[d]));
      assert.deepEqual(map.flatMap(d=>d.fresh||[]),ids);
      assert.deepEqual(map.flatMap(d=>d.timed||[]),ids);
      assert.deepEqual(map.map(d=>d.fresh?.length||0),[0,2,3,2,2,1,0,0]);
      assert.deepEqual(map.map(d=>d.timed?.length||0),[0,1,2,2,2,3,0,0]);
      for(const id of ids)assert(map.findIndex(d=>d.timed?.includes(id))>=map.findIndex(d=>d.fresh?.includes(id)));
      const expected=[[5,5,10],[15,75,15,15],[15,65,10,30],[15,60,15,30],[15,60,15,30],[15,45,15,45],[5,10,5],[5,5]];
      for(const [i,item] of map.entries()){
        const d=23+i;await goto(d);
        assert.equal(await plan.locator('h1').textContent(),item.title);
        assert(await plan.locator('[data-kind=review]').isVisible());
        assert(await plan.locator('[data-kind=speak]').isVisible());
        assert.equal(await plan.locator('.lesson-voice').count(),1);
        for(const n of (item.blocks?[120,90,85,60]:[d===30?10:20])){
          if(item.blocks)await budget.selectOption(String(n));
          const times=(await plan.locator('.hn-part-header b').allTextContents()).map(t=>parseInt(t));
          if(n===120||!item.blocks)assert.deepEqual(times,expected[i]);
          if(item.blocks){
            assert.equal(await plan.locator('.hn-blocks p').count(),n===120?2:1);
            assert(await plan.evaluate(el=>el.querySelector('[data-kind="learn"]').compareDocumentPosition(el.querySelector('[data-kind="timed"]'))&4));
          }
          assert(times.every(t=>t>0));
          assert.equal(times.reduce((a,b)=>a+b),n);
          if(item.timed)assert.equal(times.at(-1),item.timed.length*15);
        }
        if(d<=28)assert.match(await plan.locator('.hn-pages').first().textContent(),/lời Việt|tiếng Việt/);
        if(item.fresh){
          const study=plan.locator('.hn-study-link');
          assert.deepEqual(await study.evaluateAll(links=>links.map(a=>a.hash)),
            [...item.fresh,...(d===28?['closing']:[])].map(id=>tour+'/doc-lien/'+id));
          assert.equal(await plan.locator('[data-kind=learn] details[open]').count(),0);
          assert.equal(await plan.locator('[data-kind=learn] a[href*="tom-tat"]').count(),item.fresh.length);
        }
        const tasks=plan.locator('.hn-plan-part input');
        for(const el of await tasks.all())await el.check();
        if(!item.timed)continue;
        const clock=plan.locator('.hanoi-speaking');
        const result=plan.locator('.hn-progress');
        assert.match(await result.textContent(),/đồng hồ/);
        assert.equal(await clock.locator('.hanoi-clock output').textContent(),'0:00');
        for(const [j,id] of item.timed.entries()){
          if(j)await clock.locator('select').selectOption(id);
          if(item.timed.length>1)assert.equal(await clock.locator('select').inputValue(),id);
          assert.equal(await clock.locator('h4').first().textContent(),talks.find(s=>s.id===id).title);
          assert.equal(await clock.locator('details').first().locator('p').count(),5);
          if(d===24){
            const confirm=clock.getByText('Xác nhận lượt vừa nói đủ 15 phút');
            await clock.getByText('Bắt đầu nói',{exact:true}).click();
            await p.clock.fastForward(895000);assert(await confirm.isDisabled());
            await p.clock.fastForward(6000);await confirm.click();
          }else{
            await clock.getByText('Tôi dùng đồng hồ riêng',{exact:true}).click();
            const input=clock.locator('#hanoi-external-minutes'),save=clock.getByText('Lưu lượt tự bấm giờ');
            await input.fill('14');await save.click();
            assert(!(await read()).sprint.timed?.[id]?.done);
            await input.fill('15');await save.click();
          }
          assert((await read()).sprint.timed[id].done);
          if(!j&&item.timed.length>1)assert.match(await result.textContent(),/đồng hồ/);
        }
        assert.doesNotMatch(await result.textContent(),/đồng hồ/);
      }
      assert.match(await picker.locator('summary').textContent(),/7\/7/);
      assert.match(await plan.locator('.hn-plan-review summary').textContent(),/10\/10/);
      assert.equal(await plan.locator('.hn-pocket').count(),10);
      await plan.locator('.hn-field-lookup').click();
      const saved=await read();delete saved.sprint;assert.deepEqual(saved,old);
      await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
      await ctx.setOffline(true);await goto(25);await p.reload();
      assert.match(await plan.locator('.hn-plan-review summary').textContent(),/10\/10/);
      await budget.selectOption('90');
      await p.clock.setFixedTime(new Date('2026-12-27T17:05:00Z'));
      await p.goto(root+'#studio');assert.equal(await banner.getAttribute('href'),path+'/28');
      assert.match(await banner.textContent(),/90 PHÚT/);
      await p.locator('.hn-transfer-link').click();
      await p.locator('.hn-transfer [data-step="tren-duong"] [data-card="2"]').waitFor();
      assert.deepEqual(errors,[]);await ctx.close();
      console.log('PASS '+width+'px · Vietnam date · airport cursor · optional warm-up and 7 days · 4 budgets · 10 independent timed stops · notes · offline');
    }
  }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
