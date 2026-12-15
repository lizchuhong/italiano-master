/* Personal tour practice is assembled in the learner's browser. */
(function () {
  'use strict';
  window.addEventListener('storage',event=>{
    if(!event.key || event.key.startsWith('italiano-tour-ai-v1:') ||
      ['italiano-intensive-2026-v1','italiano-hanoi-tour-20261230-v1-entry-test'].includes(event.key))
      document.getElementById('hanoi-personal-plan')?.dispatchEvent(new Event('reviews-updated'));
  });
  const el=(tag,text)=>{const node=document.createElement(tag);if(text)node.textContent=text;return node;};
  function action(label,run){
    const button=el('button',label);button.type='button';button.className='secondary';
    button.addEventListener('click',run);return button;
  }
  function details(title){const box=el('details');box.append(el('summary',title));return box;}
  function italian(tag,text){const node=el(tag,text);node.lang='it';return node;}
  function read(key){
    try{return JSON.parse(localStorage.getItem(key)) || {};}catch{return {};}
  }
  function picker(label,items,onChange){
    const wrap=el('label',label),select=el('select');
    items.forEach((s,i)=>{const option=el('option',s);option.value=String(i);select.append(option);});
    select.addEventListener('change',()=>onChange(select.selectedIndex));wrap.append(select);return wrap;
  }
  const drills={
    'entry-0':['Nói lại lời chào, tên và vai trò trong hai câu.','Chọn một câu trong bản nhận xét và dùng lại cấu trúc đó với một đoàn khách khác.','Chốt lời chào bằng một câu mời khách đặt câu hỏi.'],
    'entry-1':['Nói ba câu theo thứ tự: khách đang thấy gì, điều đó có ý nghĩa gì, bạn muốn hỏi khách điều gì.','Chọn một thẻ lịch sử bên dưới. Che thẻ rồi nói lại một dữ kiện và tên địa điểm.','Kết phần giới thiệu bằng một câu hỏi về chi tiết khách có thể quan sát.'],
    'entry-2':['Khách báo bị lạc. Hỏi tên phố và một biển hiệu khách nhìn thấy.','Nêu một điểm hẹn giả định rồi nhờ khách nhắc lại địa điểm.','Tập yêu cầu khách nói chậm rồi xác nhận lại điều bạn vừa nghe.']
  };

  function historyDeck(root){
    const cards=window.HanoiHistory,box=el('section');box.className='card hanoi-study';box.id='hanoi-history';
    const body=el('div');
    const topics=picker('Chọn điểm để học',cards.map(c=>c.title),show);
    function show(i){
      const c=cards[i];topics.querySelector('select').selectedIndex=i;
      body.replaceChildren();
      const lesson=el('div'), fact=el('p',c.fact), model=italian('blockquote',c.italian);
      const refs=el('p');refs.className='history-sources';
      c.sources.forEach(([label,url],n)=>{const a=el('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';if(n)refs.append(' · ');refs.append(a);});
      const sources=details('Tài liệu tham khảo');sources.className='hn-refs';sources.append(refs);
      lesson.append(fact,model,el('p',c.gloss),sources);
      const recall=el('div');recall.hidden=true;
      const answer=el('p',c.answer);answer.hidden=true;
      const reveal=action('Xem đáp án',()=>{answer.hidden=false;reveal.hidden=true;});
      recall.append(el('h4',c.question),reveal,answer,
        action('Đọc lại thẻ',()=>{lesson.hidden=false;start.hidden=false;recall.hidden=true;}));
      const start=action('Che bài và tự kể',()=>{lesson.hidden=true;start.hidden=true;answer.hidden=true;reveal.hidden=false;recall.hidden=false;reveal.focus();});
      body.append(lesson,start,recall);
      if(i+1<cards.length)body.append(action('Học thẻ tiếp theo',()=>show(i+1)));
    }
    box.append(el('h2','Lịch sử Hà Nội từ đầu'),el('p','Mỗi lần học một điểm. Đọc phần tiếng Việt, nói câu tiếng Ý thành tiếng, rồi che bài để tự kể lại.'),topics,body);
    root.append(box);show(0);
    return stage=>{
      const index=cards.findIndex(card=>card.stage===stage);
      show(Math.max(0,index));topics.querySelector('select').focus({preventScroll:true});box.scrollIntoView({block:'start'});
    };
  }

  function exerciseList(reviews,course){
    const pairs=new Map();
    function add(wrong,right,why,source){
      if(typeof wrong!=='string'||typeof right!=='string'||!wrong.trim()||!right.trim()||wrong.trim()===right.trim())return;
      const key=JSON.stringify([wrong.trim(),right.trim()]);
      if(!pairs.has(key))pairs.set(key,{wrong,right,why:typeof why==='string'?why:'',sources:new Set()});
      pairs.get(key).sources.add(source);
    }
    for(const {grade,label} of reviews)for(const c of grade.corrections)add(c.original,c.corrected,c.reason,label);
    for(const [key,answer] of Object.entries(course.answers||{})){
      if(answer?.status!=='submitted'||typeof answer.text!=='string'||!Array.isArray(answer.review?.issues))continue;
      const lesson=key.match(/(?:^|:)I(\d+)(?:[:/-]|$)/i);
      const source=key==='writing:it:free'?'Luyện viết đoạn':lesson?'Bài I'+lesson[1]:'Bài viết đã kiểm tra';
      for(const item of answer.review.issues){
        if(item?.severity==='error'&&Number.isInteger(item.start)&&Number.isInteger(item.end)&&item.start>=0&&item.end<=answer.text.length&&item.found===answer.text.slice(item.start,item.end))
          add(item.found,item.fix,item.explainVi,source);
      }
    }
    if(Array.isArray(course.errors))for(const item of course.errors)add(item?.wrong,item?.right,item?.rule,'Sổ lỗi của bạn');
    return [...pairs.values()];
  }
  function correctionDeck(root,pairs){
    const section=el('section');section.id='hanoi-corrections';
    section.append(el('h3','Tự sửa câu đã gặp'));root.append(section);
    if(!pairs.length){section.append(el('p','Chưa có cặp câu gốc và câu sửa trong nhận xét hoặc sổ lỗi trên thiết bị này.'));return;}
    const body=el('div');
    function show(i){
      const item=pairs[i],field=el('textarea'),label=el('label','Viết lại bằng tiếng Ý');
      field.lang='it';field.rows=2;label.append(field);
      const feedback=el('p');feedback.setAttribute('role','status');
      const solution=details('Xem câu gợi ý và lý do');
      solution.append(italian('blockquote',item.right),el('p',item.why),el('p','Đọc lại câu sửa, rồi thay một chi tiết để nói với nhóm khách khác.'));
      const normalize=s=>s.normalize('NFC').trim().toLocaleLowerCase('it').replace(/[‘’]/g,"'").replace(/\s+/g,' ').replace(/[.!?]+$/,'').trim();
      const check=action('Đối chiếu câu sửa',()=>{
        if(!field.value.trim()){feedback.textContent='Hãy thử viết lại câu trước khi đối chiếu.';field.focus();return;}
        feedback.textContent=normalize(field.value)===normalize(item.right)?'Bạn đã viết đúng theo câu gợi ý.':'So sánh phần bạn vừa viết với câu gợi ý bên dưới. Có thể có nhiều cách diễn đạt.';
        solution.open=true;
      });
      field.addEventListener('input',()=>{feedback.textContent='';});
      body.replaceChildren(el('p',[...item.sources].join(' · ')),italian('blockquote',item.wrong),label,check,feedback,solution);
    }
    const select=picker('Chọn câu để sửa',pairs.map((p,i)=>(i+1)+'. '+p.wrong),show);
    section.append(select,body);show(0);
  }

  function downloadReviews(reviews,mistakes,missed){
    const lines=['Nhận xét và bài cần ôn · Italiano Master',''];
    for(const {task,grade,label} of reviews){
      lines.push(label);
      grade.criteria.forEach((c,i)=>{
        lines.push(task.criteria[i]+' · '+(c.score===null?'Chưa đủ dẫn chứng':c.score+'/4'),c.feedback);
        if(c.evidence)lines.push('Dẫn chứng: '+c.evidence);
      });
      for(const step of grade.next_steps)lines.push('Luyện tiếp: '+step);
      lines.push('');
    }
    for(const m of mistakes)lines.push([...m.sources].join(' · '),m.wrong+' → '+m.right,m.why,'');
    for(const q of missed)lines.push(q[0],q[1][q[2]]+' — '+q[3],'');
    const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));
    const link=el('a');link.href=url;link.download='nhan-xet-hoc-tieng-y.txt';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }

  function mount(root,tasks,questions,testKey,visitHistory){
    const plan=el('section');plan.className='card hanoi-study';plan.id='hanoi-personal-plan';root.append(plan);
    const openHistory=historyDeck(root);
    const goToHistory=visitHistory||openHistory;
    let previous='';
    function refresh(){
      const reviews=tasks.flatMap(task=>window.ItalianAIGrader.studyReviews(task.id).map(grade=>({
        task,grade,label:task.title+' · '+(grade.kind==='audio'?'bài nói':'bài viết')
      })));
      const course=read('italiano-intensive-2026-v1'),quiz=read(testKey);
      const mistakes=exerciseList(reviews,course);
      const missed=questions.filter((q,i)=>quiz.submitted && Number.isInteger(quiz.answers?.[i]) && quiz.answers[i]!==q[2]);
      const signature=JSON.stringify([reviews.map(r=>[r.task.id,r.grade]),mistakes.map(m=>[m.wrong,m.right,m.why,[...m.sources]]),missed]);
      if(signature===previous)return;previous=signature;
      plan.replaceChildren(el('h2','Hôm nay mình cần học gì?'));
      plan.append(el('p',reviews.length
        ?'Lộ trình dùng '+reviews.length+' nhận xét đã lưu, lấy lần chấm gần nhất cho từng bài nói hoặc bài viết. Bắt đầu từ tiêu chí có điểm thấp nhất.'
        :'Chưa thấy nhận xét AI trên trình duyệt này. Nếu đã có điểm, hãy mở app trong trình duyệt và hồ sơ đã dùng để nộp bài.'));
      const ranked=[];
      for(const review of reviews){
        const scored=review.grade.criteria.filter(c=>c.score!==null && c.score<4).sort((a,b)=>a.score-b.score);
        if(scored.length)ranked.push({...review,criterion:scored[0]});
      }
      ranked.sort((a,b)=>a.criterion.score-b.criterion.score);
      const priorities=el('ol');
      for(const {task,grade,label,criterion} of ranked.slice(0,3)){
        const i=grade.criteria.indexOf(criterion),li=el('li');
        li.append(el('strong',task.criteria[i]+' · '+criterion.score+'/4'),el('p',label+' — '+criterion.feedback));
        if(criterion.evidence)li.append(italian('blockquote',criterion.evidence));
        const next=grade.next_steps.find(s=>s.trim());
        if(next)li.append(el('p','Gợi ý từ bài chấm: '+next));
        const drill=drills[task.id]?.[i];
        if(drill)li.append(el('p','Thử lại: '+drill));
        if(window.HanoiHistory.some(c=>c.stage===task.stage))li.append(action('Mở thẻ lịch sử liên quan',()=>goToHistory(task.stage)));
        priorities.append(li);
      }
      if(priorities.children.length)plan.append(priorities);
      else if(reviews.length){
        const next=reviews.flatMap(r=>r.grade.next_steps.map(step=>({step,label:r.label}))).find(r=>r.step.trim());
        if(next)plan.append(el('p','Luyện tiếp theo nhận xét của '+next.label+' — '+next.step));
      }
      if(missed.length){
        const quizBox=details('Ôn '+missed.length+' câu đầu vào đã trả lời sai');
        missed.forEach(q=>{const prompt=details(q[0]);prompt.append(el('p',q[1][q[2]]+' — '+q[3]));quizBox.append(prompt);});plan.append(quizBox);
      }
      correctionDeck(plan,mistakes);
      if(reviews.length){
        const all=details('Xem mục tiêu từ tất cả nhận xét đã lưu');
        for(const {task,grade,label} of reviews){
          const row=details(label);
          grade.criteria.forEach((c,i)=>row.append(el('p',task.criteria[i]+' · '+(c.score===null?'chưa đủ dẫn chứng':c.score+'/4')+' — '+c.feedback)));
          grade.next_steps.forEach(step=>row.append(el('p','Luyện tiếp: '+step)));all.append(row);
        }
        plan.append(all);
      }
      plan.append(action('Học lịch sử từ đầu',()=>goToHistory('welcome')));
      if(reviews.length || mistakes.length || missed.length)
        plan.append(action('Tải nhận xét (.txt)',()=>downloadReviews(reviews,mistakes,missed)));
    }
    plan.addEventListener('reviews-updated',refresh);refresh();return {refresh,openHistory};
  }
  window.HanoiStudy={mount};
})();
