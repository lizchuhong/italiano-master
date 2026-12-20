// node tests/hanoi-calendar.cjs http://127.0.0.1:8000/
const assert = require('node:assert/strict');
const {chromium}=require('playwright');
const talks=require('../hanoi-talks.js');
const guides=require('../hanoi-guides.js');
const foundations=require('../hanoi-foundations.js');
const sources=require('../hanoi-history.js');
const wordCount=parts=>parts.flatMap(p=>p.paras).join(' ').split(/\s+/).filter(w=>/[\p{L}\p{N}]/u.test(w)).length;
const workshops=require('../hanoi-workshops.js');
const root=process.argv[2] || 'http://127.0.0.1:8000/';
const tour='italiano-hanoi-tour-20261230-v1';
const url=day=>root+'#tour-ha-noi-3012/lich/'+day+(day===30?'':'/tiep');

const landmarks={
  temple:['Hạ Mã','Tứ trụ','Văn Miếu Môn','Nhập Đạo','Đại Trung','Thành Đạt','Khuê Văn Các','Thiên Quang','vườn bia','cổng Đại Thành','Đại Bái','Bái Đường','điện thờ','Thái Học'],
  academy:['Thái Học','Tiền đường','Hậu đường','tầng dưới','tầng trên','Lầu Trống','Lầu Chuông','lối ra'],
  square:['Hùng Vương','cột cờ','48 Hàng Ngang','1945','chuyển giao','Lăng'],
  mausoleum:['bệ','cột','mái','thiết kế','thi công','vật liệu','hàng tre'],
  'stilt-house':['Nhà 54','ao cá','mái ngói','gầm sàn','lên gác','vườn'],
  'one-pillar':['Diên Hựu','Linh Chiểu','đài sen','chân cột','Quy Điền','lối ra'],
  'tran-quoc':['Thanh Niên','Kim Ngư','tam quan','vườn tháp','bảo tháp','ba nếp nhà','bồ đề'],
  'hang-bac':['Hàng Mắm','tủ hàng','phố nghề','42 Hàng Bạc','Kim Ngân','Hàng Ngang'],
  'hoan-kiem':['bờ đông','Lê Lợi','Tháp Rùa','Hòa Phong','Báo Ân','đảo Ngọc','lối vào đền'],
  'ngoc-son':['Nghi môn','Tháp Bút','Long Môn','Hổ Bảng','Đài Nghiên','Thê Húc','Đắc Nguyệt','Trấn Ba','khu thờ','trưng bày']
};
function assertOrder(text,labels){
  let pos=0;
  for(const name of labels){
    const at=text.toLowerCase().indexOf(name.toLowerCase(),pos);
    assert(at>=0,'Missing or misplaced '+name);
    pos=at+name.length;
  }
}
async function run(){
  assert.equal(talks.length,10);
  const temple=guides.temple;
  const entrance=['Hạ Mã','Tứ trụ','Văn Miếu Môn'];
  assertOrder(temple.map(p=>p.place).join(' '),entrance);
  assert.deepEqual(temple.slice(0,4).map(p=>p.key),['1','1b','1c','1d']);
  assert.deepEqual(talks.map(s=>guides[s.id].length),[15,9,5,5,6,6,7,5,6,10]);
  assertOrder(temple.flatMap(p=>p.paras).join(' '),[...entrance,'Nhập Đạo','Đại Trung','Thành Đạt','Khuê Văn','Thiên Quang','Đại Thành','Đại Bái','Thái Học']);
  assertOrder(talks[0].guide.brief,[...entrance,'Đại Trung','Khuê Văn','Thiên Quang','Đại Thành','Thái Học']);
  for(const s of talks){
    const parts=guides[s.id];
    assert.equal(new Set(parts.map(p=>p.key)).size,parts.length);
    for(let i=1;i<=5;i++)assert(parts.some(p=>p.key===String(i)));
    assert.equal(parts.length,foundations.chunks[s.id].length);
    assertOrder(parts.map(p=>p.place).join(' '),landmarks[s.id]);
    assert.deepEqual(s.blocks.flatMap(b=>b.title.split(' → ')),parts.map(p=>p.place));
    assert.equal(s.blocks.length,5);
    assert.deepEqual(s.blocks.flatMap(b=>b.keys),parts.map(p=>p.key));
    for(const p of parts)assert(p.lead && p.translation && (!p.more || p.more.every(Boolean)));
    assert(wordCount(parts)>=1500,s.id+' under 15 min at 100 words/min');
    const extra=parts.filter(p=>p.extra).map(p=>p.extra);
    assert.equal(extra.length,1);
    assert(extra[0].vi && extra[0].title && wordCount([...parts,...extra])>=1800);
    const paragraphs=[...parts,...extra].flatMap(p=>p.paras);
    assert.equal(new Set(paragraphs).size,paragraphs.length);
    for(const p of parts){
      assert(p.title && p.vi.length>120 && p.question.includes('?') && p.anchor && p.meaning && p.sources.length);
      assert(wordCount([p])>=40 && !p.paras.some(t=>/@[bw]\d|undefined/.test(t)));
      for(const key of p.sources)assert.match(sources[key][2],/^https:\/\//);
    }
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
      assert.equal(await banner.getAttribute('href'),'#tour-ha-noi-3012/lich/20');
      const original=await page.evaluate(k=>{
        localStorage.setItem(k,JSON.stringify({study:{temple:{part:3}},literature:{note:'old',longStops:{academy:{done:true}}}}));
        return localStorage.getItem('italiano-intensive-2026-v1');
      },tour);
      await banner.click();await page.locator('.hn-resume-lesson').click();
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
      const study=day.locator('.hn-learn');
      const step=async key=>{
        await day.locator('.hn-learn[data-step="'+key+'"]').waitFor();
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+key);
      };
      const advance=async key=>{
        await study.locator('.hn-turn .hn-next').click();await step(key);
      };
      const jump=async key=>{
        await study.locator('.hn-map summary').click();
        await study.locator('.hn-map select').selectOption(key);await step(key);
      };
      const menu=study.locator('.hn-map select');
      await step('bat-dau');
      assert.equal(await menu.locator('option').count(),13);
      assert.equal(await day.locator('.hanoi-clock').isVisible(),false);
      assert.equal(await day.locator('.hn-notes').isVisible(),false);
      assert.equal(await day.locator('.hn-sessions').isVisible(),false);
      assert.equal(await study.locator('.hn-pace').count(),0);
      assert.doesNotMatch(await day.innerText(),/15 phút|5 phần/);
      assert(await day.evaluate(n=>n.querySelector('.hn-learn').compareDocumentPosition(n.querySelector('.hanoi-clock')) & Node.DOCUMENT_POSITION_FOLLOWING));
      await study.locator('.hn-mini button').nth(1).click();
      assert.match(await study.locator('.hn-mini p').innerText(),/Thử lại/);
      await study.locator('.hn-mini button').first().click();
      assert.match(await study.locator('.hn-mini p').innerText(),/Đúng rồi/);
      await study.locator('.hn-detour>summary').click();
      assert.match(await study.locator('.hn-detour blockquote').innerText(),/Phương Đình/);
      await advance('y-1');
      assert.equal(await study.locator('.hn-fact').innerText(),guides.temple[0].vi);
      await study.locator('.hn-anchor button').click();
      assert.deepEqual(await study.locator('.hn-chunk b').allTextContents(),['Tutti','dovevano scendere da cavallo','per rispetto.']);
      await advance('nghe-1');
      await page.goBack();await step('y-1');
      await page.goForward();await step('nghe-1');
      assert.equal(await study.locator('.hn-anchor').count(),1);
      assert(!await study.locator('.hn-passage').isVisible());
      await study.locator('.hn-long summary').click();
      assert.equal(await study.locator('.hn-para p').innerText(),guides.temple[0].paras[0]);
      await study.getByText('Đoạn sau ›').click();
      await page.reload();await step('nghe-1');
      await study.locator('.hn-long summary').click();
      assert.equal(await study.locator('.hn-para p').innerText(),guides.temple[0].paras[1]);
      await advance('nho-1');
      assert(!(await study.locator('.hn-fact').isVisible()));
      assert.equal(await study.locator('h3').innerText(),guides.temple[0].question);
      await study.locator('.hn-content textarea').fill('Una frase di prova');
      await study.getByText('Xem lại kiến thức và câu mẫu').click();
      assert(await study.locator('.hn-fact').isVisible());
      await study.getByText('Đánh dấu đã học').click();
      assert.equal((await read()).study.temple.done[0],true);
      assert(!(await read()).calendar?.trialStops);
      await page.goto(root+'#studio');
      await banner.click();
      assert.match(await day.locator('.hn-resume-lesson').innerText(),/Tự nhớ/);
      await day.locator('.hn-resume-lesson').click();await step('nho-1');
      assert.equal(await study.locator('.hn-content textarea').inputValue(),'Una frase di prova');
      for(const k of ['1b','1c']){
        await advance('y-'+k);await advance('nghe-'+k);await advance('nho-'+k);
        assert.equal(await study.locator('.hn-content textarea').inputValue(),'');
      }
      await advance('noi');
      assert(await day.locator('.hanoi-clock').isVisible());
      await study.getByText('Gợi ý từng phút bằng tiếng Ý').click();
      assert.equal(await study.locator('.hn-anchor').count(),3);
      assert.equal((await read()).study.temple.part,3);
      await day.getByRole('button',{name:'Bắt đầu nói',exact:true}).click();
      await page.clock.fastForward(177000);
      const confirm=day.getByRole('button',{name:'Xác nhận lượt vừa nói đủ 3 phút'});
      assert(await confirm.isDisabled());
      await page.clock.fastForward(4000);await confirm.click();
      assert(!(await read()).literature.longStops.temple);
      await advance('sua');
      await day.locator('#hn-daily-note').fill('ripetere');
      await page.reload();await step('sua');
      assert.equal(await day.locator('#hn-daily-note').inputValue(),'ripetere');
      await day.locator('.hn-notes>details:last-child>summary').click();
      assert(await day.locator('.hn-notes>details:last-child').evaluate(n=>n.open));
      await advance('xong');await checkAll();
      assert.match(await day.locator('.hn-progress').textContent(),/✓/);
      await page.goto(root+'#studio');
      await banner.click();
      assert.equal(await day.locator('.hn-resume-lesson').getAttribute('href'),'#tour-ha-noi-3012/lich/14/tiep');
      await day.locator('.hn-resume-lesson').click();await step('bat-dau');
      assert.match(await study.locator('.hn-map').textContent(),/Về mốc đã mở/);
      await day.locator('.hn-picker>summary').click();
      await day.locator('.hn-list a[data-day="13"]').click();
      await step('xong');
      await study.locator('.hn-finish a').first().click();await step('bat-dau');
      for(const [i,s] of talks.entries()){
        if(i)await show(14+i);
        await step('bat-dau');
        assert.equal(await day.locator('h1').innerText(),s.title);
        const parts=guides[s.id];
        assert.equal(await menu.locator('option').count(),5+3*parts.length);
        assert.match(await study.locator('.hn-place').innerText(),/Bắt đầu/);
        assert.deepEqual(await study.locator('.hn-route a').allTextContents(),parts.map(p=>p.place));
        if(i===0){
          await study.locator('.hn-route>summary').click();
          await study.locator('.hn-route a').last().click();await step('y-5e');
          assert.equal(await study.locator('.hn-route a[aria-current]').textContent(),parts.at(-1).place);
          await page.goBack();await step('bat-dau');
        }
        await study.locator('.hn-mini button').nth(foundations.starts[s.id][6]).click();
        assert.match(await study.locator('.hn-mini p').innerText(),/Đúng rồi/);
        for(let k=0;k<parts.length;k++){
          const p=parts[k];
          await advance('y-'+p.key);
          assert.equal(await study.locator('h2').first().innerText(),p.place);
          assert.equal(await study.locator('.hn-drill-link').getAttribute('href'),'#tour-ha-noi-3012/doc-lai/'+s.id+'-'+p.key);
          assert.equal(await study.locator('.hn-fact').innerText(),parts[k].vi);
          assert.deepEqual(await study.locator('.hn-context').allTextContents(),parts[k].more||[]);
          assert.deepEqual(await study.locator('.hn-content>.hn-pair .hn-spoken[lang=it]').allTextContents(),parts[k].spoken);
          assert.equal(await study.locator('.hn-cite:visible').count(),0);
          assert.equal(await study.locator('.hn-direction blockquote').innerText(),parts[k].lead);
          assert.equal(await study.locator('.hn-direction p').innerText(),parts[k].translation);
          assert.equal(await study.locator('.hn-route a[aria-current]').textContent(),parts[k].place);
          assert.equal(await study.locator('.hn-anchor blockquote').innerText(),parts[k].anchor);
          assert.equal((await study.locator('.hn-chunk b').allTextContents()).join(' '),parts[k].anchor);
          assert.deepEqual(await study.locator(':scope>.hn-refs .hn-cite').evaluateAll(a=>a.map(e=>e.getAttribute('href'))),parts[k].sources.map(key=>sources[key][2]));
          await advance('nghe-'+p.key);
          assert.equal(await study.locator('h2').first().innerText(),p.place);
          assert.equal(await study.locator('.hn-direction blockquote').innerText(),p.lead);
          if(i===0&&k===0){
            await study.locator('.hn-turn .hn-next').click();await page.reload();await step('nghe-1');
            assert.equal(await study.locator('.hn-passage .hn-para p').innerText(),p.paras[1]);
            await study.locator('.hn-lines button').click();
          }
          for(const text of p.paras){
            assert.equal(await study.locator('.hn-passage .hn-para p').innerText(),text);
            await study.locator('.hn-turn .hn-next').click();
          }
          await step('nho-'+p.key);
          assert.equal(await study.locator('h3').first().innerText(),p.question);
          assert.equal(await study.locator('.hn-at-stop a[aria-current]').innerText(),'Tự kể');
          if(k+1<parts.length)assert((await study.locator('.hn-turn .hn-next').innerText()).includes(parts[k+1].place));
        }
        await advance('dap');await advance('noi');
        await study.locator('details:has(> .hn-pace)>summary').click();
        assert((await study.locator('.hn-pace strong').innerText()).includes('≈ '+Math.floor(Math.round(wordCount(parts)*60/100)/60)+' phút'));
        if(i===0){
          await study.locator('.hn-pace select').selectOption('120');
          assert.match(await study.locator('.hn-pace p').innerText(),/chỉ là ước tính/);
          await study.locator('.hn-pace select').selectOption('150');
          assert((await study.locator('.hn-pace p').innerText()).includes('thiếu khoảng '+(15*150-wordCount(parts))+' từ'));
          await page.reload();await step('noi');
          await study.locator('details:has(> .hn-pace)>summary').click();
          assert.equal(await study.locator('.hn-pace select').inputValue(),'150');
          await study.locator('.hn-pace select').selectOption('100');
        }
        await study.getByText('Đọc liền cả tuyến').click();
        await study.locator('.hn-full .hn-para').first().waitFor();
        assert.deepEqual(await study.locator('.hn-full .hn-para p').allTextContents(),parts.flatMap(p=>p.paras));
        await study.locator('.hn-bonus>summary').click();
        assert.equal(await study.locator('.hn-bonus-fact').innerText(),parts.find(p=>p.extra).extra.vi);
        assert.equal(await study.locator('.hn-bonus[open] .hn-spoken').innerText(),parts.find(p=>p.extra).extra.spoken);
        assert.deepEqual(await study.locator('.hn-bonus[open] .hn-bonus-para p').allTextContents(),parts.find(p=>p.extra).extra.paras);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow reading '+s.id);
        await jump('nho-'+parts.at(-1).key);await advance('dap');
        assert.equal(await day.locator('.hn-story a').count(),3);
        assert.equal(await day.locator('dt').count(),3);
        assert.equal(await day.locator('.hanoi-speaking-block').count(),5);
        await study.getByText('Ôn thêm từ vựng và chuyện kể ngắn').click();
        await day.locator('.hn-story summary').first().click();
        assert.equal(await day.locator('.hn-story[open] blockquote').innerText(),workshops[s.id].paragraphs[0].it);
        await day.locator('.hn-story summary').first().click();
        if(i===0){
          await advance('noi');await manual(14);assert(!(await read()).literature.longStops.temple);
          await manual(15);assert((await read()).literature.longStops.temple.done);
          await advance('sua');await advance('xong');await checkAll();
          assert.match(await day.locator('.hn-progress').textContent(),/✓/);
        }else await jump('y-5');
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
      assert.deepEqual(await day.locator('.hn-walk a').evaluateAll(links=>links.map(a=>a.hash)),
        talks.flatMap((s,i)=>guides[s.id].map((p,j)=>'#tour-ha-noi-3012/lich/'+(i+14)+'/y-'+p.key)));
      assert.deepEqual(await day.locator('.hn-pocket>blockquote').allTextContents(),talks.map(s=>s.guide.brief));
      assert.equal(await day.locator('[data-ai-task]').count(),0);
      await page.evaluate(()=>navigator.serviceWorker.ready);
      await page.waitForFunction(()=>Boolean(navigator.serviceWorker.controller));
      await ctx.setOffline(true);await page.reload();
      await day.locator('.hn-pocket>summary').last().click();
      await day.locator('.hn-pocket[open] .hn-walk summary').click();
      assert.deepEqual(await day.locator('.hn-walk[open] blockquote').allTextContents(),guides['ngoc-son'].map(p=>p.lead));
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
      await show(23);await page.reload();
      assert.equal(await study.locator('.hn-fact').innerText(),guides['ngoc-son'].find(p=>p.key==='5').vi);
      await jump('noi');
      await study.locator('details:has(> .hn-pace)>summary').click();
      await study.getByText('Đọc liền cả tuyến').click();
      assert.equal(await study.locator('.hn-full .hn-para p').last().innerText(),guides['ngoc-son'].at(-1).paras.at(-1));
      await show(27);assert.match(await day.locator('.hanoi-speaking').innerText(),/150\/150/);
      assert.equal(await page.evaluate(()=>localStorage.getItem('italiano-intensive-2026-v1')),original);
      assert.deepEqual(errors,[]);
      await ctx.close();
      console.log('PASS '+width+'px · Vietnam date · 18 sessions · 74 landmarks · recall and reading pace · stories and sources · 3/15/150 minutes · rehearsal isolation · offline pocket guide');
    }
  } finally {await browser.close();}
}
run().catch(err=>{console.error(err);process.exitCode=1;});
