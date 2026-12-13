// Playwright in an isolated profile. Fake credentials and intercepted requests only.
const assert=require('node:assert/strict');
const {randomUUID}=require('node:crypto');
const {chromium}=require('playwright');
const {mkdtempSync,rmSync}=require('node:fs');
const {tmpdir}=require('node:os');
const {join}=require('node:path');

async function run(){
  const start=new URL(process.argv[2] || 'https://lizchuhong.github.io/italiano-master/');
  const profile=mkdtempSync(join(tmpdir(),'italiano-qa-'));
  let ctx,page;
  try{
    const first=randomUUID(),second=randomUUID(),calls=[],errors=[];
    const mockOrigin='https://generativelanguage.googleapis.com';
    const daily={'@type':'type.googleapis.com/google.rpc.QuotaFailure',violations:[{
      quotaMetric:'generativelanguage.googleapis.com/generate_content_free_tier_requests',
      quotaId:'GenerateRequestsPerDayPerProjectPerModel-FreeTier',quotaValue:'20'
    }]};
    const replies=[
      [429,{error:{message:'provider-message-omitted',details:[{'@type':'type.googleapis.com/google.rpc.RetryInfo',retryDelay:'18s'}]}}],
      [503,{}],[429,{error:{details:[daily]}}],
      [200,{candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify({
        kind:'text',status:'graded',transcript:'',criteria:['c1','c2','c3'].map(id=>({id,score:3,evidence:'Buongiorno',feedback:'Chào đúng.'})),
        corrections:[],next_steps:['Thêm địa điểm.'],limitations:[]
      })}]}}]}]
    ];
    async function openProfile(){
      ctx=await chromium.launchPersistentContext(profile,{
        executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
        proxy:process.env.PLAYWRIGHT_TEST_PROXY?{server:process.env.PLAYWRIGHT_TEST_PROXY}:undefined,
        headless:true,serviceWorkers:'block',viewport:{width:390,height:844}
      });
      ctx.setDefaultTimeout(15000);
      ctx.on('page',p=>p.on('pageerror',err=>errors.push(err.name)));
      await ctx.route('**/*',async route=>{
        const req=route.request(),url=new URL(req.url());
        if(url.origin===start.origin)return route.continue();
        if(url.origin!==mockOrigin || req.method()!=='POST'){
          errors.push('Unexpected external request');return route.abort();
        }
        const [status,json]=replies[calls.length]||[500,{}];
        const h=await req.allHeaders();
        calls.push({expectedKey:h['x-goog-api-key']===(calls.length<3?first:second),
          noLeak:[first,second].every(k=>!req.url().includes(k)&&!req.postData().includes(k)),
          essay:JSON.parse(JSON.parse(req.postData()).contents[0].parts[0].text).learner_text});
        await route.fulfill({status,json,headers:{'access-control-allow-origin':'*'}});
      });
      page=await ctx.newPage();
    }
    await openProfile();
    const visit=async (p,hash)=>p.goto(new URL('#'+hash,start).href);
    const ready=async p=>p.waitForFunction(()=>window.ItalianAIGrader?.hasKey()&&
      document.querySelector('.ai-settings summary')?.textContent.includes('Đã lưu khóa'));
    const typeKey=async value=>{
      await page.locator('#tour-gemini-key').fill(value);
      await page.locator('#tour-free-tier').check();
    };
    await visit(page,'huong-dan');
    await page.locator('#save-gemini:enabled').waitFor();
    await page.locator('#tour-gemini-key').fill(first);
    await page.locator('#save-gemini').click();
    assert.match(await page.locator('.ai-settings [role=status]').innerText(),/Kiểm tra Free Tier/);
    assert.equal(await page.evaluate(()=>ItalianAIGrader.hasKey()),false);
    await typeKey(first);await page.locator('#save-gemini').click();await ready(page);
    assert.equal(await page.locator('#tour-gemini-key').inputValue(),'');
    assert.equal(await page.locator('.ai-settings').evaluate(el=>el.open),false);
    const checkStorage=async()=>{
      const result=await page.evaluate(async values=>{
        const record=await new Promise((resolve,reject)=>{
          const open=indexedDB.open('italiano-gemini-device-v1');
          open.onerror=()=>reject(open.error);
          open.onsuccess=()=>{
            const db=open.result,req=db.transaction('credentials').objectStore('credentials').get('gemini');
            req.onerror=()=>reject(req.error);
            req.onsuccess=()=>resolve(req.result);db.close();
          };
        });
        const visible=[localStorage,sessionStorage,document.body.innerHTML,location.href,record].map(x=>JSON.stringify(x)).join(' ');
        const raw=record?new TextDecoder().decode(record.data):'';
        return {leak:values.some(k=>visible.includes(k)||raw.includes(k)),exists:Boolean(record),
          sealed:record?.key.extractable===false&&record.key.algorithm.name==='AES-GCM'&&record.iv.length===12};
      },[first,second]);
      assert.equal(result.leak,false);
      return result;
    };
    assert.equal((await checkStorage()).sealed,true);
    await ctx.close();await openProfile();
    await visit(page,'noi');await ready(page);await page.locator('#send-consent').waitFor();
    assert.equal(await page.locator('[value=live]').isChecked(),true);
    assert.equal(await page.locator('#send-consent').isChecked(),false);
    await page.locator('[value=demo]').check();
    assert.equal(await page.locator('#live-opts').isVisible(),false);
    await visit(page,'tour-ha-noi-3012/hoc/literature/4');await ready(page);
    await page.locator('[data-ai-task="stage-literature"]').waitFor({state:'attached'});
    await visit(page,'viet/ngan');await page.locator('#send-consent').waitFor();
    const essay='Buongiorno, sono la vostra guida.';
    await page.locator('#essay').fill(essay);
    await page.locator('#submit-work').click();
    assert.match(await page.locator('#work-msg').innerText(),/xác nhận/);
    assert.doesNotMatch(await page.locator('#work-msg').innerText(),/nhập khóa/);
    assert.equal(calls.length,0);
    await page.locator('#send-consent').check();await page.locator('#submit-work').click();
    await page.locator('#retry-consent').waitFor();
    const work=page.url(),warning=page.locator('.st-warning');
    assert.match(await warning.innerText(),/18 giây/);
    assert.doesNotMatch(await warning.innerText(),/đổi khóa|hết hạn mức|provider-message-omitted/i);
    await page.reload();await ready(page);
    await page.locator('#retry-work').click();
    assert.equal(calls.length,1);
    const retry=async()=>{
      await page.locator('#retry-consent').check();await page.locator('#retry-work').click();
    };
    await retry();
    await warning.filter({hasText:'503'}).waitFor();
    assert.doesNotMatch(await warning.innerText(),/đổi khóa/i);
    assert.match(await warning.innerText(),/Bài đã lưu/);
    assert.equal(calls.length,2);await retry();
    await warning.filter({hasText:'hết hạn mức Free Tier'}).waitFor();
    assert.match(await warning.innerText(),/đổi khóa/);
    assert.equal(calls.length,3);assert.equal(page.url(),work);
    const other=await ctx.newPage();await visit(other,'viet/dai');await ready(other);
    await other.locator('#send-consent').check();
    await page.locator('.ai-settings summary').click();await typeKey(second);
    await page.locator('#save-gemini').click();await ready(page);
    await other.waitForFunction(()=>!document.querySelector('#send-consent').checked);
    await page.reload();await ready(page);await retry();
    await page.locator('.st-feedback').waitFor();assert.equal(page.url(),work);
    assert.equal(calls.length,4);
    assert(calls.every(c=>c.essay===essay&&c.expectedKey&&c.noLeak));
    assert.equal((await checkStorage()).sealed,true);
    await visit(page,'huong-dan');await ready(page);
    await page.locator('.ai-settings summary').click();
    await page.locator('#forget-gemini').click();
    for(const p of [page,other])await p.waitForFunction(()=>!ItalianAIGrader.hasKey()&&!document.querySelector('#save-gemini').disabled);
    assert.equal((await checkStorage()).exists,false);
    await page.reload();await page.locator('#save-gemini:enabled').waitFor();
    assert.equal(await page.evaluate(()=>ItalianAIGrader.hasKey()),false);
    await typeKey(first);await page.locator('#session-gemini').click();
    assert.equal(await page.evaluate(()=>ItalianAIGrader.hasKey()),true);
    await page.reload();await page.locator('#save-gemini:enabled').waitFor();
    assert.equal(await page.evaluate(()=>ItalianAIGrader.hasKey()),false);
    assert.equal((await checkStorage()).exists,false);
    assert.equal(calls.length,4);assert.deepEqual(errors,[]);
    console.log('PASS · saved key, browser restart, reload, writing, speaking, tour, consent, 429/503, manual retry, two tabs, replace, forget and session only. All Gemini calls intercepted.');
  }finally{
    try{await ctx?.close();}finally{rmSync(profile,{recursive:true,force:true});}
  }
}
run().catch(err=>{console.error(err);process.exitCode=1;});
