// node tests/hanoi-guest-listening.cjs http://127.0.0.1:8000/
// Verify the exact text sent to the speech API. No audio, network grader or microphone required.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const full=require('../hanoi-continuous.js');
const root=(process.argv[2]||'http://127.0.0.1:8000/')+'#tour-ha-noi-3012/';
const transfer=require('../hanoi-transfer.js');
const pickup=full[0].parts;
assert.deepEqual(transfer.exchange.map(a=>a[1]).join(' '),pickup[1][3]);
assert.match(pickup[1][1],/29\/12\/2026.*7h30–14h.*6\.000\.000 đ\/phòng/);
assert.match(pickup[1][2],/khách sạn.*một phòng.*Sapphire.*giường đôi.*phố cổ.*7h30.*14h.*bữa sáng.*6 triệu.*lễ tân.*tiền mặt.*cả ngày.*Hà Trung/);
assert.match(pickup[1][3],/direttamente in hotel.*se il servizio è disponibile.*una sola camera.*Sapphire.*letto matrimoniale.*vista sul Quartiere Antico.*sette e mezza circa.*due del pomeriggio.*colazione inclusa.*sei milioni di dong per la camera.*direttamente alla reception.*Se volete pagare in contanti.*giornata libera.*autorizzato.*Hà Trung/);
assert.doesNotMatch(pickup[1][3],/a persona|solo in contanti|sicuramente|migliore/i);
assert.match(pickup[6][3],/Sapphire.*colazione è già inclusa.*check-in normale.*Se vi va di mangiare fuori/);
assert.match(pickup[10][3],/Sapphire.*dove fare colazione.*check-in normale/);
const tour=full.flatMap(c=>c.parts.map(a=>a[3])).join(' ');
assert.doesNotMatch(tour,/Esatto, alle otto|osò dire di no a un re|già all’ombra|Come sia arrivata nelle sue mani/);
assert.match(tour,/Trần Dụ Tông non accolse la richiesta.*lasciò il suo incarico/i);
assert.match(tour,/Tartaruga d’Oro.*Torre della Tartaruga.*un altro isolotto.*esemplari/);

async function run(){
  const browser=await chromium.launch({
    executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    proxy:process.env.PLAYWRIGHT_TEST_PROXY?{server:process.env.PLAYWRIGHT_TEST_PROXY}:undefined
  });
  try {
    for(const [route,book] of [['doc-lien',full],['tom-tat',full.brief]]){
      const p=await browser.newPage({viewport:{width:390,height:844}});
      const key='italiano-hanoi-tour-20261230-v1-continuous'+(route==='tom-tat'?'-brief':'');
      const errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      let count=0,utterances=0;
      async function listen(c,rows){
        const start=rows[0][0].split(' ')[0];
        const end=rows.at(-1)[0].split(' ')[0];
        await p.goto(root+route+'/'+c.id+'/'+start,{waitUntil:'domcontentloaded'});
        await p.waitForFunction(([k,id,part])=>{
          const cursor=JSON.parse(localStorage.getItem(k));
          return cursor?.id===id&&cursor?.part===part;
        },[key,c.id,start],{timeout:6000});
        await p.evaluate(()=>{
          window.spoken=[];
          window.say=(text,rate,fail,done)=>{spoken.push(text);queueMicrotask(done);};
        });
        await p.locator('.hn-book-play').click();
        await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
        const [sent,cursor]=await p.evaluate(k=>[spoken,JSON.parse(localStorage.getItem(k))],key);
        assert.equal(sent.join(' '),rows.map(a=>a[3]).join(' '),route+'/'+c.id+'/'+start);
        assert.deepEqual(cursor,{id:c.id,part:end},'position after playback '+route+'/'+c.id+'/'+start);
        count+=rows.length;
        utterances+=sent.length;
      }
      const airport=book[0],rows=airport.parts;
      await listen(airport,[...rows.slice(0,6),...rows.slice(10,14)]);
      await listen(airport,rows.slice(6,8));
      for(const i of [8,9,14])await listen(airport,[rows[i]]);
      for(const c of book.slice(1,-1))await listen(c,c.parts);
      const last=book.at(-1);
      for(const row of last.parts)await listen(last,[row]);
      assert.deepEqual(errors,[]);
      assert.equal(count,book===full?233:54);
      console.log('PASS',route,count,'passages,',utterances,'speech calls, branches and bookmarks');
      await p.close();
    }
  } finally {await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1});
