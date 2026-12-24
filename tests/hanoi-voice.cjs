// node tests/hanoi-voice.cjs http://127.0.0.1:8000/
// Real Chromium MediaRecorder with a generated tone. No physical microphone or live AI.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {randomUUID}=require('node:crypto');
const root=process.argv[2]||'http://127.0.0.1:8000/';
const tour='#tour-ha-noi-3012',key='italiano-hanoi-tour-20261230-v1';
const grade='italiano-tour-ai-v1:voice-temple-1';
const review=tour+'/doc-lai/temple-1',lesson=tour+'/lich/14/y-1';
async function run(){
  const browser=await chromium.launch({
    executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    proxy:process.env.PLAYWRIGHT_TEST_PROXY?{server:process.env.PLAYWRIGHT_TEST_PROXY}:undefined
  });
  try{
    for(const width of [390,1280]){
      const ctx=await browser.newContext({viewport:{width,height:844}});
      const page=await ctx.newPage(),errors=[],calls=[];
      page.setDefaultTimeout(12000);
      page.on('pageerror',e=>errors.push(e.message));
      await ctx.route('https://generativelanguage.googleapis.com/**',async route=>{
        const request=route.request();
        if(request.method()!=='POST')return route.fulfill({status:204});
        const data=request.postDataJSON().contents[0].parts;
        calls.push(data);
        const silent=calls.length===2;
        const result={status:silent?'insufficient_evidence':'graded',kind:'audio',
          transcript:silent?[]:[{words:'Buongiorno a tutti.',supports:['c1','c2','c3']}],
          criteria:['c1','c2','c3'].map(id=>({id,score:silent?null:3,feedback:silent?'Chưa nghe đủ.':'Nghe lại âm đôi trong tutti.'})),
          corrections:[],next_steps:['Thử đọc chậm lại.'],limitations:[]};
        await route.fulfill({json:{candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify(result)}]}}]}});
      });
      await page.addInitScript(()=>{
        window.tracks=[];
        const getUserMedia=async()=>{
          if(window.denied)throw Error('test denial');
          const ctx=window.toneContext||=new AudioContext();
          await ctx.resume();
          const source=ctx.createOscillator(),dest=ctx.createMediaStreamDestination();
          source.connect(dest);source.start();source.stop(ctx.currentTime+5);
          window.tracks.push(...dest.stream.getTracks());
          if(window.hold)await new Promise(r=>window.grant=r);
          return dest.stream;
        };
        Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{getUserMedia}});
      });
      const voice=page.locator('.lesson-voice:visible'),toggle=voice.locator(':scope>summary');
      const btn=name=>voice.getByRole('button',{name,exact:true});
      const mic=voice.locator('.voice-controls'),preview=voice.locator('audio');
      const check=voice.locator('fieldset > .ai-consent input');
      const send=btn('Gửi chấm phát âm');
      const state=()=>page.evaluate(k=>localStorage.getItem(k),key);
      const ended=()=>page.waitForFunction(()=>tracks.length&&tracks.every(t=>t.readyState==='ended'));
      async function go(hash,id){
        await page.goto(root+hash);
        await page.locator('.lesson-voice[data-voice="'+id+'"]:visible').waitFor();
        assert.equal(await voice.count(),1);
      }
      async function open(){
        await toggle.click();await mic.waitFor();await voice.locator('#tour-ai-settings').waitFor();
        assert.equal(await voice.locator('textarea,select').count(),0);
        assert.equal(await page.locator('#tour-ai-settings').count(),1);
        assert.equal(await voice.locator('#tour-ai-settings').count(),1);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      }
      async function take(button){
        await btn(button).click();
        await btn('Dừng thu').waitFor();
        assert(await send.isDisabled());
        await page.waitForTimeout(620);
        await btn('Dừng thu').click();await btn('Thu lại').waitFor();
        await ended();await preview.waitFor();
        assert(await send.isEnabled());assert(!await check.isChecked());
        assert(await voice.getByText('Tải bản ghi về máy',{exact:true}).isVisible());
        return preview.getAttribute('src');
      }
      await go(lesson,'temple-1');
      const pairs=page.locator('.hn-content>.hn-pair');
      const second=pairs.nth(1);
      await second.getByText('Thu đoạn này').click();await mic.waitFor();
      assert.equal(await voice.locator('.voice-sample p').innerText(),await second.locator('.hn-spoken').innerText());
      assert((await mic.boundingBox()).y<700);
      const before=await state();
      const first=await take('Bắt đầu thu');
      await preview.evaluate(async audio=>{await audio.play();audio.pause();});
      await check.check();
      assert.notEqual(first,await take('Thu lại'));
      await send.click();
      assert.equal(calls.length,0);
      assert(await voice.locator('#tour-gemini-key').isVisible());
      await page.waitForFunction(()=>!document.querySelector('#tour-gemini-key').disabled);
      await voice.locator('#tour-gemini-key').fill(randomUUID());
      await voice.locator('#tour-free-tier').check();await voice.locator('#session-gemini').click();
      await send.click();assert.equal(calls.length,0);
      await check.check();await send.click();
      await voice.getByText('Phát âm · AI chấm 9/12',{exact:true}).waitFor();
      assert.equal(calls.length,1);
      assert.equal(calls[0][1].inlineData.mimeType,'audio/wav');
      assert(calls[0][1].inlineData.data.startsWith('UklGR'));
      const submission=JSON.parse(calls[0][0].text);
      assert.equal(submission.learner_text,'');assert.equal(submission.kind,'audio');
      assert.match(submission.task,/pronunciation/);
      assert.match(submission.criteria[1].description,/Trọng âm/);
      assert(!await check.isChecked());assert.equal(await state(),before);
      const stored=await page.evaluate(k=>localStorage.getItem(k),grade);
      assert(!stored.includes('blob:')&&!stored.includes('UklGR'));
      assert.equal(await page.evaluate(()=>localStorage.getItem('italiano-tour-ai-v1:stage-literature')),null);
      await go(tour+'/lich/14/y-1b','temple-1b');await open();
      assert(!await preview.isVisible());assert(!await voice.getByRole('heading',{name:'Phát âm · AI chấm 9/12',exact:true}).count());
      await go(review,'temple-1');
      await open();await preview.waitFor();
      await btn('Thu lại').click();await btn('Dừng thu').waitFor();await page.waitForTimeout(350);
      await page.locator('.hn-review button.hn-next').click();await ended();
      for(let n=0;n<2;n++)await page.locator('.hn-review button.hn-next').click();
      await page.locator('.hn-review .hn-tip').waitFor();await open();
      await preview.waitFor();assert(await voice.getByRole('heading',{name:'Phát âm · AI chấm 9/12',exact:true}).isVisible());
      const due=await state();
      await voice.getByText('Dùng tệp có sẵn',{exact:true}).click();
      await voice.locator('input[type=file]').setInputFiles(path.resolve(__dirname,'../mau.webm'));
      await check.check();await send.click();
      await voice.getByText('Chưa đủ bằng chứng để chấm',{exact:true}).waitFor();
      assert(!await voice.getByRole('heading',{name:'Phát âm · AI chấm 9/12',exact:true}).count());assert.equal(await state(),due);
      await go(tour+'/don-khach/san-bay','airport-san-bay');await open();
      assert(!await preview.isVisible());
      await page.evaluate(()=>window.denied=true);await btn('Bắt đầu thu').click();
      await voice.getByText(/Không mở được micro/).waitFor();
      await page.evaluate(()=>{window.denied=false;window.hold=true;});
      await btn('Bắt đầu thu').click();await page.waitForFunction(()=>window.grant);
      await toggle.click();await page.waitForFunction(()=>!document.querySelector('.lesson-voice #tour-ai-settings'));
      await page.evaluate(()=>{window.hold=false;window.grant();});await ended();await open();
      await btn('Bắt đầu thu').click();await btn('Dừng thu').waitFor();
      await page.waitForTimeout(620);
      const airportCard=page.locator('.hn-transfer .hn-card');
      await page.locator('.hn-transfer .hn-turn .hn-next').click();await ended();
      await airportCard.getByText('Thu đoạn này').click();await mic.waitFor();
      const shortLine=voice.locator('.voice-sample[open] p');
      await shortLine.waitFor();
      assert.equal(await shortLine.innerText(),await airportCard.locator('.hn-spoken').innerText());
      await preview.waitFor();const airportTake=await preview.getAttribute('src');
      await page.locator('.hn-transfer .hn-pause').click();
      await page.getByRole('heading',{name:'Tạm nghỉ'}).waitFor();
      await page.locator('.hn-transfer .hn-next').click();
      await page.locator('.hn-transfer [data-card="2"]').waitFor();
      await open();assert.equal(await preview.getAttribute('src'),airportTake);
      await btn('Thu lại').click();await btn('Dừng thu').waitFor();
      await go(tour+'/don-khach/thuc-hanh','airport-thuc-hanh');await ended();
      await open();assert(!await preview.isVisible());
      await toggle.click();
      await page.waitForFunction(()=>document.querySelector('.hn-transfer .hn-content #tour-ai-settings'));
      await go(tour+'/lich/14/xong','day-14');await open();
      await go(tour+'/lich/30','day-30');await open();
      await go(tour+'/hoc/welcome/4','stage-welcome');await open();
      await go('#bai/I58/tong-ket','I58');await open();
      await go('#bai-doc/al-lago','reading-al-lago');await open();
      await go(review,'temple-1');await page.reload();await open();
      assert(!await preview.isVisible());await voice.getByText('Chưa đủ bằng chứng để chấm',{exact:true}).waitFor();
      await page.evaluate(()=>navigator.serviceWorker.ready);await ctx.setOffline(true);
      await page.reload();await open();await take('Bắt đầu thu');
      assert.equal(calls.length,2);assert.deepEqual(errors,[]);
      // Check the actual end screens, including lessons with no previous attempts.
      const counts=await page.evaluate(base=>{
        function verify(hash,id){
          history.replaceState(null,'',hash);window.dispatchEvent(new HashChangeEvent('hashchange'));
          const cards=document.querySelectorAll('.lesson-voice');
          if(cards.length!==1||cards[0].dataset.voice!==id||!cards[0].offsetHeight)
            throw Error('Missing recorder at '+hash);
        }
        const ids=Array.from(document.querySelectorAll('.hn-review select option'),o=>o.value);
        for(const id of ids)verify(base+'/doc-lai/'+id,id);
        for(const [j,stop] of HanoiTalks.entries()){
          for(const {key} of HanoiGuides[stop.id]){
            for(const view of ['y','nghe','nho'])verify(base+'/lich/'+(14+j)+'/'+view+'-'+key,stop.id+'-'+key);
          }
        }
        for(const scene of HanoiTransfer.scenes)verify(base+'/don-khach/'+scene.id,'airport-'+scene.id);
        for(let day=13;day<=30;day++)verify(base+'/lich/'+day+(day<=23?'/xong':'/tiep'),'day-'+day);
        for(let day=20;day<=30;day++)verify(base+'/lich/'+day,day===30?'day-30':'sprint-'+(day<23?24:day));
        for(const lesson of HanoiLessons)verify(base+'/hoc/'+lesson.id+'/4','stage-'+lesson.id);
        for(const article of StudioLessons)verify('#bai-doc/'+article.id,'reading-'+article.id);
        for(let n=1;n<=58;n++)verify('#bai/I'+n+'/tong-ket','I'+n);
        return [ids.length,HanoiTalks.length,HanoiTransfer.scenes.length,HanoiLessons.length,StudioLessons.length];
      },tour);
      assert.deepEqual(counts,[82,10,8,9,6]);assert.deepEqual(errors,[]);
      await ctx.close();
      console.log('PASS '+width+'px · live MediaRecorder on synthetic audio, replay, retake, consent, mocked grading, silence, denial, navigation, review, airport, summary and offline');
    }
  }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
