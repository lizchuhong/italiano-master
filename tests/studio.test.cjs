const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM, ResourceLoader, VirtualConsole} = require('jsdom');
const base = path.resolve(__dirname, '..');
const origin = 'https://studio.test';
class Local extends ResourceLoader {
  fetch(url) {
    const parsed = new URL(url);
    assert.equal(parsed.origin, origin);
    return Promise.resolve(fs.readFileSync(path.join(base, parsed.pathname)));
  }
}
async function fixture() {
  const failures = [];
  const console = new VirtualConsole();
  console.on('jsdomError', error => failures.push(error.message));
  const dom = new JSDOM(fs.readFileSync(path.join(base, 'index.html')), {
    url: origin, resources: new Local(), runScripts: 'dangerously', virtualConsole: console,
    beforeParse(w) {
      w.scrollTo = w.HTMLElement.prototype.scrollIntoView = w.HTMLMediaElement.prototype.pause = () => {};
      w.matchMedia = () => ({matches:false, addEventListener(){}});
      w.fetch = async url => {
        const local = new URL(url,origin);
        assert.equal(local.origin,origin);
        const data = fs.readFileSync(path.join(base,local.pathname));
        return {ok:true,json:async()=>JSON.parse(data),text:async()=>data.toString()};
      };
    }
  });
  const w=dom.window, d=w.document, q=s=>d.querySelector(s);
  await new Promise(resolve=>w.addEventListener('load',resolve,{once:true}));
  const until=async fn=>{
    for(let n=0;n<100;n++) {if(fn())return;await new Promise(r=>setTimeout(r,15));}
    assert(fn(),'Timed out waiting for page state.');
  };
  const nav=async hash=>{
    if(hash!==w.location.hash){
      const changed=new Promise(r=>w.addEventListener('hashchange',r,{once:true}));
      w.location.hash=hash;await changed;
    }
  };
  const fill=(sel,value)=>{q(sel).value=value;q(sel).dispatchEvent(new w.Event('input',{bubbles:true}));};
  const close=()=>{dom.window.close();assert.deepEqual(failures,[]);};
  return {w,d,q,until,nav,fill,close};
}
test('Reader keeps answers and completion, historical milestones link to each sourced lesson',async()=>{
  const f=await fixture();
  try{
    await f.nav('#lich-su-tieng-y');
    assert.equal(f.d.querySelectorAll('article').length,6);
    for(const l of f.w.StudioLessons){
      await f.nav('#bai-doc/'+l.id);
      assert.equal(f.q('main h1').textContent,l.title);
      assert.equal(f.d.querySelectorAll('main [data-question]').length,3);
      assert(f.q('main a[href^="https://"]'));
    }
    f.fill('#cq0','Risposta di prova.');f.q('#finish').click();
    await f.nav('#nhat-ky');assert.match(f.q('#history-rows').textContent,/Đã hoàn thành/);
    await f.nav('#bai-doc/lezione-in-tv');assert.equal(f.q('#cq0').value,'Risposta di prova.');assert(f.q('#finish').disabled);
  }finally{f.close();}
});
test('Local grading uses the task target, preserves spaces between sentences and archives distinct submissions',async()=>{
  const f=await fixture();
  try{
    await f.nav('#viet/dai/al-lago');
    const essay='Oggi sono al museo. '.repeat(25).trim();
    f.fill('#essay',essay);await f.until(()=>f.q('#instant h3'));
    assert(!f.q('#instant').textContent.includes('khoảng trắng thừa'));
    f.q('#submit-work').click();await f.until(()=>f.q('blockquote'));
    assert.equal(f.q('blockquote').textContent,essay);
    assert.match(f.q('.st-feedback').textContent,/90 từ/);
    const first=f.w.location.hash;
    await f.nav('#viet/dai/al-lago');assert.equal(f.q('#essay').value,essay);
    f.fill('#essay','Io sono una guida.');f.q('#save-work').click();await f.until(()=>f.q('blockquote'));
    assert.notEqual(first,f.w.location.hash);await f.nav(first);assert.equal(f.q('blockquote').textContent,essay);
    await f.nav('#nhat-ky');assert.equal(f.d.querySelectorAll('#history-rows .st-row').length,2);
  }finally{f.close();}
});
test('No credentials or external calls for simulated 503, manual retry or exercises from personal feedback',async()=>{
  const f=await fixture();
  try{
    await f.nav('#viet');f.fill('#essay','La museo è aperto. Io sono qui.');
    f.q('#test503').checked=true;f.q('#submit-work').click();await f.until(()=>f.q('#retry-work'));
    const saved=f.w.location.hash;
    await f.nav('#nhat-ky');await f.nav(saved);
    assert.match(f.q('.st-warning').textContent,/503/);
    f.q('#retry-work').click();await f.until(()=>f.q('.st-feedback'));assert.equal(f.w.location.hash,saved);
    await f.nav('#on-rieng');
    const link=f.q('a[href*="rule-article"]');assert(link);await f.nav(link.hash);
    assert.match(f.q('.st-panel').textContent,/museo/);
    await f.nav('#on-rieng');f.q('[data-review]').click();assert.match(f.q('.st-review').textContent,/Đã ôn/);
  }finally{f.close();}
});
test('Live mode needs explicit consent, stores the exact long essay after a real-shaped mocked 503 and retries once',async()=>{
  const f=await fixture();let calls=0;let firstText;
  try{
    await f.nav('#viet/dai');const essay='Buongiorno. Oggi sono al lago. '.repeat(440).trim();
    f.fill('#essay',essay);f.q('[value="live"]').click();
    f.w.fetch=async (url,opts)=>{
      assert.match(url,/^https:\/\/generativelanguage\.googleapis\.com\//);calls++;
      const payload=JSON.parse(opts.body);
      const text=JSON.parse(payload.contents[0].parts[0].text).learner_text;
      if(calls===1)firstText=text;assert.equal(text,essay);
      if(calls===1)return {ok:false,status:503,headers:{get:()=>null}};
      const result={kind:'text',status:'graded',transcript:'',criteria:['c1','c2','c3'].map(id=>({id,score:3,evidence:'Buongiorno',feedback:'Có lời chào.'})),corrections:[],next_steps:['Aggiungi un luogo.'],limitations:[]};
      return {ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify(result)}]}}]})};
    };
    f.q('#submit-work').click();assert.equal(calls,0);
    f.q('#tour-gemini-key').value='synthetic-test-value-never-a-live-key';
    f.q('#tour-free-tier').checked=true;f.q('.ai-settings button').click();f.q('#submit-work').click();assert.equal(calls,0);
    f.q('#send-consent').checked=true;f.q('#submit-work').click();await f.until(()=>f.q('#retry-work'));assert.equal(calls,1);
    const hash=f.w.location.hash;await f.nav('#nhat-ky');await f.nav(hash);
    assert.equal(f.q('blockquote').textContent,firstText);
    f.q('#retry-work').click();assert.equal(calls,1);
    f.q('#retry-consent').checked=true;f.q('#retry-work').click();await f.until(()=>f.q('.st-feedback'));
    assert.equal(calls,2);assert.match(f.q('.st-feedback').textContent,/9\/12/);
    assert(!Object.values(f.w.localStorage).some(s=>s.includes('synthetic-test-value')));
  }finally{f.close();}
});
test('Unsupported or denied microphone leaves file upload and demo available',async()=>{
  const f=await fixture();
  try{
    await f.nav('#noi');f.q('#record').click();assert.match(f.q('#draft-status').textContent,/chưa hỗ trợ/);
    f.w.MediaRecorder=class {};
    f.w.navigator.mediaDevices={getUserMedia:async()=>{throw Error('denied');}};
    f.q('#record').click();await f.until(()=>f.q('#draft-status').textContent.includes('Không mở được'));
    assert.equal(f.q('#audiofile').disabled,false);assert.equal(f.q('#audio-demo').disabled,false);
  }finally{f.close();}
});
