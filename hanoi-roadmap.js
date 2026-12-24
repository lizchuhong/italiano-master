/* Independent city-tour preparation. Never writes the main course state. */
(function () {
  'use strict';
  const KEY = 'italiano-hanoi-tour-20261230-v1';
  const stages = [
    { id: 'welcome', title: 'Chào khách và giới thiệu vai trò', refs: [1], goal: 'Chào đoàn, giới thiệu bản thân và vai trò hướng dẫn viên.', checks: ['Tự nói 5 cụm chào / giới thiệu không nhìn mẫu', 'Ghi âm 60–90 giây giới thiệu và nghe lại', 'Ghi 1–3 lỗi cần sửa và nói lại'], prompt: 'Bài luyện thêm: khách hỏi bạn có phải hướng dẫn viên của đoàn không. Chào khách và giới thiệu vai trò, không tự đoán tên đoàn.' },
    { id: 'logistics', title: 'Đón khách, điểm hẹn và di chuyển', refs: [5,13], goal: 'Xác nhận thông tin và giải thích chặng tiếp theo rõ ràng.', checks: ['Nói rõ điểm hẹn, giờ hẹn và nhờ khách nhắc lại', 'Luyện 3 lượt hỏi–đáp về người đến muộn / hành lý / điểm đón', 'Ghi âm 2 phút giới thiệu lịch trình, ghi thông tin cần xác nhận'], prompt: 'Bài luyện thêm: khách đứng nhầm cửa. Hỏi vị trí và mô tả cách gặp nhau; dùng giờ và địa điểm giả định được ghi rõ, không coi là lịch vận hành thật.' },
    { id: 'literature', title: 'Văn Miếu — giáo dục và văn hóa', refs: [24,9], goal: 'Thuyết minh theo điểm dừng, giải thích ý nghĩa thay vì chỉ đọc niên đại.', checks: ['Soạn 3 điểm dừng: quan sát → giải thích → câu hỏi cho khách', 'Khởi động 3–5 phút từ dàn ý, đánh dấu dữ kiện cần đối chiếu nguồn', 'Trả lời 3 câu hỏi rồi ghi lỗi / điều chưa biết'], prompt: 'Bài luyện thêm: khách hỏi công trình này có ý nghĩa gì với việc học. Dùng phần đã học, phân biệt dữ kiện đã kiểm tra và điều chưa chắc.' },
    { id: 'hochiminh', title: 'Quảng trường Ba Đình — Lăng Bác — nhà sàn — Một Cột', refs: [9,4,16], goal: 'Luyện mô tả công trình, quy tắc tham quan và chuyển giữa bốn điểm.', checks: ['Có dàn ý riêng cho cả bốn điểm, kèm nguồn cho dữ kiện lịch sử', 'Khởi động 3–5 phút và 3 câu hướng dẫn lịch sự', 'Luyện giải thích phương án khi một điểm không mở; ghi lịch cần xác nhận'], prompt: 'Luyện chuyển lời từ quảng trường sang nhà sàn, rồi mô tả hình hoa sen ở chùa Một Cột. Mở thẻ lịch sử tại điểm này để kiểm tra dữ kiện.' },
    { id: 'tranquoc', title: 'Trấn Quốc', refs: [9,4,23], goal: 'Giới thiệu không gian, ý nghĩa văn hóa và ứng xử khi tham quan.', checks: ['Chuẩn bị 3 điểm quan sát và dữ kiện có nguồn', 'Khởi động 3 phút, phân biệt lịch sử và diễn giải cá nhân', 'Luyện 3 lượt hỏi–đáp về tham quan và ứng xử, ghi câu chưa trả lời được'], prompt: 'Bài luyện thêm theo tour: giới thiệu một điểm quan sát cho khách. Các bài liên quan chỉ hỗ trợ ngôn ngữ; không dùng nhận định “cổ nhất / linh thiêng nhất” nếu chưa có nguồn phù hợp.' },
    { id: 'oldquarter', title: 'Phố cổ và đời sống địa phương', refs: [25,5], goal: 'Dẫn đi bộ, kể về nghề và kết nối với điều khách đang thấy.', checks: ['Soạn 3 điểm dừng và lời nối giữa các điểm', 'Khởi động 3–5 phút, hỏi khách 2 câu mở', 'Luyện tình huống lạc đoàn và nhắc điểm hẹn'], prompt: 'Bài luyện thêm: khách hỏi phố ngày nay còn làm nghề cũ không. Chỉ mô tả điều đã kiểm tra hoặc quan sát; không khẳng định mọi phố đều giữ nghề cũ.' },
    { id: 'lake', title: 'Hoàn Kiếm và Ngọc Sơn', refs: [22,9,23], goal: 'Kể chuyện có cấu trúc, phân biệt truyền thuyết và lịch sử.', checks: ['Chuẩn bị dàn ý hồ và đền riêng, ghi nguồn cho dữ kiện', 'Khởi động 3–5 phút, gọi rõ truyền thuyết là truyền thuyết', 'Luyện 3 câu hỏi bất ngờ, ghi câu cần tìm hiểu thêm'], prompt: 'Bài luyện thêm: khách hỏi câu chuyện trả kiếm có phải sự kiện lịch sử không. Phân biệt rõ truyền thuyết với bằng chứng lịch sử; bài I22 hỗ trợ phần hồ, không mặc định bao quát hết Ngọc Sơn.' },
    { id: 'closing', title: 'Phố đường tàu có điều kiện — kết thúc tour', refs: [4,13,14], goal: 'Thông báo điều kiện tham quan, chi phí đồ uống và phương án thay thế.', checks: ['Nói rõ đồ uống khách tự trả theo chương trình', 'Luyện giải thích không vào khi không được phép / không đủ điều kiện', 'Ghi âm 90 giây chốt điểm hẹn, về khách sạn và chào đoàn'], prompt: 'Bài luyện thêm: khách muốn vào phố đường tàu nhưng không thể tham quan. Đề xuất phương án phù hợp sau khi xác nhận với điều hành; không hứa chắc giờ tàu hoặc quyền vào.' },
    { id: 'rehearsal', title: 'Chạy thử toàn tuyến và hỏi–đáp', refs: [16,23], goal: 'Tự điều phối và thuyết minh bằng tiếng Ý theo tuyến đã nhận.', checks: ['Diễn tập đủ 10 điểm, mỗi điểm ít nhất 15 phút nói; thêm chuyển điểm và giờ hẹn', 'Trả lời 10 câu hỏi không chuẩn bị; ghi câu chưa hiểu / chưa trả lời được', 'Luyện 3 tình huống: lạc khách, đóng cửa, khách mệt', 'Nhờ người nghe tiếng Ý phản hồi; lưu nhận xét và kế hoạch sửa'], prompt: 'Bài luyện thêm: mô phỏng khách ngắt lời giữa phần thuyết minh. Bản chạy thử rút gọn không thay thế một ngày tour đầy đủ và không tự chứng nhận sẵn sàng dẫn tour.' }
  ];
  const el = (tag, text, cls) => { const e = document.createElement(tag); if(text) e.textContent=text; if(cls)e.className=cls; return e; };
  function read() {
    try { const x=JSON.parse(localStorage.getItem(KEY)||'{}'); return x && typeof x==='object' && !Array.isArray(x) ? x : {}; } catch { return {}; }
  }
  const questions = [
    ['Đoàn gặp nhau lúc nào?', ['08:00','08:30','09:30'], 1, 'alle otto e trenta = lúc 8 giờ 30'],
    ['Điểm hẹn ở đâu?', ['Trước quầy lễ tân','Trước cửa bảo tàng','Trên xe'], 0, 'davanti alla reception = trước quầy lễ tân'],
    ['Nếu đến muộn, khách cần làm gì?', ['Tự đi đến điểm tham quan','Đợi đến trưa','Gọi hướng dẫn viên trước khi khởi hành'], 2, 'chiamatemi prima di partire = gọi cho tôi trước khi khởi hành'],
    ['Khách nói “Non ho capito. Può ripetere più lentamente?” Bạn nên làm gì?', ['Nói lại chậm hơn','Đổi điểm tham quan','Yêu cầu khách thanh toán'], 0, 'Khách chưa hiểu và muốn bạn nhắc lại chậm hơn.'],
    ['Cách nào xác nhận số khách lịch sự?', ['Dovete essere cinque!','Mi conferma che siete in cinque?','Siete sempre in ritardo.'], 1, 'Mi conferma che…? = Anh/chị xác nhận giúp tôi…?'],
    ['Chưa biết câu trả lời về lịch sử, chọn cách phản hồi phù hợp.', ['Invento una data.','È sicuramente così.','Non ne sono sicura. Verifico e vi aggiorno.'], 2, 'Thừa nhận chưa chắc, kiểm tra rồi cập nhật; không đoán dữ kiện.']
  ];
  const entryTasks = [
    {title:'Chào khách · 60–90 giây', prompt:'Bạn là hướng dẫn viên duy nhất nói tiếng Ý. Chào đoàn, giới thiệu bản thân và vai trò, mời khách hỏi khi cần.', criteria:['Chào lịch sự và giới thiệu rõ tên / vai trò','Dùng câu tiếng Ý có nghĩa, ngữ pháp và từ vựng phù hợp','Mời khách hỏi / đề nghị hỗ trợ bằng cách nói lịch sự'], stage:'welcome'},
    {title:'Thuyết minh · 2 phút', prompt:'Chọn Văn Miếu, Hoàn Kiếm hoặc một điểm bạn đã biết. Giới thiệu điều khách có thể quan sát, giải thích một ý có căn cứ rồi hỏi khách một câu. Đánh dấu điều chưa biết, không bịa lịch sử.', criteria:['Có mở ý, giải thích và câu kết / chuyển ý','Phân biệt điều đã biết với điều cần kiểm tra','Đặt một câu hỏi liên quan cho khách và dùng tiếng Ý dễ hiểu'], stage:'literature'},
    {title:'Phản xạ xử lý tình huống · 2 phút', prompt:'Khách nói: “Mi sono perso. Non vedo il gruppo. Dove devo andare?” Hỏi vị trí, mô tả điểm hẹn giả định, nhờ khách xác nhận lại. Sau đó luyện câu xin nhắc lại khi nghe chưa rõ.', criteria:['Hỏi khách đang ở đâu trước khi chỉ đường','Nêu điểm hẹn rõ và kiểm tra khách đã hiểu','Biết xin nói chậm / nhắc lại mà không đoán ý'], stage:'logistics'}
  ];
  const stageCriteria=['Đáp ứng mục tiêu giao tiếp trong đề bài','Ngữ pháp, từ vựng tiếng Ý truyền đạt được ý','Cấu trúc rõ ràng và cách nói phù hợp khi dẫn khách'];
  function entryTest(root,refreshStudy) {
    const testKey = KEY + '-entry-test';
    const speech = 'Buongiorno, sono la vostra guida. Ci incontriamo alle otto e trenta davanti alla reception. Portate una bottiglia d’acqua. Se arrivate in ritardo, chiamatemi prima di partire.';
    let draft = {};
    try { const x=JSON.parse(localStorage.getItem(testKey)||'{}'); if(x && typeof x==='object' && !Array.isArray(x))draft=x; } catch {}
    if(!Array.isArray(draft.answers))draft.answers=[];
    if(!Array.isArray(draft.notes))draft.notes=[];
    const panel=el('details',null,'card');panel.open=!draft.submitted;panel.id='hanoi-entry-test';
    panel.append(el('summary','Kiểm tra đầu vào · 20 phút'));
    panel.append(el('p','0–2 phút chuẩn bị; 2–7 phút nghe / đọc và chọn đáp án; 7–16 phút nói; 16–20 phút gửi bài cho AI và đọc nhận xét. Bài chẩn đoán tự soạn theo tình huống tour, không phải chứng chỉ CEFR hay xác nhận đủ năng lực dẫn tour. Không tra cứu / đọc mẫu trước lần thử đầu.'));
    const status=el('p');status.setAttribute('role','status');panel.append(status);
    const result=el('div');result.setAttribute('aria-live','polite');
    const saveDraft=()=>{try{localStorage.setItem(testKey,JSON.stringify(draft));status.textContent='Đã lưu riêng trên thiết bị.';return true;}catch{status.textContent='Không lưu được. Sao chép câu trả lời / kết quả trước khi rời trang.';return false;}};
    const changed=()=>{draft.submitted=false;result.replaceChildren();saveDraft();refreshStudy();};
    panel.append(el('h2','1. Nghe hiểu và phản hồi'));
    panel.append(el('p','Nghe tối đa hai lượt trước khi trả lời 3 câu đầu. Giọng đọc tổng hợp phụ thuộc thiết bị; không dùng để chấm phát âm. Nếu không nghe được, mở bản chữ và chọn chế độ đọc hiểu.'));
    const play=el('button','▶ Nghe tình huống tiếng Ý');play.type='button';
    play.addEventListener('click',()=>{
      if(!window.speechSynthesis || !window.SpeechSynthesisUtterance){status.textContent='Thiết bị không hỗ trợ đọc. Hãy chọn đọc hiểu và mở bản chữ.';return;}
      const voices=window.speechSynthesis.getVoices();const voice=voices.find(v=>/^it[-_]/i.test(v.lang));
      if(!voice){status.textContent='Chưa có giọng tiếng Ý trên thiết bị. Hãy chọn đọc hiểu hoặc thử lại sau khi giọng tải xong.';return;}
      const utterance=new window.SpeechSynthesisUtterance(speech);utterance.lang='it-IT';utterance.voice=voice;utterance.rate=0.9;
      utterance.onerror=()=>{status.textContent='Không phát được âm thanh. Chuyển sang đọc hiểu; chưa đánh giá nghe.';};window.speechSynthesis.cancel();window.speechSynthesis.speak(utterance);
    });panel.append(play);
    const transcript=el('details');transcript.append(el('summary','Bản chữ — mở khi chuyển sang đọc hiểu hoặc sau khi tự làm'),el('p',speech));
    transcript.addEventListener('toggle',()=>{if(transcript.open && !draft.submitted){draft.mode='reading';mode.value='reading';changed();}});panel.append(transcript);
    const modeLabel=el('label','Bạn thực hiện 3 câu đầu bằng cách nào?');modeLabel.htmlFor='entry-mode';const mode=el('select');mode.id='entry-mode';
    [['','Chọn cách làm'],['listening','Nghe, chưa xem bản chữ'],['reading','Đọc bản chữ / vừa nghe vừa đọc']].forEach(([value,text])=>{const o=el('option',text);o.value=value;mode.append(o);});mode.value=draft.mode||'';mode.addEventListener('change',()=>{draft.mode=mode.value;changed();});panel.append(modeLabel,mode);
    questions.forEach(([q,choices],i)=>{const label=el('label',(i+1)+'. '+q);label.htmlFor='entry-q-'+i;const select=el('select');select.id=label.htmlFor;select.style.cssText='width:100%;padding:10px;white-space:normal';const empty=el('option','Chọn câu trả lời');empty.value='';select.append(empty);choices.forEach((c,j)=>{const o=el('option',c);o.value=String(j);select.append(o);});select.value=Number.isInteger(draft.answers[i])?String(draft.answers[i]):'';select.addEventListener('change',()=>{draft.answers[i]=select.value===''?null:Number(select.value);changed();});panel.append(label,select);});
    panel.append(el('h2','2. Nói và xử lý tình huống — AI chấm'));
    panel.append(el('p','Nộp âm thanh để đánh giá bài nói, hoặc chọn bài viết để luyện viết riêng. Không tự cho điểm. Kết quả tự đánh giá cũ không dùng để kết luận trình độ; ghi chú cũ vẫn giữ trên thiết bị.'));
    entryTasks.forEach((task,t)=>{
      window.ItalianAIGrader.mountTask(panel,{...task,id:'entry-'+t},()=>{if(draft.submitted)report();refreshStudy();});
      if(draft.notes[t]) {const old=el('details');old.append(el('summary','Ghi chú cũ (không phải điểm)'),el('p',String(draft.notes[t])));panel.append(old);}
    });
    const report=()=>{
      result.replaceChildren();
      const correct=questions.reduce((n,q,i)=>n+(draft.answers[i]===q[2]?1:0),0);
      result.append(el('h2','Kết quả chẩn đoán'),el('p','Hiểu tình huống: '+correct+'/6 câu đúng. Ba câu đầu: '+(draft.mode==='listening'?'tự xác nhận làm bằng nghe.':'làm bằng đọc; chưa đánh giá nghe.')));
      questions.forEach((q,i)=>result.append(el('p',(draft.answers[i]===q[2]?'✓ ':'✗ ')+(i+1)+'. '+q[1][q[2]]+' — '+q[3])));
      const priorities=[];
      if(draft.mode!=='listening' || questions.slice(0,3).some((q,i)=>draft.answers[i]!==q[2]))priorities.push('Ưu tiên nghe: chặng Đón khách, điểm hẹn và di chuyển; nghe–nhắc lại số giờ, vị trí và yêu cầu của khách.');
      if(questions.slice(3).some((q,i)=>draft.answers[i+3]!==q[2]))priorities.push('Ôn cách xác nhận thông tin, xin nhắc lại và phản hồi khi chưa biết; bắt đầu ở chặng Chào khách và Đón khách.');
      entryTasks.forEach((task,t)=>{
        const grade=window.ItalianAIGrader.outcome('entry-'+t);
        if(grade?.status==='partial'){
          const count=grade.criteria.filter(c=>c.score!==null).length;
          result.append(el('p',task.title+': đã chấm '+count+'/3 tiêu chí. Xem bản chép lời và nhận xét trong bài.'));
          return;
        }
        if(grade?.status==='insufficient_evidence'){result.append(el('p',task.title+': AI đã phản hồi nhưng chưa đủ dẫn chứng để chấm.'));return;}
        if(!grade||grade.status!=='graded') {result.append(el('p',task.title+': Chờ AI chấm, chưa có điểm.'));return;}
        if(grade.kind!=='audio') {result.append(el('p',task.title+': đã chấm bản viết; chưa đánh giá bài nói.'));return;}
        const score=grade.criteria.reduce((n,c)=>n+c.score,0);
        result.append(el('p',task.title+': AI chấm '+score+'/12 cho bản âm thanh đã nộp.'));
        if(score<9)priorities.push('Ưu tiên '+task.title.toLowerCase()+': luyện theo nhận xét AI, rồi nộp bản mới.');
      });
      if(!priorities.length)priorities.push('Đọc nhận xét từng bài AI đã chấm; hoàn thành các phần còn chờ trước khi chọn mục tiêu tiếp theo.');
      priorities.forEach(p=>result.append(el('p','→ '+p)));
      result.append(el('p','Đây là gợi ý ưu tiên, không tự đổi bài hay đánh dấu chặng đã xong. Điểm AI có thể sai; chưa xác minh độ đúng lịch sử hoặc khả năng nghe khách thật. Làm lại sau khi đã luyện, không học thuộc đáp án để coi là tiến bộ.'));
    };
    const submit=el('button','Xem kết quả và phần cần ưu tiên');submit.type='button';submit.addEventListener('click',()=>{
      if(!['listening','reading'].includes(draft.mode)||questions.some((q,i)=>!Number.isInteger(draft.answers[i])||draft.answers[i]<0||draft.answers[i]>=q[1].length)) {status.textContent='Hãy chọn cách nghe / đọc và trả lời đủ 6 câu. Phần nói được AI chấm riêng sau khi nộp âm thanh.';return;}
      draft.submitted=true;draft.date=new Date().toISOString();saveDraft();report();refreshStudy();
    });panel.append(submit,result);
    if(draft.submitted && draft.answers.length===6)report();
    root.append(panel);
  }

  const base='#tour-ha-noi-3012', cursorKey=KEY+'-reader';
  const steps=['Nắm ý','Nói theo mẫu','Đáp lời khách','Tự thuyết minh'];
  const href=(id,step)=>base+'/hoc/'+id+'/'+(step+1);
  function link(text,url,cls){const a=el('a',text,cls);a.href=url;return a;}
  function button(text,fn,cls='secondary'){
    const b=el('button',text,cls);b.type='button';b.addEventListener('click',fn);return b;
  }
  function detail(title){const d=el('details');d.append(el('summary',title));return d;}
  function it(tag,text){const e=el(tag,text);e.lang='it';return e;}
  const lessons=window.HanoiLessons;
  const legacy=new Map(stages.map(s=>[s.id,s]));
  function readCursor(){try{return JSON.parse(localStorage.getItem(cursorKey))||{};}catch{return {};}}
  const stopsFor=id=>window.HanoiTalks.filter(s=>s.stage===id);
  const completeStop=(data,s)=>data[s.stage]?.longStops?.[s.id]?.done===true;
  function finished(data,id){
    const needed=id==='rehearsal'?window.HanoiTalks:stopsFor(id);
    if(needed.length)return data[id]?.spokenLong===true && needed.every(s=>completeStop(data,s));
    return data[id]?.spoken===true || legacy.get(id).checks.every((_,i)=>data[id]?.checks?.[i]===true);
  }
  let renderRoute,disposePractice,disposeBook;
  function show(hash=location.hash) {
    const root=document.getElementById('root'),shell=el('div',null,'focus-home hanoi-course');
    root.append(shell);
    const home=el('section'),reader=el('section'),tools=el('section'),diagnostic=el('section'),bank=el('div');
    bank.hidden=true;
    const top=el('nav',null,'hanoi-back');top.setAttribute('aria-label','Quay lại lộ trình');
    const status=el('p',null,'muted');status.setAttribute('role','status');
    shell.append(top,home,reader,tools,diagnostic,bank,status);
    const tasks=[...entryTasks.map((t,i)=>({...t,id:'entry-'+i})),
      ...stages.map(s=>({id:'stage-'+s.id,title:s.title,criteria:stageCriteria,stage:s.id}))];
    tasks.push(window.HanoiTransfer.task);
    const study=window.HanoiStudy.mount(tools,tasks,questions,KEY+'-entry-test',id=>{location.hash=base+'/lich-su/'+id;});
    const history=tools.querySelector('#hanoi-history'),plan=tools.querySelector('#hanoi-personal-plan');
    const settingsHost=el('div');window.ItalianAIGrader.settings(settingsHost);
    settingsHost.querySelector('details').open=false;
    bank.append(settingsHost);entryTest(diagnostic,study.refresh);
    const grades=new Map();
    for(const item of lessons){
      const grading=detail('Ghi âm, nộp bài hoặc đọc nhận xét');
      window.ItalianAIGrader.mountTask(grading,{id:'stage-'+item.id,title:item.title,
        prompt:(stopsFor(item.id).length || item.id==='rehearsal'?
          'Đánh giá riêng đoạn tiếng Ý được nộp (tối đa 3 phút nếu là bản ghi). Chấm cách mở ý, triển khai bằng chi tiết, trả lời hoặc chuyển ý trong đoạn mẫu. Không yêu cầu bao quát toàn bài dài và không chấm thời lượng cả điểm.':item.output)+(stopsFor(item.id).length || item.id==='rehearsal'?' Chủ đề: '+item.title:' Các điểm tự kiểm: '+item.rubric.join('. ')),criteria:stageCriteria},study.refresh);
      grades.set(item.id,grading);bank.append(grading);
    }
    function writeStage(id,changes){
      const data=read();data[id]={...data[id],...changes};
      try{localStorage.setItem(KEY,JSON.stringify(data));return true;}
      catch{status.textContent='Thiết bị chưa lưu được. Hãy sao chép ghi chú trước khi rời trang.';return false;}
    }
    function current(data){
      const cursor=readCursor(),saved=lessons.find(x=>x.id===cursor.id);
      const pending=lessons.find(x=>!finished(data,x.id));
      if(saved && (!pending || !finished(data,saved.id)) && Number.isInteger(cursor.step) && cursor.step>=0 && cursor.step<steps.length)
        return {item:saved,step:cursor.step};
      return {item:pending||lessons[lessons.length-1],step:0};
    }
    function homeView(){
      home.replaceChildren();
      const data=read(),{item,step}=current(data),count=lessons.filter(l=>finished(data,l.id)).length;
      const header=el('div',null,'focus-path-header');header.append(el('h1','City tour Hà Nội · Siêu cấp tốc'));
      const card=el('section',null,'focus-current'),copy=el('div',null,'focus-current-copy');
      copy.append(el('p','Bài '+(lessons.indexOf(item)+1)+' / '+lessons.length+' · '+item.minutes+' phút dự kiến','focus-tags'),el('h2',item.title),el('p',item.goal));
      card.append(copy,link(count===lessons.length?'Ôn lại':readCursor().id?'Tiếp tục':'Bắt đầu học',href(item.id,step),'study-primary focus-cta'));
      const menu=detail('Chọn bài · '+count+'/'+lessons.length+' bài đã luyện');menu.className='card hanoi-index';
      for(const group of new Set(lessons.map(l=>l.group))){
        menu.append(el('h3',group));const list=el('ul');
        for(const l of lessons.filter(x=>x.group===group)){
          const row=el('li');row.append(link((lessons.indexOf(l)+1)+'. '+l.title+(finished(data,l.id)?' ✓':''),href(l.id,0)));list.append(row);
        }
        menu.append(list);
      }
      const nextStop=window.HanoiTalks.find(s=>!completeStop(data,s))||window.HanoiTalks[0];
      const stopCount=window.HanoiTalks.filter(s=>completeStop(data,s)).length;
      menu.append(link('Luyện nói tại điểm · '+stopCount+'/'+window.HanoiTalks.length+' điểm đủ 15 phút · '+nextStop.title,
        href(nextStop.stage,3)+'/'+nextStop.id,'hanoi-reference'));
      const links=el('nav',null,'hanoi-links');links.setAttribute('aria-label','Ôn tập và công cụ');
      links.append(link('Ôn lỗi của mình',base+'/on'),link('Thẻ lịch sử',base+'/lich-su'),link('Kiểm tra đầu vào',base+'/dau-vao'));
      const schedule=detail('Khung giờ và sao lưu');
      schedule.append(link('Lịch cấp tốc 23–30/12',base+'/lich'),el('p','Chọn quỹ giờ cho mỗi ngày học. Ôn bằng sổ 18 trang. Học bản chính 76 trang, hiểu lời Việt, đọc to lời Ý rồi gấp mẫu và tự kể. 23/12 là buổi tùy chọn. Từ 24 đến 28/12, chia 10 lượt tự dẫn sau khi học từng điểm. Hai ngày cuối chỉ ôn nhẹ.'),
        button('Xuất tiến độ lộ trình tour (.json)',()=>{
          const url=URL.createObjectURL(new Blob([JSON.stringify({roadmap:KEY,data:read()},null,2)],{type:'application/json'}));
          const a=link('',url);a.download='hanoi-tour-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
        }));
      const guides=detail('Học kiến thức trước khi nói · 10 địa điểm');
      guides.className='card hn-guides-index';
      for(const s of window.HanoiTalks){
        guides.append(link(s.title,window.HanoiCalendar.lessonPath(window.HanoiCalendar.stopDay(s.id)),'hn-more'));
      }
      home.append(header,window.HanoiCalendar.banner(),guides,card,menu,links,schedule);
    }
    function listen(text,status){
      return button('Nghe tiếng Ý',()=>{
        if(reader.querySelector('[data-recording="true"]')){
          status.textContent='Dừng thu trước khi nghe mẫu để tránh thu lẫn giọng đọc.';return;
        }
        reader.querySelector('.lesson-voice audio')?.pause();
        window.say(text,.85,()=>{
          status.textContent='Thiết bị chưa phát được giọng đọc. Bạn có thể đọc câu mẫu rồi tự nói lại.';
        });
      });
    }
    function interruptions(){
      const box=detail('Luyện khi khách ngắt lời'),cards=el('div');
      const draw=()=>{
        const pool=lessons.slice(0,-1);cards.replaceChildren();
        for(let i=0;i<2;i++){
          const [l]=pool.splice(Math.floor(Math.random()*pool.length),1);
          const hint=detail('Đối chiếu sau khi trả lời');hint.append(it('p',l.choices[l.right]),el('p',l.why));
          cards.append(it('blockquote',l.guest),hint);
        }
      };
      box.append(el('p','Trả lời hai khách rồi tự nói một câu để quay về điểm dừng đang giới thiệu.'),
        button('Rút hai câu hỏi',draw),cards);return box;
    }
    function speakingPractice(stops, initialId, mode='reader') {
      const trial=mode==='trial', sprint=mode==='sprint', run=mode==='run'||sprint, target=trial?3:15;
      const stage=sprint?'sprint':trial?'calendar':run?'rehearsal':stops[0].stage, saved=read()[stage]||{};
      const bucket=sprint?'timed':trial?'trialStops':run?'runStops':'longStops', cursor=sprint?'lastTimed':run?'runLast':'lastStop';
      let stop=stops.find(s=>s.id===(initialId||(sprint?null:saved[cursor]))) ||
        stops.find(s=>!saved[bucket]?.[s.id]?.done) || stops[0];
      const box=el('section',null,'hanoi-speaking');
      if(mode!=='reader')box.classList.add('hn-panel');
      if(run||mode==='reader')box.append(el(mode==='reader'?'h3':'h2',sprint?'Đồng hồ tự dẫn':run?'Tổng duyệt từng điểm':'Bài nói 15 phút tại từng điểm'));
      const select=el('select'),label=el('label','Chọn điểm thuyết minh');
      select.id='hanoi-speaking-stop';label.htmlFor=select.id;
      for(const s of stops){const option=el('option',s.title);option.value=s.id;select.append(option);}
      select.value=stop.id;
      if(!sprint && initialId===stop.id && saved.lastStop!==stop.id)writeStage(stage,{lastStop:stop.id});
      if(stops.length>1)box.append(label,select);
      const area=el('div');box.append(area);
      let pauseCurrent=()=>{};
      function display() {
        area.replaceChildren();
        const record=()=>read()[stage]?.[bucket]?.[stop.id]||{};
        const save=changes=>{
          const longStops=read()[stage]?.[bucket]||{};
          return writeStage(stage,{[bucket]:{...longStops,[stop.id]:{...longStops[stop.id],...changes}}});
        };
        if(trial || run){
          if(run)area.append(el('h4',stop.title));
          if(run){
            const cues=detail('Gợi nhớ khi bí ý');
            if(sprint){
              for(const [i,b] of stop.blocks.entries()){
                cues.append(el('p',(3*i)+'–'+(3*i+3)+' phút · '+b.title),el('small',b.develop));
              }
              cues.append(link('Đọc lại · '+stop.title,base+'/tom-tat/'+stop.id,'hn-more'));
            }else cues.append(el('p',window.HanoiGuides[stop.id].map(b=>b.place).join(' → ')));
            area.append(cues);
          }
        }else{
          const outline=detail('Dàn ý theo lối tham quan');
          window.HanoiGuides[stop.id].forEach((p,i)=>outline.append(el('p',(i+1)+'. '+p.place),it('p',p.lead),el('small',p.translation)));
          const prompts=mode==='daily'?detail('Bài tập mở rộng và nguồn tham khảo'):area;
          area.append(outline);
          prompts.append(el('h4',stop.title),el('p','Năm lượt 3 phút dưới đây dùng để ghép các mốc sau khi học. Lượt cuối tự dẫn theo đúng thứ tự, đủ ít nhất 15 phút ở riêng điểm này.'));
          const sources=detail('Tài liệu tham khảo');sources.className='hn-refs';
          for(const key of stop.sources){
            const [name,fact,url]=window.HanoiTalkSources[key];
            const ref=link(name,url);ref.target='_blank';ref.rel='noopener noreferrer';
            sources.append(el('p',fact),ref);
          }
          prompts.append(sources,el('p','Có thể kể theo dàn ý đã học ở trên. Muốn luyện thêm, chọn một bài tập bên dưới, kể lại, triển khai tình huống rồi đáp khách.'));
          stop.blocks.forEach((block,i)=>{
            const panel=detail((i*3)+'–'+((i+1)*3)+' phút · '+block.title);
            panel.className='hanoi-speaking-block';panel.open=i===0&&mode==='reader';
            const sample=detail('Xem và nghe đoạn mẫu tiếng Ý');
            const voiceStatus=el('p');voiceStatus.setAttribute('role','status');
            if(block.keys.length>1){
              // The timer groups several landmarks. Never play them as a single example.
              for(const key of block.keys){
                const p=window.HanoiGuides[stop.id].find(part=>part.key===key);
                const segment=detail(p.place);
                segment.append(it('blockquote',p.lead),el('p',p.translation),listen(p.lead,voiceStatus),
                  link('Học riêng mốc này',window.HanoiCalendar.path(window.HanoiCalendar.stopDay(stop.id))+'/y-'+p.key));
                sample.append(segment);
              }
            }else sample.append(it('blockquote',block.model),listen(block.model,voiceStatus));
            sample.append(voiceStatus);
            const reply=detail('Gợi ý mở lời đáp');reply.append(it('p',block.reply));
            panel.append(el('p','1. Tự giới thiệu ý “'+block.title+'” cho một khách mới đến.'),sample,
              el('p','2. '+block.develop),el('p','3. Trả lời khách, thêm một ví dụ rồi nối sang ý tiếp theo.'),it('blockquote',block.guest),reply);
            prompts.append(panel);
          });
          if(prompts!==area)area.append(prompts);
        }
        const clock=el('output'),clockLabel=el('span','Giờ bạn nói');
        clock.setAttribute('aria-label','Thời gian tự bấm cho điểm này');clock.setAttribute('aria-live','off');
        let elapsed=Number(record().ms)||0,start=null,tick;
        const total=()=>elapsed+(start===null?0:Math.max(0,performance.now()-start));
        const toggle=button('Bắt đầu nói',()=>{if(start!==null){pause();return;}start=performance.now();tick=setInterval(paint,250);paint();});
        const certify=button('Xác nhận lượt vừa nói đủ '+target+' phút',()=>{if(total()<target*60000)return;pause();if(save({done:true}))showResult();});
        const again=button('Bấm giờ lượt mới',()=>{pause();if(save({ms:0})){elapsed=0;paint();}});
        const feedback=el('p');feedback.setAttribute('role','status');
        function paint(){
          const ms=total(),seconds=Math.floor(ms/1000);
          clock.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
          toggle.textContent=start!==null?'Tạm dừng':elapsed>0?'Tiếp tục nói':'Bắt đầu nói';
          certify.disabled=ms<target*60000;again.hidden=ms===0;
        }
        function pause(){
          if(start===null)return;
          elapsed=total();start=null;clearInterval(tick);save({ms:Math.floor(elapsed)});paint();
        }
        pauseCurrent=pause;
        const offline=detail('Tôi dùng đồng hồ riêng');
        const minutes=el('input'),minuteLabel=el('label','Số phút chính bạn đã nói trong một lượt tại '+stop.title);
        minutes.id='hanoi-external-minutes';minuteLabel.htmlFor=minutes.id;minutes.type='number';minutes.min=String(target);minutes.step='any';minutes.inputMode='decimal';
        const external=button('Lưu lượt tự bấm giờ',()=>{
          const value=minutes.valueAsNumber;
          if(!Number.isFinite(value)||value<target){feedback.textContent='Cần ít nhất '+target+' phút bạn tự nói ở riêng điểm này.';minutes.focus();return;}
          pause();if(save({done:true,externalMinutes:value}))showResult();
        });
        offline.append(minuteLabel,minutes,external);
        const result=el('p');
        function showResult(){
          result.textContent=record().done?'✓ Đã tự xác nhận ít nhất '+target+' phút tại '+stop.title+'.':'Chưa xác nhận đủ '+target+' phút ở điểm này.';
          if(run){
            const done=read()[stage]?.[bucket]||{};
            for(const [i,s] of stops.entries())select.options[i].textContent=(done[s.id]?.done?'✓ ':'')+s.title;
            const count=stops.filter(s=>done[s.id]?.done).length;
            result.textContent+=sprint?' Đã tập '+count+'/'+stops.length+' điểm của buổi này.':
              ' Tổng duyệt '+count+'/10 điểm · '+count*15+'/150 phút đạt yêu cầu.';
          }
          feedback.textContent='';
          box.dispatchEvent(new Event('tour-speaking-updated',{bubbles:true}));
        }

        const bar=el('div',null,'hanoi-clock');bar.append(clockLabel,clock,toggle,certify,again);
        area.append(el('h4','Lượt tự dẫn đủ '+target+' phút'),el('p','Đồng hồ chỉ tính thời gian, không thu âm. Tạm dừng khi đọc mẫu, nghe khách hoặc nghỉ. Bấm “Bấm giờ lượt mới” trước lượt cuối nếu đã tập từng ý.'),bar,offline,result,feedback,
          el('p',trial||sprint||mode==='daily'?'Mở “Thu âm và chấm phát âm” bên dưới để tập một đoạn tối đa 3 phút. Dùng máy ghi âm riêng nếu muốn lưu cả lượt dài.':'Muốn nghe lại cả lượt, hãy dùng ứng dụng ghi âm trên thiết bị. Để nhận góp ý từ AI, gửi riêng một đoạn tối đa 3 phút ở mục ghi âm bên dưới.'));
        if(mode==='reader'){
          const cal=window.HanoiCalendar;
          box.querySelector('.hn-more')?.remove();
          box.insertBefore(link('Học kiến thức và lời dẫn theo từng mốc · '+stop.title,cal.lessonPath(cal.stopDay(stop.id)),'hn-more'),area);
        }
        paint();showResult();
      }
      select.addEventListener('change',()=>{
        pauseCurrent();stop=stops.find(s=>s.id===select.value);
        if(location.hash.startsWith(href(stage,3)+'/'))window.history.replaceState(window.history.state,'',href(stage,3)+'/'+stop.id);
        writeStage(stage,{[cursor]:stop.id});display();
      });
      const onHidden=()=>{if(document.hidden)pauseCurrent();};
      document.addEventListener('visibilitychange',onHidden);
      window.addEventListener('pagehide',pauseOnExit);
      function pauseOnExit(){pauseCurrent();}
      disposePractice=()=>{
        pauseCurrent();document.removeEventListener('visibilitychange',onHidden);window.removeEventListener('pagehide',pauseOnExit);
        disposePractice=null;
      };
      display();return box;
    }
    function transferGrading(){
      if(!grades.has('transfer')){
        const grading=detail('Ghi âm, nộp bài hoặc đọc nhận xét');
        window.ItalianAIGrader.mountTask(grading,window.HanoiTransfer.task,study.refresh);
        grades.set('transfer',grading);
      }
      return gradingFor('transfer');
    }
    function gradingFor(id){
      const grading=grades.get(id);
      grading.ontoggle=()=>{
        if(grading.open&&grading.isConnected){
          const voice=reader.querySelector('.lesson-voice[open]');
          if(voice)voice.open=false;
        }
        if(!grading.open)grading.querySelector('[data-ai-task]').dispatchEvent(new Event('tour-leave-task'));
      };
      grading.querySelector('summary').after(settingsHost);
      return grading;
    }
    function readerView(item,step,stopId){
      reader.replaceChildren();const id=item.id,n=lessons.indexOf(item),old=legacy.get(id),data=read();
      try{localStorage.setItem(cursorKey,JSON.stringify({id,step}));}catch{status.textContent='Thiết bị chưa lưu được vị trí đang học.';}
      const card=el('article',null,'card hanoi-reader'),heading=el('h1',item.title);
      card.append(el('p','Bài '+(n+1)+' / '+lessons.length+' · '+item.group,'muted'),heading);
      const track=el('nav',null,'hanoi-steps');track.setAttribute('aria-label','Các bước của bài');
      steps.forEach((name,i)=>{const a=link((i+1)+'. '+name,href(id,i));if(i===step)a.setAttribute('aria-current','step');track.append(a);});
      card.append(track);const body=el('section',null,'hanoi-step-body');body.dataset.step=String(step+1);
      if(step===0){
        body.append(el('h2',item.goal));
        for(const s of stopsFor(id)){
          body.append(link('Học kiến thức và nghe lời dẫn · '+s.title,window.HanoiCalendar.lessonPath(window.HanoiCalendar.stopDay(s.id)),'hn-more'));
        }
        body.append(el('p',item.recall));
        if(id==='welcome'||id==='logistics')body.append(link('Luyện cả hành trình từ sân bay về khách sạn',base+'/don-khach','hn-more'));
        const list=el('dl');item.phrases.forEach(([phrase,meaning])=>list.append(it('dt',phrase),el('dd',meaning)));body.append(list);
        const facts=window.HanoiHistory.filter(c=>c.stage===id);
        if(facts.length){
          const box=detail('Dữ kiện và nguồn tại điểm này');box.className='hn-refs';
          facts.forEach(c=>{box.append(el('h4',c.title),el('p',c.fact),it('p',c.italian));c.sources.forEach(([name,url])=>{const a=link(name,url);a.target='_blank';a.rel='noopener noreferrer';box.append(a);});});body.append(box);
        }
      }else if(step===1){
        body.append(el('h2','Nói theo từng ý'));
        const audioStatus=el('p');audioStatus.setAttribute('role','status');
        for(const [line,meaning] of item.model){
          const phrase=el('div',null,'hanoi-model'),gloss=detail('Xem ý tiếng Việt');gloss.append(el('p',meaning));
          phrase.append(it('blockquote',line),listen(line,audioStatus),gloss);body.append(phrase);
        }
        body.append(audioStatus,el('p','Lời chuyển sau phần này'),it('blockquote',item.bridge));
        if(stopsFor(id).length)body.append(link('Mở lộ trình và bài nói 15 phút tại từng điểm',href(id,3)));
      }else if(step===2){
        body.append(el('h2','Khách hỏi'),it('blockquote',item.guest));
        const answer=el('p');answer.setAttribute('role','status');body.append(listen(item.guest,answer));
        item.choices.forEach((choice,i)=>{
          const b=button(choice,()=>{answer.textContent=(i===item.right?'Đúng. ':'Thử lại. ')+item.why;});
          b.classList.add('hanoi-choice');b.lang='it';body.append(b);
        });
        body.append(answer,el('h3','Đổi tình huống'),el('p',item.variation));
      }else{
        body.append(el('h2','Tự nói bằng lời của bạn'),el('p',item.output),el('p','Dàn ý: '+item.cues));
        const localStops=stopsFor(id);
        if(localStops.length)body.append(speakingPractice(localStops,stopId));
        if(id==='rehearsal'){
          const recap=el('section');recap.append(el('h3','10 điểm · tối thiểu 150 phút nói'));
          for(const stop of window.HanoiTalks){
            recap.append(link((completeStop(data,stop)?'✓ ':'')+stop.title+' · 15 phút',href(stop.stage,3)+'/'+stop.id,'hanoi-reference'));
          }
          body.append(recap);
        }
        const list=el('ul');item.rubric.forEach(c=>list.append(el('li',c)));body.append(el('h3','Nghe lại và tự kiểm'),list);
        if(id==='rehearsal')body.append(interruptions());
        const label=el('label','Ghi lại một lỗi và câu đã sửa'),note=el('textarea');note.id='hanoi-note-'+id;label.htmlFor=note.id;
        note.value=typeof data[id]?.note==='string'?data[id].note:'';note.rows=2;
        note.addEventListener('input',()=>writeStage(id,{note:note.value}));body.append(label,note);
        body.append(window.ItalianAIGrader.pronunciation('stage-'+id,item.title,item.model.map(line=>line[0])),gradingFor(id));
        const more=detail('Luyện mở rộng và bài chính liên quan');
        old.checks.forEach((text,i)=>{
          const row=el('label',null,'hanoi-check'),check=el('input');check.type='checkbox';check.checked=data[id]?.checks?.[i]===true;
          check.addEventListener('change',()=>{const stored=read()[id]?.checks;const checks=Array.isArray(stored)?[...stored]:[];checks[i]=check.checked;if(!writeStage(id,{checks}))check.checked=!check.checked;});
          row.append(check,' '+text);more.append(row);
        });
        old.refs.forEach(number=>{const l=window.CURRICULUM.lessons.find(x=>x.number===number);if(l)more.append(link('I'+number+' · '+l.title,'#bai/I'+number,'hanoi-reference'));});body.append(more);
      }
      const footer=el('nav',null,'hanoi-footer');footer.setAttribute('aria-label','Điều hướng bài');
      footer.append(link(step?'← Bước trước':'← Danh sách bài',step?href(id,step-1):base));
      if(step<3)footer.append(link('Tiếp tục',href(id,step+1),'study-primary focus-cta'));
      else {
        const needed=id==='rehearsal'?window.HanoiTalks:stopsFor(id);
        const label=()=>{
          const current=read(),missing=needed.find(s=>!completeStop(current,s));
          if(missing)return 'Luyện tiếp · '+missing.title;
          return finished(current,id)?(n===lessons.length-1?'Về lộ trình':'Bài tiếp theo'):'Đã tự luyện · hoàn thành bài';
        };
        const action=button(label(),()=>{
          const missing=needed.find(s=>!completeStop(read(),s));
          if(missing){
            const message='Còn '+missing.title+' chưa xác nhận đủ 15 phút. Bạn có thể tiếp tục tại điểm này.';
            const target=href(missing.stage,3)+'/'+missing.id;
            if(location.hash!==target)location.hash=target;
            else {status.textContent=message;status.scrollIntoView?.({block:'center'});}
            return;
          }
          if(!finished(read(),id) && !writeStage(id,needed.length?{spoken:true,spokenLong:true}:{spoken:true}))return;
          const next=lessons[n+1];location.hash=next?href(next.id,0):base;
        },'study-primary focus-cta');
        body.addEventListener('tour-speaking-updated',()=>{action.textContent=label();});
        footer.append(action);
      }
      card.append(body,footer);reader.append(card);
    }
    renderRoute=(hash,focus=false)=>{
      disposePractice?.();disposeBook?.();disposeBook=null;
      // Keep recordings and in-flight grades mounted while switching tour screens.
      for(const container of [reader,diagnostic])if(!container.hidden)
        container.querySelectorAll('[data-ai-task]').forEach(task=>{
          task.dispatchEvent(new Event('tour-leave-task'));
          if(task.closest('.lesson-voice'))task.remove();
        });
      for(const grading of grades.values())if(grading.parentElement!==bank)bank.append(grading);
      bank.append(settingsHost);status.textContent='';
      const [,view,arg,index,stopId]=hash.split('/');
      const item=view==='hoc' && lessons.find(l=>l.id===arg);
      const step=/^[1-4]$/.test(index)?Number(index)-1:0;
      const review=view==='on',hist=view==='lich-su',test=view==='dau-vao',calendar=view==='lich',transfer=view==='don-khach';
      const reread=view==='doc-lai',book=view==='doc-lien'||view==='tom-tat';
      const atHome=!book&&!reread&&!transfer&&!calendar&&!item&&!review&&!hist&&!test;
      home.hidden=!atHome;reader.hidden=!book&&!reread&&!transfer&&!item&&!calendar;tools.hidden=!review&&!hist;diagnostic.hidden=!test;
      plan.hidden=!review;history.hidden=!hist;
      top.replaceChildren(link(atHome?'← Lộ trình tiếng Ý':'← Lộ trình siêu cấp tốc',atHome?'#lo-trinh':base));
      const daily=calendar&&window.HanoiSprint.handles(arg,index);
      top.append(link(daily?'Sổ học':'Lịch 23–30/12',daily?'#studio':base+'/lich'));
      if(!atHome&&!book&&!daily){
        top.append(link('Đọc liền',window.HanoiContinuous.from(view,arg,index,stopId,read()),'hn-open-text'));
      }
      if(book)disposeBook=window.HanoiContinuous.render(reader,arg,index,{el,it,link,button,detail,read,writeStage},view==='tom-tat');
      if(reread)window.HanoiReread.render(reader,arg,{el,it,link,button,listen,read,writeStage});
      if(transfer)window.HanoiTransfer.render(reader,arg,{el,it,link,button,detail,listen,read,writeStage,grading:transferGrading});
      if(calendar)window.HanoiCalendar.render(reader,arg,{step:index,el,it,link,button,detail,listen,read,writeStage,completeStop,speakingPractice,grading:gradingFor});
      if(atHome)homeView();
      if(item)readerView(item,step,stopId);
      if(hist && arg)study.openHistory(arg);
      if(test){diagnostic.prepend(settingsHost);diagnostic.querySelector('#hanoi-entry-test').open=true;}
      if(focus){
        const active=item||calendar||transfer||reread||book?reader:review?plan:hist?history:test?diagnostic:home;
        const heading=active.querySelector('h1')||active.querySelector('h2,summary');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
        window.scrollTo(0,0);
      }
    };
    renderRoute(hash);
  }
  window.HanoiRoadmap={show,route:(hash,focus)=>renderRoute?.(hash,focus),dispose:()=>{disposePractice?.();disposeBook?.();disposeBook=null;renderRoute=null;}};
})();
