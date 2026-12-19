// node tests/hanoi-continuous.cjs http://127.0.0.1:8000/
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const chapters=require('../hanoi-continuous.js');
const guides=require('../hanoi-guides.js');
const stops=require('../hanoi-talks.js');
const root=process.argv[2]||'http://127.0.0.1:8000/';
const tour='#tour-ha-noi-3012',book=tour+'/doc-lien',key='italiano-hanoi-tour-20261230-v1';
const savedKey=key+'-continuous';
const ids=c=>c.parts.flatMap(p=>p[0].split(' '));
assert.deepEqual(chapters.map(c=>c.id),['airport',...stops.map(s=>s.id),'closing']);
for(const c of chapters){
  if(guides[c.id])assert.deepEqual(ids(c),guides[c.id].map(p=>p.key));
  for(const [,title,vi,it] of c.parts){
    assert(vi.length>90&&it.length>90&&vi!==it,title);
    assert.deepEqual(vi.match(/\d{3,4}/g),it.match(/\d{3,4}/g),title);
  }
}
assert.equal(chapters.flatMap(c=>c.parts).length,44);
assert.doesNotMatch(chapters[1].parts[0].join(' '),/Tứ trụ|cổng|pilastri|porta |1070|1076/i);
assert.match(chapters[1].parts[1][3],/pilastri.*Văn Miếu Môn.*Lê.*Nguyễn.*1070/);
assert.match(chapters[2].parts[0][3],/1070.*1076.*1999.*2000/);
assert.match(chapters[9].parts[0][3],/Secondo la leggenda/);
async function run(){
  const browser=await chromium.launch({
    executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    proxy:process.env.PLAYWRIGHT_TEST_PROXY?{server:process.env.PLAYWRIGHT_TEST_PROXY}:undefined
  });
  try{
    for(const width of [390,1280]){
      const ctx=await browser.newContext({viewport:{width,height:844}});
      const p=await ctx.newPage(),errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      p.on('request',r=>{if(r.url().includes('generativelanguage.googleapis.com'))errors.push('Unexpected submission');});
      p.setDefaultTimeout(15000);
      const article=p.locator('.hn-book'),menu=article.locator('.hn-book-bar select');
      const focus=async id=>p.waitForFunction(id=>document.querySelector('.hn-book-bar select')?.value===id,id);
      const pos=async(id,part)=>p.waitForFunction(([k,id,part])=>{
        const a=JSON.parse(localStorage.getItem(k));return a?.id===id&&a?.part===part;
      },[savedKey,id,part]);
      const go=async id=>{await menu.selectOption(id);await focus(id);};
      const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
      await p.goto(root+'#studio');
      const link=p.locator('main .hn-open-book');
      assert((await link.boundingBox()).y<500);
      await link.click();await focus('airport');
      assert.equal(await article.locator('.hn-chapter').count(),12);
      assert.equal(await article.locator('.hn-paragraph:visible').count(),44);
      assert.equal(await article.locator('.hn-paragraph button').count(),0);
      assert.equal(await article.locator('.lesson-voice').count(),12);
      assert.equal(await article.locator('.hn-refs a:visible').count(),0);
      assert.equal(await article.locator('.hn-book-long[open]').count(),0);
      assert.deepEqual(await article.locator('.hn-paragraph p').allTextContents(),chapters.flatMap(c=>c.parts.flatMap(p=>p.slice(2))));
      assert.deepEqual(await p.evaluate(()=>HanoiTransfer.scenes.map(s=>s.id)),ids(chapters[0]).slice(0,-1));
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      const saved={calendar:{resumeDay:13},transfer:{step:'le-tan',cards:{'le-tan':1}},literature:{note:'keep'}};
      await p.evaluate(([k,b,d])=>{localStorage.setItem(k,JSON.stringify(d));localStorage.removeItem(b);},[key,savedKey,saved]);
      await p.goto(root+'#studio');await link.click();await pos('airport','sap-den');
      assert.deepEqual(await read(),saved);
      await go('temple');await pos('temple','1');
      const haMa=article.locator('[data-chapter=temple] .hn-paragraph').first();
      assert((await haMa.boundingBox()).y<300);
      await p.evaluate(()=>{window.spoken=[];window.say=(t,r,fail,end)=>{spoken.push(t);end();};});
      const listen=article.locator('.hn-book-play');
      await listen.click();
      assert.equal(await p.evaluate(()=>spoken.join(' ')),chapters[1].parts.map(a=>a[3]).join(' '));
      await pos('temple','5');
      await go('airport');await p.evaluate(()=>spoken.length=0);await listen.click();
      assert.deepEqual(await p.evaluate(()=>spoken.join(' ')),[0,1,2,4,5].map(i=>chapters[0].parts[i][3]).join(' '));
      await go('temple');
      await p.evaluate(()=>{window.say=(text,r,err,done)=>{window.last=text;window.finish=done;};});
      await listen.click();await listen.click();
      assert(await p.evaluate(()=>{const before=last;finish();return last===before;}));
      for(const c of chapters.slice(1,-1)){
        await go(c.id);
        const section=article.locator('[data-chapter="'+c.id+'"]');
        const full=section.locator('.hn-book-long');
        await full.locator('summary').click();await full.locator('h3').first().waitFor();
        assert.deepEqual(await full.locator('p[lang=it]').allTextContents(),guides[c.id].flatMap(p=>p.paras));
        if(c.id==='temple'){
          await full.locator('p').first().evaluate(p=>p.scrollIntoView());
          await listen.click();
          assert(guides.temple[0].paras[0].startsWith(await p.evaluate(()=>window.last)));
          await full.locator('summary').click();
          await article.getByRole('button',{name:'Nghe từ đây'}).waitFor();
        }else await full.locator('summary').click();
      }
      await go('square');
      const voice=article.locator('[data-chapter=square] .lesson-voice');
      await voice.locator(':scope>summary').click();await voice.locator('.voice-controls').waitFor();
      assert.deepEqual(await voice.locator('.voice-sample p').allTextContents(),chapters[3].parts.map(p=>p[3]));
      await go('mausoleum');
      const other=article.locator('[data-chapter=mausoleum] .lesson-voice');
      await other.locator(':scope>summary').click();await other.locator('#tour-ai-settings').waitFor();
      assert.equal(await article.locator('.lesson-voice[open]').count(),1);
      await other.locator(':scope>summary').click();
      await article.locator('[data-chapter=temple] [data-part="4"]').evaluate(el=>el.scrollIntoView());
      await pos('temple','4');assert.deepEqual(await read(),saved);
      await p.reload();await focus('temple');
      await p.waitForFunction(()=>Math.abs(document.querySelector('[data-chapter=temple] [data-part="4"]').getBoundingClientRect().top-72)<3);
      await p.goto(root+tour+'/lich/14/y-1c');await p.locator('.hn-open-text').click();
      await focus('temple');await pos('temple','1b');
      await p.goto(root+tour+'/don-khach/hen-gap');await p.locator('.hn-open-text').click();
      await focus('airport');await pos('airport','hen-gap');
      await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
      await ctx.setOffline(true);await p.goto(root+book+'/ngoc-son');await pos('ngoc-son','1');await p.reload();await focus('ngoc-son');
      await pos('ngoc-son','1');
      assert(await article.locator('[data-chapter=ngoc-son]').getByText(/Phúc evoca/).isVisible());
      assert.deepEqual(errors,[]);await ctx.close();
      console.log('PASS '+width+'px · one entry · 44 bilingual passages · 74 landmarks · branch audio · long readings · voice · bookmark · offline');
    }
  }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
