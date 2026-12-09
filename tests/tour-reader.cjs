// node tests/tour-reader.cjs [http://127.0.0.1:8000/] with Playwright and Chromium installed.
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const path=require('node:path');
const runtime=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES;
const {chromium}=require(runtime?path.join(runtime,'playwright'):'playwright');
const data=require('../hanoi-lessons.js');
const check=require('../teaching-kit/check-lessons.cjs');
const prefix='#tour-ha-noi-3012',key='italiano-hanoi-tour-20261230-v1';
const hash=(id,n)=>prefix+'/hoc/'+id+'/'+n;

async function run(){
  assert.equal(check(data),9);
  const ids=data.map(l=>l.id);
  assert.deepEqual(ids,['welcome','logistics','literature','hochiminh','tranquoc','oldquarter','lake','closing','rehearsal']);
  let server,browser,base=process.argv[2];
  try{
    if(!base){
      server=spawn('python3',['-u','-m','http.server','0','--bind','127.0.0.1','--directory',path.join(__dirname,'..')],{stdio:['ignore','pipe','ignore']});
      const [line]=await once(server.stdout,'data');base='http://127.0.0.1:'+line.toString().match(/port (\d+)/)[1]+'/';
    }
    browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,headless:true});
    for (const width of [390,1280]){
      const ctx=await browser.newContext({viewport:{width,height:840}});
      const page=await ctx.newPage(),errors=[];
      page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7000);
      let providerCalls=0;
      await ctx.route('https://generativelanguage.googleapis.com/**',route=>{providerCalls++;return route.abort();});
      await page.goto(base+prefix);
      const shell=page.locator('.hanoi-course'),reader=shell.locator('.hanoi-reader');
      const visibleHeadings=shell.locator('h1:visible,h2:visible');
      assert.equal(await visibleHeadings.count(),2);
      assert.equal(await shell.locator('input[type=file]:visible,textarea:visible').count(),0);
      await shell.getByRole('link',{name:'Bắt đầu học',exact:true}).click();
      for(const [i,lesson] of data.entries()){
        for(let step=1;step<=4;step++){
          await page.waitForURL('**/'+lesson.id+'/'+step);
          await reader.getByRole('heading',{name:lesson.title,exact:true}).waitFor().catch(error=>{throw Error(page.url()+' '+JSON.stringify(errors)+' '+error.message);});
          assert.equal(await reader.locator('.hanoi-step-body').getAttribute('data-step'),String(step));
          assert.equal(await reader.locator('[aria-current=step]').count(),1);
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,lesson.id+' horizontal overflow at '+width);
          if(step===1){
            assert.equal(await reader.locator('dt[lang=it]').count(),3);
            if(['literature','hochiminh','tranquoc','oldquarter','lake'].includes(lesson.id)){
              const facts=reader.locator('details').first();await facts.locator('summary').click();
              assert.match(await facts.locator('a').first().getAttribute('href'),/^https:\/\//);
            }
          }
          if(step===2){
            const meaning=reader.locator('.hanoi-model details').first();
            assert.equal(await meaning.locator('p').isVisible(),false);await meaning.locator('summary').click();
            assert(await meaning.locator('p').isVisible());assert.equal(await reader.locator('.hanoi-model blockquote').count(),lesson.model.length);
          }
          if(step===3){
            await reader.locator('.hanoi-choice').nth(1-lesson.right).click();
            assert.match(await reader.getByRole('status').textContent(),/Thử lại/);
            await reader.locator('.hanoi-choice').nth(lesson.right).click();
            assert.match(await reader.getByRole('status').textContent(),/Đúng/);
          }
          if(step!==4){await reader.getByRole('link',{name:'Tiếp tục',exact:true}).click();continue;}
          assert.equal(await reader.locator('.hanoi-step-body > ul li').count(),3);
          if(lesson.id==='rehearsal'){
            const deck=reader.locator('details').filter({has:page.getByText('Luyện khi khách ngắt lời',{exact:true})}).first();
            await deck.locator('summary').first().click();await deck.getByRole('button',{name:'Rút hai câu hỏi'}).click();
            const guests=await deck.locator('blockquote').allTextContents();assert.equal(new Set(guests).size,2);
            assert(guests.every(q=>data.slice(0,-1).some(l=>l.guest===q)));
          }
          if(i===2){
            const note=reader.locator('#hanoi-note-literature');await note.fill('Ôn mốc 1076.');
            await page.reload();await reader.waitFor();assert.equal(await note.inputValue(),'Ôn mốc 1076.');
            await shell.getByRole('link',{name:'← Lộ trình siêu cấp tốc',exact:true}).click();
            await shell.getByRole('link',{name:'Tiếp tục',exact:true}).click();await page.waitForURL('**/literature/4');
            await reader.getByText('Ghi âm, nộp bài hoặc đọc nhận xét',{exact:true}).click();
            const task=reader.locator('[data-ai-task="stage-literature"]'),file=task.locator('input[type=file]');
            await file.setInputFiles({name:'practice.wav',mimeType:'audio/wav',buffer:Buffer.from('RIFF')});
            await shell.getByRole('link',{name:'← Lộ trình siêu cấp tốc',exact:true}).click();
            await page.goBack();await page.waitForURL('**/literature/4');
            assert.equal(await file.evaluate(e=>e.files[0].name),'practice.wav');
            await task.getByRole('button',{name:'Gửi AI chấm',exact:true}).click();
            assert.equal(await reader.locator('#tour-gemini-key').isVisible(),true);
          }
        }
        await reader.getByRole('button',{name:'Đã tự luyện · hoàn thành bài',exact:true}).click();
      }
      await page.waitForURL('**/'+prefix);
      assert.equal(await page.evaluate(k=>Object.values(JSON.parse(localStorage.getItem(k))).filter(e=>e.spoken).length,key),9);
      await shell.getByRole('link',{name:'Ôn lỗi của mình'}).click();await page.locator('#hanoi-personal-plan').waitFor();
      await shell.getByRole('button',{name:'Học lịch sử từ đầu'}).click();await page.locator('#hanoi-history').waitFor();
      await shell.getByRole('link',{name:'← Lộ trình siêu cấp tốc'}).click();await shell.getByRole('link',{name:'Kiểm tra đầu vào'}).click();
      assert(await page.locator('#entry-q-0').isVisible());assert.equal(await shell.locator('[data-ai-task]').count(),12);
      assert.deepEqual(errors,[]);assert.equal(providerCalls,0);
      await ctx.close();console.log('PASS '+width+'px: all 9 lessons × 4 steps, quizzes, notes, grades, routing and recall');
    }
    const ctx=await browser.newContext(),page=await ctx.newPage();
    await page.goto(base+prefix);await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    const snapshot=await page.evaluate(k=>{
      const course=localStorage.getItem('italiano-intensive-2026-v1');
      localStorage.setItem(k,JSON.stringify({welcome:{checks:[true,true,true],note:'giữ ghi chú'}}));
      return course;
    },key);
    await ctx.setOffline(true);await page.reload();
    await page.locator('.hanoi-course').getByRole('link',{name:'Bắt đầu học',exact:true}).click();
    await page.waitForURL('**/logistics/1');await page.goto(base+hash('welcome',4));
    assert.equal(await page.locator('#hanoi-note-welcome').inputValue(),'giữ ghi chú');
    assert.equal(await page.evaluate(()=>localStorage.getItem('italiano-intensive-2026-v1')),snapshot);
    await ctx.close();console.log('PASS offline reload, legacy completion, course isolation and lesson deep link');
  }finally{await browser?.close();server?.kill();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
