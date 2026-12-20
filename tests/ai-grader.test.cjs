// Run: NODE_PATH=/path/to/jsdom/node_modules node --test tests/ai-grader.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('jsdom');
const base=path.join(__dirname,'..');
function fixture() {
  const dom=new JSDOM('<main id="root"></main>',{url:'https://example.test/',runScripts:'outside-only'}),w=dom.window;
  w.HTMLMediaElement.prototype.pause=()=>{};
  w.URL.createObjectURL=()=> 'blob:local';w.URL.revokeObjectURL=()=>{};
  for(const file of ['italian-ai-grader.js','hanoi-history.js','hanoi-study.js','hanoi-lessons.js','hanoi-talks.js','hanoi-workshops.js','hanoi-guides.js','hanoi-foundations.js','hanoi-reader.js','hanoi-sprint.js','hanoi-calendar.js','hanoi-transfer.js','hanoi-reread.js','hanoi-narration.js','hanoi-continuous.js'])w.eval(fs.readFileSync(path.join(base,file),'utf8'));
  const root=w.document.getElementById('root');
  const original={'italiano-intensive-2026-v1':'{"done":{"2":true},"notes":"keep"}','italiano-hanoi-tour-20261230-v1':'{"welcome":{"checks":[true]}}'};
  for(const [k,v] of Object.entries(original))w.localStorage.setItem(k,v);
  w.ItalianAIGrader.settings(root);
  const task={id:'test',title:'Test',prompt:'Introduce yourself to guests.',criteria:['Role','Italian','Courtesy']};
  w.ItalianAIGrader.mountTask(root,task);
  const box=root.querySelector('[data-ai-task]');
  const pick=text=>[...root.querySelectorAll('button')].find(e=>e.textContent.includes(text));
  const change=(selector,value,event='change')=>{const e=root.querySelector(selector);e.value=value;e.dispatchEvent(new w.Event(event));};
  const connect=()=>{root.querySelector('#tour-gemini-key').value='fake-test-credential-not-real-12345';root.querySelector('#tour-free-tier').checked=true;pick('Dùng khóa').click();};
  const text=()=>{change('#ai-mode-test','text');change('#ai-text-test','Buongiorno, sono la vostra guida.','input');};
  const consent=()=>box.querySelector('input[type=checkbox]').checked=true;
  const request=()=>pick('Gửi AI').click();
  const wait=()=>new Promise(r=>setTimeout(r,20));
  const preserved=()=>{for(const [k,v] of Object.entries(original))assert.equal(w.localStorage.getItem(k),v);};
  const close=()=>{preserved();w.ItalianAIGrader.dispose();dom.window.close();};
  return {dom,w,root,box,task,pick,change,connect,text,consent,request,wait,close};
}
function grade(kind='text') {return {status:'graded',kind,transcript:kind==='audio'?'Buongiorno, sono la vostra guida.':'',criteria:['c1','c2','c3'].map(id=>({id,score:3,evidence:'Buongiorno',feedback:'Có lời chào phù hợp.'})),corrections:[],next_steps:['Luyện nói lời mời khách hỏi.'],limitations:['Chưa kiểm tra kiến thức lịch sử.']};}
function audioGrade(){
  const base=grade('audio');
  return {...base,transcript:[{words:'Buongiorno.',supports:['c1','c3']},{words:'Sono la vostra guida.',supports:['c2']}],
    criteria:base.criteria.map(({id,score,feedback})=>({id,score,feedback}))};
}
function response(result=grade()) {return {ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify(result)}]}}]})};}
test('No request without personal key and per-submission consent; no stored key',async()=>{
  const f=fixture();let calls=0;f.w.fetch=async()=>{calls++;return response();};f.text();f.request();await f.wait();assert.equal(calls,0);
  f.root.querySelector('#tour-gemini-key').value='fake-test-credential-not-real-12345';f.pick('Dùng khóa').click();f.request();await f.wait();assert.equal(calls,0);
  f.connect();f.request();await f.wait();assert.equal(calls,0);f.consent();f.request();await f.wait();assert.equal(calls,1);
  assert(!JSON.stringify({...f.w.localStorage}).includes('fake-test-credential'));assert.equal(f.root.querySelector('#tour-gemini-key').value,'');f.close();
});
test('Fixed model, header auth, structured response, one request, text-only score persists and editing invalidates',async()=>{
  const f=fixture();let calls=0;
  f.w.fetch=async(url,options)=>{calls++;assert.equal(url,'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent');assert(!url.includes('key='));assert(options.headers['x-goog-api-key']);assert.equal(options.credentials,'omit');assert.equal(options.cache,'no-store');assert.equal(options.redirect,'error');const body=JSON.parse(options.body);assert.equal(body.generationConfig.temperature,0);assert.equal(body.contents[0].parts.length,1);assert.equal(body.tools,undefined);assert(!options.body.includes('fake-test-credential'));return response();};
  f.connect();f.text();f.consent();f.request();f.request();await f.wait();assert.equal(calls,1);assert(f.box.textContent.includes('Bài viết · AI chấm 9/12'));
  f.w.ItalianAIGrader.dispose();f.root.replaceChildren();f.w.ItalianAIGrader.mountTask(f.root,f.task);assert(f.root.textContent.includes('9/12'));assert(f.root.textContent.includes('chưa đánh giá nói'));
  f.change('#ai-text-test','Buonasera, sono la guida.','input');assert(!f.root.textContent.includes('9/12'));assert(f.root.textContent.includes('Chờ chấm'));f.close();
});
test('429, auth errors, incomplete output and forged evidence never fabricate scores or retry',async()=>{
  for(const status of [429,403,404,500]){const f=fixture();let calls=0;f.w.fetch=async()=>{calls++;return {ok:false,status};};f.connect();f.text();f.consent();f.request();await f.wait();assert.equal(calls,1);assert(!f.box.textContent.includes('AI chấm 9/12'));assert.equal(f.w.ItalianAIGrader.outcome('test'),null);f.close();}
  for(const result of [{...grade(),criteria:[]},{...grade(),transcript:'guessed speech'}, {...grade(),criteria:grade().criteria.map(c=>({...c,score:99}))},{...grade(),criteria:grade().criteria.map(c=>({...c,evidence:'not in answer'}))}]){const f=fixture();f.w.fetch=async()=>response(result);f.connect();f.text();f.consent();f.request();await f.wait();assert.equal(f.w.ItalianAIGrader.outcome('test'),null);f.close();}
});
test('Audio sends actual bytes and no draft text; no audio means no call; silence stays ungraded',async()=>{
  const f=fixture();let calls=0;
  f.w.fetch=async(url,o)=>{calls++;const body=JSON.parse(o.body);assert.equal(JSON.parse(body.contents[0].parts[0].text).learner_text,'');assert.equal(body.contents[0].parts[1].inlineData.mimeType,'audio/wav');assert.equal(body.contents[0].parts[1].inlineData.data,'UklGRg==');return response({...audioGrade(),status:'insufficient_evidence',transcript:[],criteria:audioGrade().criteria.map(c=>({...c,score:null,feedback:'Không nghe được lời nói.'}))});};
  f.connect();f.consent();f.request();await f.wait();assert.equal(calls,0);
  const file=f.box.querySelector('input[type=file]');Object.defineProperty(file,'files',{value:[new f.w.File(['RIFF'],'test.wav',{type:'audio/wav'})]});file.dispatchEvent(new f.w.Event('change'));f.request();await f.wait();assert.equal(calls,1);assert.equal(f.w.ItalianAIGrader.outcome('test').status,'insufficient_evidence');assert(f.box.textContent.includes('Chưa đủ bằng chứng'));assert(!f.box.querySelector('h4').textContent.includes('/12'));f.close();
});
test('Disconnect aborts inflight calls and disposed views do not save late results',async()=>{
  const f=fixture();let resolve,signal;f.w.fetch=async(u,o)=>{signal=o.signal;return new Promise(r=>resolve=r);};f.connect();f.text();f.consent();f.request();await f.wait();f.pick('Ngắt AI').click();assert(signal.aborted);resolve(response());await f.wait();assert.equal(f.w.ItalianAIGrader.outcome('test'),null);f.close();
});
test('Remote HTML is rendered as text, not executed; microphone denial is actionable',async()=>{
  const f=fixture();const r=grade();r.next_steps=['<img src=x onerror=alert(1)>'];f.w.fetch=async()=>response(r);f.connect();f.text();f.consent();f.request();await f.wait();assert(!f.box.querySelector('img'));assert(f.box.textContent.includes('<img'));f.change('#ai-mode-test','audio');f.pick('Ghi âm').click();assert(f.box.textContent.includes('chưa hỗ trợ ghi âm'));f.close();
});
test('Existing entry self-ratings are ignored and no longer editable; roadmap progress stays isolated',()=>{
  const f=fixture();f.root.replaceChildren();f.w.CURRICULUM={lessons:[]};f.w.renderBlocks=()=>'';
  const key='italiano-hanoi-tour-20261230-v1-entry-test';const old=JSON.stringify({mode:'reading',answers:[1,0,2,0,1,2],ratings:Array(9).fill(2),notes:['Ghi chú cũ'],submitted:true});f.w.localStorage.setItem(key,old);
  f.w.eval(fs.readFileSync(path.join(base,'hanoi-roadmap.js'),'utf8'));f.w.HanoiRoadmap.show();assert(!f.root.querySelector('[id^=entry-rating-]'));assert(f.root.textContent.includes('6/6 câu đúng'));assert(f.root.textContent.includes('Chờ AI chấm'));assert.equal(f.root.querySelectorAll('[data-ai-task]').length,12);assert.equal(f.w.localStorage.getItem(key),old);f.close();
});
test('Complete app script order, home to tour to old course, and PWA asset references',async()=>{
  const {VirtualConsole}=require('jsdom');const errors=[];
  const server=require('node:http').createServer((req,res)=>{try{res.end(fs.readFileSync(path.join(base,new URL(req.url,'http://localhost').pathname.replace(/^\//,''))));}catch{res.statusCode=404;res.end();}});
  await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;

  const vc=new VirtualConsole();vc.on('jsdomError',e=>{if(e.type!=='not-implemented')errors.push(e.message);});
  const dom=new JSDOM(fs.readFileSync(path.join(base,'index.html'),'utf8'),{url:origin+'/',runScripts:'dangerously',resources:'usable',virtualConsole:vc,pretendToBeVisual:true,beforeParse(w){w.matchMedia=()=>({matches:false,addEventListener(){}});w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};w.HTMLMediaElement.prototype.pause=()=>{};w.fetch=async(url)=>{const u=new URL(url,origin);if(u.origin!==origin)throw Error('Unexpected external request');const data=fs.readFileSync(path.join(base,u.pathname));return {ok:true,json:async()=>JSON.parse(data),text:async()=>data.toString()};};w.localStorage.setItem('italiano-intensive-2026-v1',JSON.stringify({done:{2:true},started:{2:'2026-12-01'},notes:{general:'KEEP'},errors:[]}));}});
  try { await new Promise(r=>dom.window.addEventListener('load',()=>setTimeout(r,80)));
  const w=dom.window,d=w.document,original=w.localStorage.getItem('italiano-intensive-2026-v1');d.querySelector('a[href="#tour-ha-noi-3012"]').click();
  assert(d.querySelector('#tour-gemini-key'));assert.equal(d.querySelectorAll('[data-ai-task]').length,12);assert(!d.querySelector('[id^=entry-rating-]'));assert.equal(w.localStorage.getItem('italiano-intensive-2026-v1'),original);
  d.querySelector('a[href="#lo-trinh"]').click();assert(d.querySelector('a[href="#tour-ha-noi-3012"]'));assert.equal(w.localStorage.getItem('italiano-intensive-2026-v1'),original);assert.deepEqual(errors,[]);
  const assets=fs.readFileSync(path.join(base,'sw.js'),'utf8').split('const ASSETS = [')[1].split('];')[0];for(const [,asset]of assets.matchAll(/'([^']+)'/g))assert(fs.existsSync(path.join(base,asset.split('?')[0])),asset);
  w.ItalianAIGrader.dispose();
  } finally {dom.window.close();await new Promise(r=>server.close(r));}
});

test('Evidence matches contiguous Italian words across punctuation, apostrophe styles and spacing', async()=>{
  const f=fixture();
  try {
    const original="L’albergo è qui. Seguitemi, per favore.";
    f.connect();f.text();f.change('#ai-text-test',original,'input');f.consent();
    const result=grade();
    result.criteria.forEach(c=>c.evidence="«L'albergo   è qui!»".normalize('NFD'));
    result.corrections=[{original:'«SEGUITEMI per favore»',corrected:'Seguitemi, per favore.',reason:'Punteggiatura'}];
    f.w.fetch=async()=>response(result);
    f.request();await f.wait();
    assert.equal(f.w.ItalianAIGrader.outcome('test').status,'graded');
    for(const evidence of ['bergo','albergo e qui','albergo … qui','qui è','«…»']){
      f.change('#ai-text-test',original,'input');
      result.criteria[0].evidence=evidence;
      f.request();await f.wait();
      assert.equal(f.w.ItalianAIGrader.outcome('test'),null,evidence);
    }
    result.criteria[0].evidence='Seguitemi';
    result.corrections[0].original='Venite con me';
    f.request();await f.wait();
    assert.equal(f.w.ItalianAIGrader.outcome('test'),null);
  } finally {f.close();}
});

test('WebM files and recorder blobs send only decoded mono WAV, unsupported or overlong audio stays local',async()=>{
  const f=fixture();
  try {
    const header=Uint8Array.from([0x1a,0x45,0xdf,0xa3]);
    const fileInput=f.box.querySelector('input[type=file]');
    const choose=(name,type,bytes=header)=>{
      Object.defineProperty(fileInput,'files',{configurable:true,value:[new f.w.File([bytes],name,{type})]});
      fileInput.dispatchEvent(new f.w.Event('change'));
    };
    let duration=0.000125;
    f.w.OfflineAudioContext=class {
      constructor(channels,length,rate){assert.equal(rate,16000);}
      async decodeAudioData(){return {numberOfChannels:2,length:2,sampleRate:16000,duration,getChannelData:i=>i===0?[1,-1]:[1,0]};}
    };
    const payloads=[];
    f.w.fetch=async(url,options)=>{
      payloads.push(JSON.parse(options.body).contents[0].parts[1].inlineData);
      return response(audioGrade());
    };
    f.connect();f.consent();
    for(const [name,type] of [['Mic.WeBm','video/webm'],['Mic.weba',''],['mic.webm','application/octet-stream'],['','audio/webm;codecs=opus']]){
      choose(name,type);f.request();await f.wait();
      assert.equal(f.w.ItalianAIGrader.outcome('test')?.status,'graded',type);
      const payload=payloads.at(-1),wav=Buffer.from(payload.data,'base64');
      assert.equal(payload.mimeType,'audio/wav');assert.equal(wav.toString('ascii',0,4),'RIFF');
      assert.equal(wav.toString('ascii',8,12),'WAVE');assert.equal(wav.readUInt16LE(22),1);
      assert.equal(wav.readUInt32LE(24),16000);assert.equal(wav.readUInt32LE(40),4);
      assert.equal(wav.readInt16LE(44),32767);assert.equal(wav.readInt16LE(46),-16384);
    }
    choose('fake.webm','video/webm',Uint8Array.from([1,2]));f.request();await f.wait();
    assert.match(f.box.querySelector('[role=status]').textContent,/WebM hợp lệ/);
    duration=185;choose('long.webm','video/webm');f.request();await f.wait();
    assert.match(f.box.querySelector('[role=status]').textContent,/dài hơn 3 phút/);
    assert.equal(payloads.length,4);
  } finally {f.close();}
});

test('Audio quotes come from tagged speech. A bad optional correction cannot erase verified scores.', async()=>{
  const f=fixture();
  try {
    const result=audioGrade();
    const suggestions=[
      {original:'Salve, signori!',corrected:'Buongiorno.',reason:'Unverified, omit.'},
      {original:'vostra guida',corrected:'la vostra guida',reason:'Una correzione.'}
    ];
    result.corrections=suggestions;
    let calls=0;
    f.w.fetch=async(url,options)=>{
      calls++;
      const schema=JSON.parse(options.body).generationConfig.responseSchema;
      assert.equal(schema.properties.transcript.type,'ARRAY');
      assert.equal(schema.properties.criteria.items.properties.evidence,undefined);
      return response(result);
    };
    f.connect();f.consent();
    const input=f.box.querySelector('input[type=file]');
    Object.defineProperty(input,'files',{value:[new f.w.File(['RIFF'],'test.wav',{type:'audio/wav'})]});
    input.dispatchEvent(new f.w.Event('change'));
    f.request();await f.wait();
    const completed=f.w.ItalianAIGrader.outcome('test');
    assert.equal(completed.status,'graded');assert.equal(completed.criteria[1].evidence,'Sono la vostra guida.');
    assert.deepEqual(Array.from(completed.corrections,c=>c.original),['vostra guida']);
    assert.match(f.box.querySelector('h4').textContent,/9\/12/);

    result.transcript[1].supports=[];
    f.request();await f.wait();
    const partial=f.w.ItalianAIGrader.outcome('test');
    assert.equal(partial.status,'partial');
    assert.deepEqual(Array.from(partial.criteria,c=>c.score),[3,null,3]);
    assert.equal(partial.transcript,'Buongiorno. Sono la vostra guida.');
    assert.match(f.box.querySelector('h4').textContent,/2\/3 tiêu chí/);
    assert.doesNotMatch(f.box.querySelector('h4').textContent,/9\/12|6\/12/);
    assert.doesNotMatch(f.box.textContent,/Unverified/);
    assert.equal(f.box.querySelector('[aria-live] details').open,true);
    f.w.ItalianAIGrader.dispose();f.root.replaceChildren();f.w.ItalianAIGrader.mountTask(f.root,f.task);
    assert.match(f.root.textContent,/2\/3 tiêu chí/);
    assert.equal(calls,2);
  }finally{f.close();}
});

test('Roadmap distinguishes partial evidence, silence and full audio grades saved by the prior version',()=>{
  const f=fixture();
  try{
    const prior=grade('audio'),partial={...prior,status:'partial',criteria:prior.criteria.map((c,i)=>i===0?{...c,score:null,evidence:''}:c)};
    const silent={...prior,status:'insufficient_evidence',transcript:'',criteria:prior.criteria.map(c=>({...c,score:null,evidence:''}))};
    for(const [i,result] of [partial,silent,prior].entries()){
      f.w.localStorage.setItem('italiano-tour-ai-v1:entry-'+i,JSON.stringify({version:'tour-rubric-1',mode:'audio',result}));
    }
    f.w.localStorage.setItem('italiano-hanoi-tour-20261230-v1-entry-test',JSON.stringify({mode:'reading',answers:[1,0,2,0,1,2],submitted:true}));
    f.root.replaceChildren();f.w.CURRICULUM={lessons:[]};f.w.renderBlocks=()=>'';
    f.w.eval(fs.readFileSync(path.join(base,'hanoi-roadmap.js'),'utf8'));f.w.HanoiRoadmap.show();
    const report=f.root.textContent.split('Kết quả chẩn đoán')[1];
    assert.match(report,/đã chấm 2\/3 tiêu chí/);assert.match(report,/AI đã phản hồi nhưng chưa đủ/);
    assert.match(report,/AI chấm 9\/12 cho bản âm thanh/);assert.doesNotMatch(report,/Chờ AI chấm, chưa có điểm/);
  }finally{f.close();}
});

test('HTTP 503 keeps the selected recording and retries only when the learner submits again',async()=>{
  const f=fixture();
  try{
    const sent=[];
    f.w.fetch=async(url,options)=>{
      sent.push(JSON.parse(options.body).contents[0].parts[1].inlineData);
      if(sent.length===1)return {ok:false,status:503,headers:new Headers({'Retry-After':'45'})};
      return response(audioGrade());
    };
    const input=f.box.querySelector('input[type=file]');
    Object.defineProperty(input,'files',{value:[new f.w.File(['RIFF'],'test.wav',{type:'audio/wav'})]});
    input.dispatchEvent(new f.w.Event('change'));f.connect();f.consent();f.request();await f.wait();
    const status=f.box.querySelector('[role=status]');
    assert.match(status.textContent,/HTTP 503.*Bản ghi vẫn ở tab này.*45 giây/);
    assert.equal(f.box.querySelector('audio').hidden,false);
    assert.equal(f.w.ItalianAIGrader.outcome('test'),null);
    f.box.querySelector('input[type=checkbox]').checked=false;
    f.pick('Gửi AI chấm lại').click();await f.wait();assert.equal(sent.length,1);
    f.consent();f.pick('Gửi AI chấm lại').click();await f.wait();
    assert.deepEqual(sent,[{mimeType:'audio/wav',data:'UklGRg=='},{mimeType:'audio/wav',data:'UklGRg=='}]);
    assert.match(f.box.textContent,/9\/12/);assert.equal(f.pick('Gửi AI').textContent,'Gửi AI chấm');
  }finally{f.close();}
});

test('HTTP 503 preserves written work and clears retry instructions when the learner edits it',async()=>{
  const f=fixture();
  try{
    let header=null;
    f.w.fetch=async()=>({ok:false,status:503,headers:{get:()=>header}});
    f.connect();f.text();f.consent();
    for(const value of [null,'garbage',new Date(Date.now()+90000).toUTCString()]){
      header=value;f.request();await f.wait();
      const status=f.box.querySelector('[role=status]').textContent;
      assert.match(status,/Bài viết vẫn ở ô nhập/);
      assert.match(status,value?.endsWith('GMT')?/Chờ \d+ giây/:/Chờ một lúc/);
    }
    assert.match(f.box.querySelector('textarea').value,/Buongiorno/);
    f.change('#ai-text-test','Buonasera!','input');
    assert.equal(f.pick('Gửi AI').textContent,'Gửi AI chấm');
    assert.doesNotMatch(f.box.querySelector('[role=status]').textContent,/503/);
  }finally{f.close();}
});

test('A new draft keeps the last assessed sample for practice while its own score stays pending',async()=>{
  const f=fixture();
  try{
    f.connect();f.text();f.consent();f.w.fetch=async()=>response();f.request();await f.wait();
    assert.equal(f.w.ItalianAIGrader.studyReviews('test')[0].criteria[0].score,3);
    f.change('#ai-text-test','Sto ancora scrivendo.','input');
    assert.equal(f.w.ItalianAIGrader.outcome('test'),null);
    assert.equal(f.w.ItalianAIGrader.studyReviews('test')[0].kind,'text');
    f.change('#ai-mode-test','audio');
    const input=f.box.querySelector('input[type=file]');
    Object.defineProperty(input,'files',{value:[new f.w.File(['RIFF'],'test.wav',{type:'audio/wav'})]});
    input.dispatchEvent(new f.w.Event('change'));
    f.w.fetch=async()=>response(audioGrade());f.request();await f.wait();
    assert.deepEqual(Array.from(f.w.ItalianAIGrader.studyReviews('test'),r=>r.kind),['audio','text']);
    const silence=audioGrade();silence.status='insufficient_evidence';silence.transcript=[];
    silence.criteria.forEach(c=>c.score=null);
    f.w.fetch=async()=>response(silence);f.request();await f.wait();
    assert.equal(f.w.ItalianAIGrader.outcome('test').status,'insufficient_evidence');
    assert.equal(f.w.ItalianAIGrader.studyReviews('test').length,2);
  }finally{f.close();}
});

test('Tour practice ranks real scores, excludes missing evidence, combines corrections and provides sourced recall',()=>{
  const f=fixture();
  try{
    const courseKey='italiano-intensive-2026-v1', prior=f.w.localStorage.getItem(courseKey);
    const sample=grade('audio');
    sample.status='partial';sample.criteria[0].score=2;sample.criteria[1].score=null;sample.criteria[1].evidence='';sample.criteria[2].score=1;
    sample.corrections=[{original:'vostra guida',corrected:'la vostra guida',reason:'Aggiungi l’articolo.'}];
    f.w.localStorage.setItem('italiano-tour-ai-v1:entry-1',JSON.stringify({version:'tour-rubric-1',mode:'audio',result:sample}));
    const course=JSON.parse(prior);course.errors=[{wrong:'vostra guida',right:'la vostra guida',rule:'Articolo'}];
    course.answers={'writing:it:free':{status:'submitted',text:'io sono',review:{issues:[
      {severity:'error',found:'sono',fix:'sto',start:3,end:7,explainVi:'Esempio'},
      {severity:'error',found:'mismatch',fix:'fake',start:0,end:2}]}}};
    f.w.localStorage.setItem(courseKey,JSON.stringify(course));
    f.w.CURRICULUM={lessons:[]};f.w.eval(fs.readFileSync(path.join(base,'hanoi-roadmap.js'),'utf8'));f.w.HanoiRoadmap.show();
    const plan=f.root.querySelector('#hanoi-personal-plan'),history=f.root.querySelector('#hanoi-history');
    assert.match(plan.querySelector('ol li strong').textContent,/Đặt một câu hỏi.*1\/4/);
    assert.doesNotMatch(plan.querySelector('ol').textContent,/chưa đủ dẫn chứng|0\/4/);
    const drills=plan.querySelector('#hanoi-corrections');
    assert.equal(drills.querySelectorAll('option').length,2);
    assert.match(drills.textContent,/Sổ lỗi/);
    const area=drills.querySelector('textarea');area.value='La vostra guida.';
    drills.querySelector('button').click();assert.match(drills.querySelector('[role=status]').textContent,/đúng theo câu gợi ý/);
    assert.equal(drills.querySelector('details').open,true);
    const picker=history.querySelector('select');picker.value='1';picker.dispatchEvent(new f.w.Event('change'));
    assert.match(history.textContent,/1070/);assert.match(history.textContent,/1076/);
    assert.match(history.querySelector('a').href,/vanmieu.gov.vn/);
    const hide=[...history.querySelectorAll('button')].find(b=>b.textContent==='Che bài và tự kể');hide.click();
    assert(history.querySelector('blockquote').closest('[hidden]'));
    const show=[...history.querySelectorAll('button')].find(b=>b.textContent==='Xem đáp án');show.click();
    assert.equal(show.nextElementSibling.hidden,false);
    for(const card of f.w.HanoiHistory){assert(card.sources.length);assert(card.italian&&card.question&&card.answer);}

    f.w.localStorage.removeItem('italiano-tour-ai-v1:entry-1');
    f.w.dispatchEvent(new f.w.StorageEvent('storage',{key:'italiano-tour-ai-v1:entry-1'}));
    assert.match(plan.textContent,/Chưa thấy nhận xét AI/);assert.equal(plan.querySelector('ol'),null);
    assert.equal(f.w.localStorage.getItem(courseKey),JSON.stringify(course));
    f.w.localStorage.setItem(courseKey,prior);
  }finally{f.close();}
});

test('Leaving a tour task releases a pending or active microphone and keeps the finished recording in the session',async()=>{
  const f=fixture();
  try{
    let grant,stopped=0,starts=0;
    const stream={getTracks:()=>[{stop:()=>{stopped++;}}]};
    Object.defineProperty(f.w.navigator,'mediaDevices',{value:{getUserMedia:()=>new Promise(resolve=>{grant=resolve;})}});
    f.w.MediaRecorder=class{
      static isTypeSupported(){return true;}
      constructor(){this.mimeType='audio/webm';this.state='inactive';}
      start(){starts++;this.state='recording';}
      stop(){this.state='inactive';this.ondataavailable({data:new f.w.Blob(['test'])});this.onstop();}
    };
    f.pick('Ghi âm').click();
    f.box.dispatchEvent(new f.w.Event('tour-leave-task'));grant(stream);await f.wait();
    assert.equal(stopped,1);assert.equal(starts,0);
    f.pick('Ghi âm').click();grant(stream);await f.wait();assert.equal(starts,1);
    f.box.dispatchEvent(new f.w.Event('tour-leave-task'));
    assert.equal(stopped,2);assert.equal(f.box.dataset.recording,'false');
    assert.equal(f.box.querySelector('audio').hidden,false);
    assert.equal(f.w.ItalianAIGrader.outcome('test'),null);
  }finally{f.close();}
});

test('Only explicit daily Free Tier exhaustion suggests changing a key, never minute, zero, paid or generic limits',async()=>{
  const daily={quotaId:'GenerateRequestsPerDayPerProjectPerModel-FreeTier',quotaValue:'20'};
  const minute={quotaId:'GenerateRequestsPerMinutePerProjectPerModel-FreeTier',quotaValue:'5'};
  const shared={quotaMetric:'generativelanguage.googleapis.com/generate_content_free_tier_requests',quotaId:'RequestsPerDay'};
  for(const [violations,exhausted,reason] of [
    [[daily],true],[[minute,shared],true],[[minute],false],[[shared],false,'limit: 0'],[[{...daily,quotaValue:'0'}],false],
    [[{quotaId:'PerDay-PaidTier'},minute],false],[[null,{}],false],[[],false]
  ]){
    const f=fixture();let calls=0;
    try{
      f.w.fetch=async()=>{calls++;return {ok:false,status:429,json:async()=>({error:{message:reason||'private-provider-details',details:[
        {'@type':'type.googleapis.com/google.rpc.QuotaFailure',violations},
        {'@type':'type.googleapis.com/google.rpc.RetryInfo',retryDelay:'12.3s'}
      ]}})};};
      f.connect();f.text();f.consent();f.request();await f.wait();
      assert.equal(calls,1);assert.equal(f.w.ItalianAIGrader.hasKey(),true);
      assert.match(f.box.textContent,/HTTP 429/);
      assert.equal(f.box.textContent.includes('đổi khóa'),exhausted);
      assert.equal(f.box.textContent.includes('hết hạn mức Free Tier'),exhausted);
      if(!exhausted)assert.match(f.box.textContent,/13 giây/);
      assert.doesNotMatch(f.box.textContent,/private-provider-details/);
      assert.equal(f.w.ItalianAIGrader.outcome('test'),null);
    }finally{f.close();}
  }
});

test('A blocked browser store leaves the session-only option usable and keeps the credential out of learner data',async()=>{
  const f=fixture();
  try{
    assert.equal(f.root.querySelector('#save-gemini'),null);
    f.connect();assert(f.w.ItalianAIGrader.hasKey());
    assert.equal(f.root.querySelector('#tour-gemini-key').value,'');
    assert(!JSON.stringify(f.w.localStorage).includes('fake-test-credential'));
    f.w.dispatchEvent(new f.w.Event('pagehide'));
    assert(!f.w.ItalianAIGrader.hasKey());
  }finally{f.close();}
});
