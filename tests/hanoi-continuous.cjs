// node tests/hanoi-continuous.cjs http://127.0.0.1:8000/
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const chapters=require('../hanoi-continuous.js');
const guides=require('../hanoi-guides.js');
const stops=require('../hanoi-talks.js');
const root=process.argv[2]||'http://127.0.0.1:8000/';
const tour='#tour-ha-noi-3012',book=tour+'/doc-lien',key='italiano-hanoi-tour-20261230-v1';
const savedKey=key+'-continuous';
const ids=c=>c.parts.flatMap(p=>p[0].split(' ')).filter(k=>!/[~+]/.test(k));
const translations=require('../hanoi-narration.js');
const {brief}=chapters;
const spoken=c=>c.parts.map(p=>p[3]).join(' ');
const story=c=>c.parts.filter(p=>['ha-noi','ha-noi~1'].includes(p[0])).map(p=>p[3]).join(' ');
const dates=s=>s.replaceAll('milletrecentoquattro','1.304').replaceAll('trecentoundici','311')
  .replace('negli anni Settanta di quel secolo','1870').match(/\d{3,4}/g);
assert.deepEqual(chapters.map(c=>c.id),['airport',...stops.map(s=>s.id),'closing']);
for(const c of [...chapters,...brief]){
  if(guides[c.id])assert.deepEqual(ids(c),guides[c.id].map(p=>p.key));
  for(const [,title,vi,it] of c.parts){
    assert(vi.length>90&&it.length>90&&vi!==it,title);
    assert.deepEqual(dates(vi),dates(it),c.id+title);
  }
}
assert.equal(brief.flatMap(c=>c.parts).length,54);
assert.equal(chapters.flatMap(c=>c.parts).length,233);
// A guide introduces the person before pointing out the construction.
function checkStoryOrder(text, cues) {
  let pos=0;
  for (const cue of cues) {
    const at=text.indexOf(cue,pos);
    assert(at>=0,'Missing or misplaced story cue: '+cue);
    pos=at+cue.length;
  }
}
for(const edition of [chapters,brief]){
  const text=id=>spoken(edition.find(c=>c.id===id));
  checkStoryOrder(text('square'),['Hồ Chí Minh','primo presidente','Bác Hồ','48','Ba Đình']);
  checkStoryOrder(text('mausoleum'),['Hồ Chí Minh','cremazione','salma','colonne','tetto']);
}
const script=id=>spoken(chapters.find(c=>c.id===id));
checkStoryOrder(script('square'),['Bác Hồ','1890','1911','1919','1930','1941','Hàng Ngang','2 settembre 1945','Nguyễn Dực','Trần Huy Liệu','Bảo Đại','1954','1969']);
checkStoryOrder(script('stilt-house'),['Casa 54','Mai Xuân Khiêm','tre pesci rossi','Nguyễn Sinh Sắc','Vũ Kỳ','Tố Hữu','2023']);
checkStoryOrder(script('hoan-kiem'),['Lê Lợi','1418','Lam Sơn','1428','Tartaruga d’Oro','Tháp Rùa']);
checkStoryOrder(script('ngoc-son'),['Văn Xương','Trần Hưng Đạo','1288','Hạ Mã']);
for(const c of chapters.slice(1,-1)){
  assert.doesNotMatch(spoken(c),/tre cartoline|piccolo esercizio|seconda cartolina|facciamo per un momento la parte|problema di arredamento|vi propongo un gioco|proviamo a dare un ordine/i);
}
const pickup=chapters[0].parts;
assert.deepEqual(pickup.slice(0,3).map(p=>p[0]),['san-bay hanh-ly','hanh-ly~doi-tien','len-xe']);
assert.match(pickup[1][2],/đổi euro.*Sóng Việt.*tỷ giá.*phí.*ngân hàng.*khách sạn/);
assert.match(pickup[1][3],/euro in dong vietnamiti.*Terminal 2.*ala est.*Sóng Việt.*tasso di cambio.*commissioni.*cento euro.*banca vicino all’hotel/);
assert.doesNotMatch(pickup[1][3],/migliore|sempre aperto|24 ore|https/i);
const exchangeUrl=require('../hanoi-history.js').airportExchange[2];
assert.deepEqual(pickup.slice(3,5).map(p=>p[0]),['len-xe~toi','len-xe~chay']);
assert.match(pickup[3][2],/29.12.*massage.*18h30.*bữa tối.*mấy giờ.*spa.*nhà hàng/i);
assert.match(pickup[3][3],/massaggio alle diciotto e trenta.*a che ora preferireste cenare.*centro massaggi e il ristorante/i);
assert.match(pickup[4][3],/vegetariano o vegano.*allergici.*uova e latticini/);
assert.match(pickup[11][1],/lễ tân The Oriental Jade.*nói với đoàn/);
assert.match(pickup[11][3],/scheda SIM è un piccolo omaggio per il vostro gruppo.*A chi di voi posso consegnarla/);
assert.equal(pickup.filter(p=>/\bSIM\b/.test(p[3])).length,1);
assert.doesNotMatch(pickup[11][3],/reception|consegnarmela/);
assert.equal(pickup[12][0],'le-tan~duong');
for(const text of pickup[12].slice(2)){
  assert.match(text,/Hàng Trống.*Hàng Gai.*Hàng Đào.*Hàng Bạc.*Mã Mây/);
  assert.match(text,/61.*Hàng Bạc.*Hàng Bồ.*Bát Đàn.*Phùng Hưng.*93.*Viet Rice Essence/);
  assert.match(text,/Viet Rice Essence.*Bát Đàn.*Hàng Bồ.*Hàng Đào.*Hàng Gai.*Hàng Trống.*92–94/);
  assert.doesNotMatch(text,/https|\d{8}/);
}
assert.match(pickup[12][3],/sulla mappa.*per conto vostro.*Serene Signature Spa.*diciotto e trenta.*posizione/);
assert.doesNotMatch(spoken(chapters[0]),/hotel Aurora|\[giờ\]/);
assert.deepEqual(pickup,brief[0].parts);
const arrival=pickup.find(p=>p[0]==='ha-noi');
assert.match(arrival[1],/khoảng 6h/);
assert.match(arrival[2],/sáng nay.*14h.*gửi hành lý.*Hoàn Kiếm/);
assert.match(arrival[3],/mattinata libera.*due del pomeriggio.*se le camere sono già pronte.*lasciare i bagagli.*Hoàn Kiếm.*colazione/);
assert.doesNotMatch(story(chapters[0]),/domattina|fuso orario|dopo tutta questa passeggiata/i);
assert.doesNotMatch(spoken(chapters[0]),/ricevuto tutti la chiave|VietinBank/);
assert.match(pickup.find(p=>p[0]==='sap-den le-tan')[3],/due del pomeriggio.*lasciare qui i bagagli/);
for(const c of chapters.slice(1,-1)){
  const pairs=[],v=translations[c.id];
  for(const g of guides[c.id]){
    const collect=(k,src)=>{
      assert.equal(src.length,v[k].length);
      return src.map((it,i)=>[v[k][i],it]);
    };
    const main=collect(g.key,g.paras);
    const extra=g.extra?collect(g.key+'+',g.extra.paras):[];
    if(c.id==='academy'&&g.key==='3')extra.push(main.pop());
    pairs.push(...main,...extra);
  }
  for(const idx of [0,1]){
    assert.equal(c.parts.map(p=>p[2+idx]).join(' '),pairs.map(p=>p[idx]).join(' '),c.id);
    assert.equal(new Set(pairs.map(p=>p[idx])).size,pairs.length);
  }
  assert.equal(c.count,spoken(c).trim().split(/\s+/u).length);
  assert(c.count>=15*120,c.id);
  assert.equal(new Set(c.parts.map(p=>p[0])).size,c.parts.length);
}
assert.match(story(chapters[0]),/Hoàn Kiếm.*phở.*caffè.*crema d’uovo.*cucchiaino.*specchiano.*Fiume Rosso.*1010.*leggenda.*Thăng Long.*1831.*nome della città/);
assert.doesNotMatch(pickup.filter(p=>p[0]!=='le-tan~duong').flat().join(' '),/argento|Hàng Bạc/);
assert.equal(story(brief[0]),story(chapters[0]));
assert.deepEqual(chapters[1].parts.slice(0,4).map(p=>p[0]),['1','1b','1c','1d']);
assert.doesNotMatch(chapters[1].parts[0].join(' '),/Tứ trụ|cổng|pilastri|porta |1070|1076/i);
assert.deepEqual(brief[1].parts.slice(0,4).map(p=>p[0]),['1','1b','1c','1d']);
assert.match(brief[1].parts[1][3],/pilastri.*fenici/);
assert.match(brief[1].parts[2][3],/Văn Miếu Môn.*Lê/);
assert.match(brief[1].parts[3][3],/Nguyễn.*1070/);
// Paragraph counts per printed page, from the two December PDF editions.
for(const [rows,sizes] of [
  [chapters.pagination.pages,'645344333442333333333323333332333333242333332334333333332333343233433334343'],
  [chapters.pagination.reviewPages,'6454343333333223']
]){
  assert.deepEqual(rows.map(x=>[x.page,x.line]),Array.from(sizes,(n,i)=>Array.from({length:Number(n)},(_,j)=>[i+2,j+1])).flat());
  assert.equal(new Set(rows.map(x=>x.uid)).size,rows.length);
}
assert.match(brief[2].parts[0][3],/1070.*1076.*1999.*2000/);
assert.match(brief[9].parts[0][3],/Secondo la leggenda/);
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
      assert.equal(await article.locator('.hn-paragraph:visible').count(),233);
      assert.equal(await article.locator('.hn-paragraph button').count(),0);
      assert.equal(await article.locator('.lesson-voice').count(),12);
      assert.equal(await article.locator('.hn-refs a:visible').count(),0);
      assert.equal(await article.locator('.hn-book-long').count(),0);
      for(const [lang,i] of [['vi',2],['it',3]]){
        const text=await article.locator('.hn-paragraph').evaluateAll((ps,lang)=>
          ps.map(p=>Array.from(p.querySelectorAll('p[lang='+lang+']'),q=>q.textContent).join(' ')),lang);
        assert.deepEqual(text,chapters.flatMap(c=>c.parts.map(p=>p[i])));
      }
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
      await pos('temple','5e');
      await go('airport');await p.evaluate(()=>spoken.length=0);await listen.click();
      assert.deepEqual(await p.evaluate(()=>spoken.join(' ')),chapters[0].parts.filter(p=>!p[0].startsWith('ha-noi')&&p[0]!=='welcome').map(p=>p[3]).join(' '));
      await p.goto(root+tour+'/lich/29');
      await p.locator('.hn-plan a[href$="/airport/len-xe~toi"]').click();
      await pos('airport','len-xe~toi');
      const note=article.locator('[data-part="len-xe~chay"] details');
      await note.locator('summary').click();
      assert.match(await note.innerText(),/Spa.*18h30[\s\S]*Nhà hàng.*\[giờ\]/);
      await p.goto(root+tour+'/lich/29');
      await p.locator('.hn-plan a[href$="/airport/le-tan~sim"]').click();
      await pos('airport','le-tan~sim');
      assert.equal(await article.locator('.hn-refs a[href="'+exchangeUrl+'"]').count(),1);
      for(const d of [24,29]){
        await p.goto(root+tour+'/lich/'+d);
        await p.locator('.hn-plan a[href$="/airport/hanh-ly~doi-tien"]').click();
        await pos('airport','hanh-ly~doi-tien');
        const exchange=article.locator('[data-part="hanh-ly~doi-tien"]');
        assert.equal(await exchange.getAttribute('data-page'),'2');
        assert.equal(await exchange.locator('p[lang=it]').innerText(),pickup[1][3]);
        await p.goto(root+tour+'/lich/'+d);
        await p.locator('.hn-plan a[href$="/airport/le-tan~duong"]').click();
        await pos('airport','le-tan~duong');
        const routes=article.locator('[data-part="le-tan~duong"]');
        assert.equal(await routes.locator('p[lang=it]').count(),4);
        const links=await routes.locator('.hn-walks a').evaluateAll(as=>as.map(a=>a.href));
        assert.deepEqual(links,require('../hanoi-transfer.js').walks.map(w=>w.href));
        const places=['92-94 Hàng Trống','61 Mã Mây','93 Phùng Hưng'];
        links.forEach((href,i)=>{
          const u=new URL(href);
          assert.equal(u.origin+u.pathname,'https://www.google.com/maps/dir/');
          assert.equal(u.searchParams.get('api'),'1');
          assert.equal(u.searchParams.get('travelmode'),'walking');
          assert(u.searchParams.get('origin').includes(places[i]));
          assert(u.searchParams.get('destination').includes(places[(i+1)%3]));
        });
      }
      for(const [i,route] of require('../hanoi-transfer.js').breakfast.entries()){
        for(const day of [24,29]){
          await p.goto(root+tour+'/lich/'+day);
          await p.locator('.hn-plan a[href$="/airport/'+route.key+'"]').click();
          await pos('airport',route.key);
        }
        const item=article.locator('[data-part="'+route.key+'"]');
        assert.equal(await item.getAttribute('data-page'),'3');
        assert.deepEqual(await item.locator('.hn-walks a').evaluateAll(as=>as.map(a=>a.href)),route.legs.map(l=>l.href));
        await p.evaluate(()=>spoken.length=0);await listen.click();
        assert.equal(await p.evaluate(()=>spoken.join(' ')),pickup[8+i][3]);
      }
      for(const [old,now] of [['ha-noi~3','ha-noi'],['ha-noi~2','ha-noi~1']]){
        await p.goto(root+book+'/airport/'+old);await pos('airport',now);
      }
      await p.goto(root+book+'/airport/ha-noi~1');await pos('airport','ha-noi~1');
      await p.evaluate(()=>spoken.length=0);await listen.click();
      assert.equal(await p.evaluate(()=>spoken.join(' ')),pickup[7][3]);
      await p.goto(root+book+'/airport/ha-noi');await pos('airport','ha-noi');
      await p.evaluate(()=>spoken.length=0);await listen.click();
      assert.equal(await p.evaluate(()=>spoken.join(' ')),story(chapters[0]));
      assert.equal(await p.evaluate(()=>HanoiTransfer.scenes.find(s=>s.id==='ha-noi').lines.slice(0,2).map(l=>l[0]).join(' ')),story(chapters[0]));
      assert.equal(await p.evaluate(()=>HanoiTransfer.scenes.find(s=>s.id==='ha-noi').quick.slice(0,18).map(l=>l[1]).join(' ')),story(chapters[0]));
      await go('temple');
      await p.evaluate(()=>{window.say=(text,r,err,done)=>{window.last=text;window.finish=done;};});
      await listen.click();await listen.click();
      assert(await p.evaluate(()=>{const before=last;finish();return last===before;}));
      for(const c of chapters.slice(1,-1)){
        await go(c.id);
        const section=article.locator('[data-chapter="'+c.id+'"]');
        assert.deepEqual(await section.locator('.hn-paragraph p[lang=it]:visible').allTextContents(),c.parts.map(p=>p[3]));
        assert.deepEqual(await section.locator('.hn-paragraph p[lang=vi]:visible').allTextContents(),c.parts.map(p=>p[2]));
        assert.equal(await section.locator('.hn-book-info span').textContent(),c.duration);
        if(c.id==='temple'){
          await section.locator('.hn-book-info a').click();await focus('temple');
          await article.locator('[data-chapter=temple] .hn-book-info a').getByText('Đọc đủ 15 phút').waitFor();
          assert.equal(await article.locator('.hn-paragraph:visible').count(),54);
          assert.deepEqual(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),savedKey),{id:'temple',part:'1'});
          await section.locator('.hn-book-info a').click();await focus('temple');
          await section.getByText(c.duration).waitFor();
        }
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
      await p.goto(root+book);await focus('mausoleum');
      await article.locator('[data-chapter=temple] [data-part="4"]').evaluate(el=>el.scrollIntoView());
      await pos('temple','4');assert.deepEqual(await read(),saved);
      await p.reload();await focus('temple');
      await p.waitForFunction(()=>Math.abs(document.querySelector('[data-chapter=temple] [data-part="4"]').getBoundingClientRect().top-106)<3);
      await p.goto(root+tour+'/lich/14/y-1c');await p.locator('.hn-open-text').click();
      await focus('temple');await pos('temple','1c');
      await p.goto(root+tour+'/don-khach/hen-gap');await p.locator('.hn-open-text').click();
      await focus('airport');await pos('airport','hen-gap');
      await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
      await ctx.setOffline(true);await p.goto(root+book+'/ngoc-son');await pos('ngoc-son','1');await p.reload();await focus('ngoc-son');
      await pos('ngoc-son','1');
      assert(await article.locator('[data-chapter=ngoc-son]').getByText(chapters[10].parts[0][3],{exact:true}).first().isVisible());
      assert.deepEqual(errors,[]);await ctx.close();
      console.log('PASS '+width+'px · one entry · 233 bilingual passages · 74 landmarks · branch audio · long readings · voice · bookmark · offline');
    }
  }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
