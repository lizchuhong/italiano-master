/* Independent city-tour preparation. Never writes the main course state. */
(function () {
  'use strict';
  const KEY = 'italiano-hanoi-tour-20261230-v1';
  const stages = [
    { id: 'welcome', title: 'Chào khách và giới thiệu vai trò', refs: [1], goal: 'Chào đoàn, giới thiệu bản thân và vai trò hướng dẫn viên.', checks: ['Tự nói 5 cụm chào / giới thiệu không nhìn mẫu', 'Ghi âm 60–90 giây giới thiệu và nghe lại', 'Ghi 1–3 lỗi cần sửa và nói lại'], prompt: 'Bài luyện thêm: khách hỏi bạn có phải hướng dẫn viên của đoàn không. Chào khách và giới thiệu vai trò, không tự đoán tên đoàn.' },
    { id: 'logistics', title: 'Đón khách, điểm hẹn và di chuyển', refs: [5,13], goal: 'Xác nhận thông tin và giải thích chặng tiếp theo rõ ràng.', checks: ['Nói rõ điểm hẹn, giờ hẹn và nhờ khách nhắc lại', 'Luyện 3 lượt hỏi–đáp về người đến muộn / hành lý / điểm đón', 'Ghi âm 2 phút giới thiệu lịch trình, ghi thông tin cần xác nhận'], prompt: 'Bài luyện thêm: khách đứng nhầm cửa. Hỏi vị trí và mô tả cách gặp nhau; dùng giờ và địa điểm giả định được ghi rõ, không coi là lịch vận hành thật.' },
    { id: 'literature', title: 'Văn Miếu — giáo dục và văn hóa', refs: [24,9], goal: 'Thuyết minh theo điểm dừng, giải thích ý nghĩa thay vì chỉ đọc niên đại.', checks: ['Soạn 3 điểm dừng: quan sát → giải thích → câu hỏi cho khách', 'Nói 3–5 phút từ dàn ý, đánh dấu dữ kiện cần đối chiếu nguồn', 'Trả lời 3 câu hỏi rồi ghi lỗi / điều chưa biết'], prompt: 'Bài luyện thêm: khách hỏi công trình này có ý nghĩa gì với việc học. Dùng phần đã học, phân biệt dữ kiện đã kiểm tra và điều chưa chắc.' },
    { id: 'hochiminh', title: 'Lăng Bác — nhà sàn — Một Cột', refs: [9,4,16], goal: 'Luyện mô tả công trình, quy tắc tham quan và chuyển giữa ba điểm.', checks: ['Có dàn ý riêng cho cả ba điểm, kèm nguồn cho dữ kiện lịch sử', 'Nói 3–5 phút và 3 câu hướng dẫn lịch sự', 'Luyện giải thích phương án khi một điểm không mở; ghi lịch cần xác nhận'], prompt: 'Luyện chuyển lời từ quảng trường sang nhà sàn, rồi mô tả hình hoa sen ở chùa Một Cột. Mở thẻ lịch sử tại điểm này để kiểm tra dữ kiện.' },
    { id: 'tranquoc', title: 'Trấn Quốc', refs: [9,4,23], goal: 'Giới thiệu không gian, ý nghĩa văn hóa và ứng xử khi tham quan.', checks: ['Chuẩn bị 3 điểm quan sát và dữ kiện có nguồn', 'Nói 3 phút, phân biệt lịch sử và diễn giải cá nhân', 'Luyện 3 lượt hỏi–đáp về tham quan và ứng xử, ghi câu chưa trả lời được'], prompt: 'Bài luyện thêm theo tour: giới thiệu một điểm quan sát cho khách. Các bài liên quan chỉ hỗ trợ ngôn ngữ; không dùng nhận định “cổ nhất / linh thiêng nhất” nếu chưa có nguồn phù hợp.' },
    { id: 'oldquarter', title: 'Phố cổ và đời sống địa phương', refs: [25,5], goal: 'Dẫn đi bộ, kể về nghề và kết nối với điều khách đang thấy.', checks: ['Soạn 3 điểm dừng và lời nối giữa các điểm', 'Nói 3–5 phút, hỏi khách 2 câu mở', 'Luyện tình huống lạc đoàn và nhắc điểm hẹn'], prompt: 'Bài luyện thêm: khách hỏi phố ngày nay còn làm nghề cũ không. Chỉ mô tả điều đã kiểm tra hoặc quan sát; không khẳng định mọi phố đều giữ nghề cũ.' },
    { id: 'lake', title: 'Hoàn Kiếm và Ngọc Sơn', refs: [22,9,23], goal: 'Kể chuyện có cấu trúc, phân biệt truyền thuyết và lịch sử.', checks: ['Chuẩn bị dàn ý hồ và đền riêng, ghi nguồn cho dữ kiện', 'Kể 3–5 phút, gọi rõ truyền thuyết là truyền thuyết', 'Luyện 3 câu hỏi bất ngờ, ghi câu cần tìm hiểu thêm'], prompt: 'Bài luyện thêm: khách hỏi câu chuyện trả kiếm có phải sự kiện lịch sử không. Phân biệt rõ truyền thuyết với bằng chứng lịch sử; bài I22 hỗ trợ phần hồ, không mặc định bao quát hết Ngọc Sơn.' },
    { id: 'closing', title: 'Phố đường tàu có điều kiện — kết thúc tour', refs: [4,13,14], goal: 'Thông báo điều kiện tham quan, chi phí đồ uống và phương án thay thế.', checks: ['Nói rõ đồ uống khách tự trả theo chương trình', 'Luyện giải thích không vào khi không được phép / không đủ điều kiện', 'Ghi âm 90 giây chốt điểm hẹn, về khách sạn và chào đoàn'], prompt: 'Bài luyện thêm: khách muốn vào phố đường tàu nhưng không thể tham quan. Đề xuất phương án phù hợp sau khi xác nhận với điều hành; không hứa chắc giờ tàu hoặc quyền vào.' },
    { id: 'rehearsal', title: 'Chạy thử toàn tuyến và hỏi–đáp', refs: [16,23], goal: 'Tự điều phối và thuyết minh bằng tiếng Ý theo tuyến đã nhận.', checks: ['Diễn tập 30–45 phút đủ các chặng, chuyển điểm và giờ hẹn', 'Trả lời 10 câu hỏi không chuẩn bị; ghi câu chưa hiểu / chưa trả lời được', 'Luyện 3 tình huống: lạc khách, đóng cửa, khách mệt', 'Nhờ người nghe tiếng Ý phản hồi; lưu nhận xét và kế hoạch sửa'], prompt: 'Bài luyện thêm: mô phỏng khách ngắt lời giữa phần thuyết minh. Bản chạy thử rút gọn không thay thế một ngày tour đầy đủ và không tự chứng nhận sẵn sàng dẫn tour.' }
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
    panel.append(el('summary','Bắt đầu tại đây · Kiểm tra đầu vào 20 phút'));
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

  function show() {
    const root=document.getElementById('root'), data=read();
    const back=el('a','← Lộ trình đang học','btn secondary'); back.href='#lo-trinh'; root.append(back);
    root.append(el('h1','Cấp tốc · City tour Hà Nội 30/12/2026'));
    root.append(el('p','Lộ trình riêng theo chương trình bạn gửi. Checklist và ghi chú lưu riêng trên thiết bị này; không đổi tiến độ, bài hiện tại hay chuỗi học của khóa cũ. Không tự chuyển chặng theo ngày.'));
    const tasks=[
      ...entryTasks.map((t,i)=>({...t,id:'entry-'+i})),
      ...stages.map(s=>({id:'stage-'+s.id,title:s.title,criteria:stageCriteria,stage:s.id}))
    ];
    const study=window.HanoiStudy.mount(root,tasks,questions,KEY+'-entry-test');
    window.ItalianAIGrader.settings(root);
    entryTest(root,study.refresh);
    const status=el('p','', 'muted'); status.setAttribute('role','status'); root.append(status);
    const count=el('p'); root.append(count);
    const schedule=el('details'); schedule.append(el('summary','Giờ học và cách dùng lộ trình'));
    schedule.append(el('p','Sáng 06:35–06:55: 5 phút ôn phần thực sự đã học (chưa học thì đọc mẫu), 10 phút nghe–nhắc lại, 5 phút nói và ghi lỗi. Dừng để chuẩn bị, rời nhà chậm nhất 08:00.'));
    schedule.append(el('p','Tối 20:00–20:40: ôn 5–10 phút, học một phần và làm bài tập. Nghỉ 20:40–20:50; 20:50–21:15 luyện hội thoại / ghi âm rồi tự sửa. Nghỉ 21:15–21:25. Thứ Hai/Tư/Sáu/Bảy: Code 21:25–21:55 nếu còn sức. Chủ nhật ưu tiên ôn và chạy thử tuyến.'));
    schedule.append(el('p','Mệt: 20 phút gồm 5 phút ôn hoặc đọc mẫu lần đầu, 10 phút luyện một tình huống, 5 phút tự kiểm. Một chặng có thể học nhiều ngày; không thức khuya hay học bù dồn. Bắt đầu ở chặng chưa đạt, ưu tiên luyện nói thực tế.'));
    root.append(schedule);
    const updateCount=()=>{ count.textContent=stages.filter(s=>s.checks.every((_,i)=>data[s.id]?.checks?.[i]===true)).length+' / '+stages.length+' chặng đã ghi nhận hoạt động. Checklist không phải điểm đánh giá; xem phần AI chấm riêng.'; };
    const persist=()=>{ try{localStorage.setItem(KEY,JSON.stringify(data)); status.textContent='Đã lưu tiến độ riêng trên thiết bị.'; return true;}catch{status.textContent='Không lưu được trên thiết bị. Hãy sao chép ghi chú trước khi rời trang.'; return false;} };
    for (const [index,s] of stages.entries()) {
      let entry=data[s.id];
      if (!entry || typeof entry!=='object' || Array.isArray(entry)) entry=data[s.id]={};
      if (!Array.isArray(entry.checks)) entry.checks=[];
      const card=el('details',null,'card');
      card.open=index===stages.findIndex(st=>!st.checks.every((_,i)=>data[st.id]?.checks?.[i]===true));
      card.append(el('summary',(index+1)+'. '+s.title));
      card.append(el('p','Mục tiêu: '+s.goal), el('p',s.prompt));
      const reference=el('details'); reference.append(el('summary','Tài liệu liên quan — đọc tại đây, không ghi tiến độ khóa cũ'));
      for (const n of s.refs) {
        const lesson=window.CURRICULUM.lessons.find(l=>l.number===n); if(!lesson)continue;
        const group=el('details'); group.append(el('summary','I'+n+' · '+lesson.title));
        for (const part of lesson.sections) {
          const block=el('details'); block.append(el('summary',part.title));
          const content=el('div'); content.innerHTML=renderBlocks(part.blocks); block.append(content); group.append(block);
        }
        reference.append(group);
      }
      if(window.HanoiHistory.some(item=>item.stage===s.id)){
        const historyButton=el('button','Học lịch sử tại điểm này','secondary');historyButton.type='button';
        historyButton.addEventListener('click',()=>study.openHistory(s.id));card.append(historyButton);
      }
      card.append(reference, el('p','Tự kiểm: che mẫu → nói → nghe lại → đối chiếu tài liệu → sửa. Chỉ tích khi đã làm thật.'));
      s.checks.forEach((text,i)=>{
        const label=el('label'); label.style.cssText='display:flex;gap:10px;align-items:flex-start;font-weight:400';
        const checkbox=el('input'); checkbox.type='checkbox'; checkbox.style.cssText='width:20px;min-width:20px;margin-top:5px'; checkbox.checked=entry.checks[i]===true;
        checkbox.addEventListener('change',()=>{const old=entry.checks[i];entry.checks[i]=checkbox.checked;if(!persist()){entry.checks[i]=old;checkbox.checked=old===true;}updateCount();});
        label.append(checkbox,el('span',text));card.append(label);
      });
      const label=el('label','Ghi đầu ra, 1–3 lỗi cần sửa và phần học tiếp');
      const note=el('textarea'); note.id='hanoi-note-'+s.id; label.htmlFor=note.id; note.value=typeof entry.note==='string'?entry.note:'';
      note.placeholder='Đã luyện phần nào? Lỗi gì? Nguồn cần kiểm tra? Buổi sau tiếp tục ở đâu?';
      note.addEventListener('input',()=>{entry.note=note.value;persist();});
      card.append(label,note);
      const grading=el('details');grading.append(el('summary','Nộp bài chặng này để AI chấm'));
      window.ItalianAIGrader.mountTask(grading,{id:'stage-'+s.id,title:'AI chấm · '+s.title,prompt:s.goal+' '+s.prompt,criteria:stageCriteria},study.refresh);
      card.append(grading);root.append(card);
    }
    updateCount();
    root.append(el('p','Tài liệu được đọc lại từ khóa hiện có; mục này không khẳng định đã kiểm định lại toàn bộ nguồn lịch sử. Các bài luyện thêm được ghi rõ. Giờ mở cửa, quyền tiếp cận và điều kiện tham quan cần xác nhận gần ngày đi với điểm đến / điều hành.'));
    const exportButton=el('button','Xuất tiến độ lộ trình tour (.json)','secondary');
    exportButton.addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({roadmap:KEY,data},null,2)],{type:'application/json'}));const a=el('a');a.href=url;a.download='hanoi-tour-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
    root.append(exportButton);
  }
  window.HanoiRoadmap={show};
})();
