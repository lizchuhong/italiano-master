// One visible task at a time. The day owns the cursor, the stop owns the learned marks.
(() => {
  'use strict';
  const words=p=>p.paras.join(' ').split(/\s+/).filter(w=>/[\p{L}\p{N}]/u.test(w)).length;
  const duration=(n,pace)=>{
    const s=Math.round(n*60/pace);
    return Math.floor(s/60)+' phút'+(s%60?' '+s%60+' giây':'');
  };
  function sequence(trial,parts){
    const steps=[];
    const add=(key,phase,title,part)=>steps.push({key,phase,title,part});
    add('bat-dau',1,'Mở lời với khách');
    parts.forEach((p,i)=>add('y-'+(i+1),2,'Hiểu ý '+(i+1),i));
    parts.forEach((p,i)=>{
      add('nghe-'+(i+1),3,'Nghe và nói theo '+(i+1),i);
      add('nho-'+(i+1),trial?4:3,'Tự nhớ ý '+(i+1),i);
    });
    if(!trial)add('dap',4,'Đáp lời khách');
    add('noi',5,trial?'Nói thử 3 phút':'Tự dẫn 15 phút');
    add('sua',6,'Sửa một câu');
    add('xong',7,'Kết thúc buổi học');
    return steps;
  }

  window.HanoiReader=function(stop,api,ctx){
    const {el,it,button,detail,link,read,writeStage,listen}=api;
    const {page,day,headline,tasks,next,item,path,log,finished,practiced}=ctx;
    const trial=day===13,all=window.HanoiGuides[stop.id],parts=trial?all.slice(0,1):all;
    const {starts,chunks}=window.HanoiFoundations;
    const start=starts[stop.id],steps=sequence(trial,parts);
    const record=()=>read().study?.[stop.id]||{};
    const patch=changes=>writeStage('study',{[stop.id]:{...record(),...changes}});
    const save=changes=>writeStage('calendar',{[day]:{...log(),...changes},resumeDay:day});
    const find=k=>steps.find(s=>s.key===k);
    const step=find(api.step)||find(log().step)||steps[0];
    const i=steps.indexOf(step),part=parts[step.part];
    const url=s=>path(day)+'/'+s.key;
    const inLesson=location.hash.startsWith(path(day)+'/');
    const saved=ctx.overview||save({step:step.key,stepLabel:step.title});
    if(!ctx.overview&&part&&!trial&&record().part!==step.part)patch({part:step.part});
    function go(to){
      if(!inLesson)history.replaceState(history.state,'',url(step));
      location.hash=url(to);
    }
    const box=el('section',null,'hn-learn');
    box.dataset.step=step.key;
    page.dataset.guided='true';
    headline.querySelector('p').remove();
    headline.after(box);
    const practice=page.querySelector('.hanoi-speaking'),notes=page.querySelector('.hn-notes');
    const library=page.querySelector('.hn-library');
    practice.hidden=step.key!=='noi';
    notes.hidden=step.key!=='sua';
    tasks.hidden=step.key!=='xong';
    next.hidden=true;
    if(library)library.hidden=true;
    const top=el('div',null,'hn-learn-top'),meter=el('div',null,'hn-meter');
    const time=trial?['2 phút','6 phút','6 phút','3 phút','3 phút','Sau khi nói','Tổng kết'][i]:
      (step.phase<=2?'06:35–06:55':step.phase<=4?'20:00–20:40':'20:50–21:15');
    top.append(el('span','Bước '+(i+1)+'/'+steps.length+' · '+time));
    const map=detail('Đổi bước');
    map.className='hn-map';
    const picker=el('select');
    picker.setAttribute('aria-label','Chuyển bước học');
    for(const s of steps){
      const name=(steps.indexOf(s)+1)+'. '+s.title+(s.part!==undefined?' · '+parts[s.part].title:'');
      picker.add(new Option(name,s.key,false,s===step));
    }
    picker.onchange=()=>go(find(picker.value));
    map.append(picker);
    if(!trial&&step.key==='bat-dau'&&parts[record().part]){
      const previous=record().part;
      map.append(button('Về ý đã mở · '+parts[previous].title,()=>go(find('y-'+(previous+1)))));
    }
    for(const [when,task] of item.sessions){
      const row=el('p');row.append(el('b',when+' · '),task);map.append(row);
    }
    const count=el('p',null,'hn-count');
    const updateCount=()=>{
      const learned=parts.filter((_,j)=>record().done?.[j]).length;
      count.textContent='Đã đánh dấu học '+learned+'/'+parts.length+' ý. Số phút tự nói được lưu riêng.';
    };
    updateCount();map.append(count);
    top.append(map);
    for(let j=0;j<steps.length;j++)meter.append(el('span',null,j<=i?'filled':''));
    meter.setAttribute('aria-hidden','true');
    const content=el('div',null,'hn-content');
    box.append(top,meter,content);
    if(!saved)box.append(el('p','Trình duyệt chưa lưu được bước học. Hãy giữ lại liên kết này.','hn-tip'));
    const actions=el('div',null,'hn-turn');
    if(i>0)actions.append(button('‹ Quay lại',()=>go(steps[i-1])));
    function forward(label,fn){
      actions.append(button(label+' →',fn||(()=>go(steps[i+1])),'hn-next'));
    }
    function speak(node,text,tag='blockquote'){
      const msg=el('span',null,'hn-status');msg.setAttribute('role','status');
      node.append(it(tag,text),listen(text,msg),msg);
      if(tag==='p')node.append(button('Dừng nghe',()=>window.speechSynthesis?.cancel()));
    }
    function model(node,text,vi){
      const card=el('div',null,'hn-anchor');speak(card,text);card.append(el('p',vi));node.append(card);
    }
    function citations(node,p){
      const refs=detail('Tài liệu tham khảo');refs.className='hn-refs';
      for(const key of p.sources){
        const [name,fact,url]=window.HanoiWorkshopSources[key];
        const cite=link(name+' ↗',url,'hn-cite');cite.target='_blank';cite.rel='noopener noreferrer';
        cite.title=fact;refs.append(cite);
      }
      node.append(refs);
    }
    function route(){
      const card=detail('Lộ trình tại điểm · 5 chặng');
      card.className='hn-route';
      card.append(el('small','Chọn mốc để học. Khi dẫn đoàn, điều chỉnh theo lối mở và hướng dẫn tại chỗ.'));
      const list=el('ol');
      all.forEach((p,j)=>{
        const row=el('li'),target=path(trial&&j?14:day)+'/y-'+(j+1);
        const a=link(p.place,target);
        // Back should restore the opening step even when its URL was only the day.
        a.addEventListener('click',event=>{
          if(!inLesson&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey)
            history.replaceState(history.state,'',url(step));
        });
        if(j===step.part)a.setAttribute('aria-current','step');
        row.append(a);list.append(row);
      });
      if(trial)card.append(el('small','Từ chặng 2, bạn sẽ sang bài đầy đủ ngày 14/12.'));
      card.append(list);content.append(card);
    }
    function direction(node,p){
      const cue=el('div',null,'hn-direction');
      cue.append(el('b','Câu dẫn tại chỗ'));
      speak(cue,p.lead);cue.append(el('p',p.translation));node.append(cue);
    }
    function knowledge(node,p){
      const rr=window.HanoiReread;
      const notes=[p.vi,...p.more||[]];
      notes.forEach((vi,j)=>{
        const label=notes.length===1?'Tiếng Việt':'Đoạn '+(j+1)+'/'+notes.length+' · Tiếng Việt';
        node.append(rr.pair(api,vi,p.spoken[j],label,j?'hn-context':'hn-fact'));
      });
      node.append(link('Luyện đọc lại chặng này →',rr.url(rr.chapter(stop.id,step.part)),'hn-drill-link'));
      direction(node,p);
      if(p.aside){
        const detour=detail(p.aside.label);
        detour.className='hn-detour';
        detour.append(el('p',p.aside.vi));speak(detour,p.aside.it);node.append(detour);
      }
    }
    function opening(){
      const [a,va,b,vb,why,q,correct,one,two,explain]=start;
      content.append(el('h2','Mở lời với khách'),el('p','Bắt đầu · '+all[0].place,'hn-place'));
      route();
      if(trial)content.append(el('p','Chào đoàn trước hai bia Hạ Mã. Nghe và nhắc lại hai câu, rồi học cách dẫn khách qua cổng.'));
      else content.append(el('p','Mục tiêu hôm nay · '+item.goal+' Bắt đầu bằng hai câu ngắn. Nghe rồi nhắc lại từng câu.'));
      model(content,a,va);model(content,b,vb);
      content.append(el('p',why,'hn-tip'));
      const quiz=el('div',null,'hn-mini'),msg=el('p');
      msg.setAttribute('role','status');
      quiz.append(el('b',q));
      [one,two].forEach((label,j)=>{
        const choice=button(label,()=>{
          for(const c of quiz.querySelectorAll('button'))c.setAttribute('aria-pressed',String(c===choice));
          msg.textContent=(j===correct?'Đúng rồi. ':'Thử lại nhé. ')+explain;
          msg.dataset.correct=String(j===correct);
        });
        choice.lang='it';quiz.append(choice);
      });
      quiz.append(msg);content.append(quiz);
      forward('Hiểu ý đầu tiên');
    }
    function fact(){
      const rr=window.HanoiReread;
      rr.track(rr.chapter(stop.id,step.part),api);
      content.append(el('h2',(trial?'':'Ý '+(step.part+1)+'/5 · ')+part.title),el('p',part.place,'hn-place'));
      route();
      content.append(el('small','Đọc phần Việt, bấm Nghe mẫu rồi che tiếng Ý để tự nói.','hn-instruction'));
      knowledge(content,part);
      content.append(el('h3','Nói từng cụm'),el('p','Đọc từ trên xuống. Ghép ba cụm lại rồi nghe cả câu để kiểm tra nhịp.'));
      const list=el('div',null,'hn-chunks');
      const status=el('span',null,'hn-status');status.setAttribute('role','status');
      chunks[stop.id][step.part].forEach(pair=>{
        const [text,meaning]=pair.split('|');
        const play=listen(text,status);play.className='hn-chunk';
        play.replaceChildren(it('b',text),el('span',meaning),el('small','Nghe'));
        play.setAttribute('aria-label','Nghe '+text+' · '+meaning);
        list.append(play);
      });
      content.append(list,status);
      model(content,part.anchor,part.meaning);
      if(stop.id==='temple'&&step.part===0){
        content.append(el('p','Rendere omaggio a nghĩa là tỏ lòng tôn kính với ai. Thêm si để nói chung “người ta”. Ghép a với i maestri thành ai maestri.','hn-tip'));
      }
      citations(box,part);
      forward(step.part<parts.length-1?'Học ý '+(step.part+2):trial?'Nghe và nói theo':'Buổi tối · Nghe từ ý 1');
    }
    function paragraph(node,text,bonus=false){
      const row=el('div',null,bonus?'hn-bonus-para':'hn-para');
      speak(row,text,'p');node.append(row);
    }
    function extra(node,p){
      const card=detail('Kể thêm · '+p.extra.title);card.className='hn-bonus';
      card.append(window.HanoiReread.pair(api,p.extra.vi,p.extra.spoken,'Tiếng Việt','hn-bonus-fact'));
      for(const text of p.extra.paras)paragraph(card,text,true);
      citations(card,p);node.append(card);return card;
    }
    function readingTools(){
      const total=all.reduce((n,p)=>n+words(p),0),bonus=all.find(p=>p.extra);
      const extended=total+words(bonus.extra);
      const tools=detail('Bài đủ 5 phần, tốc độ đọc và chuyện mở rộng');
      const bar=el('div',null,'hn-pace'),pace=el('select'),estimate=el('strong'),longer=el('b'),hint=el('p');
      pace.setAttribute('aria-label','Tốc độ nói ước tính');
      for(let rate=60;rate<=160;rate+=5)pace.add(new Option(rate+' từ/phút',String(rate)));
      pace.value=String(read().study?.pace||100);
      if(!pace.value)pace.value='100';
      const fmt=n=>n.toLocaleString('vi-VN')+' từ ≈ '+duration(n,Number(pace.value));
      function calc(){
        const short=Number(pace.value)*15-total;
        estimate.textContent='Bài chính · '+fmt(total);
        longer.textContent='Khi kể thêm · '+fmt(extended);
        hint.textContent=short>0?'Bài chính còn thiếu khoảng '+short+' từ cho 15 phút. '+
          (short<=extended-total?'Bạn có thể kể thêm chuyện bên dưới.':'Hãy tập triển khai thêm câu hỏi của khách rồi bấm giờ lại.'):
          'Thời lượng chỉ là ước tính. Đồng hồ ở bước tự dẫn tính thời gian bạn nói.';
      }
      pace.onchange=()=>{calc();writeStage('study',{pace:Number(pace.value)});};
      calc();bar.append(estimate,pace,longer,hint);tools.append(bar);
      const full=detail('Đọc liền cả 5 phần');full.className='hn-full';
      full.ontoggle=()=>{
        if(!full.open||full.querySelector('h3'))return;
        all.forEach((p,j)=>{
          full.append(el('h3',(j+1)+'. '+p.title),el('p',p.place,'hn-place'));
          for(const text of p.paras)paragraph(full,text);
          citations(full,p);
        });
        full.append(button('Về đầu bài',()=>full.scrollIntoView({block:'start'})));
      };
      tools.append(full);extra(tools,bonus);content.append(tools);
    }
    function listenAlong(){
      content.append(el('h2',trial?'Nói từ bia Hạ Mã đến cổng chính':'Nghe ý '+(step.part+1)+'/5 · '+part.title),el('p',part.place,'hn-place'),
        el('p',trial?'Nhắc lại từng câu. Khi đã quen, nối câu chào với ba câu này.':'Nhắc câu chính trước. Nghe từng đoạn, dừng ở dấu chấm rồi nhắc lại bằng lời của bạn.'));
      route();
      direction(content,part);
      if(trial){
        model(content,'Hạ Mã significa «scendere da cavallo». Era un gesto di rispetto.','Hạ Mã nghĩa là xuống ngựa. Đó là một cử chỉ tôn kính.');
        model(content,'Oltre i quattro pilastri, ecco la porta Văn Miếu Môn.','Qua Tứ trụ là Văn Miếu Môn.');
        model(content,'Il tempio risale al 1070 e l’accademia al 1076.','Văn Miếu có từ năm 1070, Quốc Tử Giám từ năm 1076.');
      }else model(content,part.anchor,part.meaning);
      if(!trial&&stop.id==='temple'&&step.part===0){
        const dates=detail('Cách kể hai mốc năm bằng câu ngắn');
        model(dates,'Il tempio risale al 1070.','Ngôi đền có từ năm 1070 · millesettanta.');
        model(dates,'L’accademia fu fondata nel 1076.','Học viện được thành lập năm 1076 · millesettantasei.');
        content.append(dates);
      }
      const rr=window.HanoiReread;
      rr.track(rr.chapter(stop.id,step.part),api);
      content.append(link('Đọc lại song ngữ →',rr.url(rr.chapter(stop.id,step.part)),'hn-drill-link'));
      const key=step.key,paragraphs=part.paras;
      let pos=log().paragraphs?.[key]||0;
      if(!Number.isInteger(pos)||!paragraphs[pos])pos=0;
      const reader=el('div',null,'hn-passage');
      const longer=detail('Nghe thêm lời dẫn dài · tùy chọn');longer.className='hn-long';
      if(trial){longer.append(reader);content.append(longer);}else content.append(reader);
      function show(){
        box.querySelector('.lesson-voice')?.removeAttribute('open');
        reader.replaceChildren(el('b','Đoạn '+(pos+1)+'/'+paragraphs.length));
        paragraph(reader,paragraphs[pos]);
        const controls=el('div',null,'hn-lines');
        if(pos>1)controls.append(button('Nghe lại từ đầu',()=>{
          window.speechSynthesis?.cancel();pos=0;
          save({paragraphs:{...log().paragraphs,[key]:0}});show();
          reader.scrollIntoView({block:'start'});
        }));
        for(const delta of [-1,1]){
          const b=button(delta<0?'‹ Đoạn trước':'Đoạn sau ›',()=>{
            window.speechSynthesis?.cancel();pos+=delta;
            save({paragraphs:{...log().paragraphs,[key]:pos}});show();
            reader.tabIndex=-1;reader.focus({preventScroll:true});reader.scrollIntoView({block:'start'});
          });
          b.disabled=!paragraphs[pos+delta];
          if(!trial&&delta===1){
            actions.querySelector('.hn-next')?.remove();
            if(b.disabled)forward('Gấp mẫu và tự nhớ');
            else{
              b.className='hn-next';b.textContent='Nghe đoạn '+(pos+2)+'/'+paragraphs.length+' →';actions.append(b);
            }
          }else controls.append(b);
        }
        reader.append(controls);
      }
      show();
      if(trial)forward('Gấp mẫu và tự nhớ');else readingTools();
    }
    function recall(){
      content.append(el('h2','Tự nhớ '+(trial?'':(step.part+1)+'/5 ')+'· '+part.title),el('h3',part.question),
        el('p','Trả lời bằng tiếng Việt, rồi thử nói một câu tiếng Ý mà không nhìn mẫu. Bạn cũng có thể gõ câu đó ở đây.'));
      const draft=el('textarea');draft.rows=3;draft.lang='it';draft.placeholder='Scrivi qui…';
      draft.setAttribute('aria-label','Câu tự nhớ bằng tiếng Ý');
      const status=el('small');status.setAttribute('role','status');
      draft.value=log().recall?.[step.part]||'';
      draft.oninput=()=>{status.textContent=save({recall:{...log().recall,[step.part]:draft.value}})?'Đã lưu câu của bạn.':'Chưa lưu được. Hãy sao chép câu này.';};
      const solution=detail('Xem lại kiến thức và câu mẫu');
      knowledge(solution,part);model(solution,part.anchor,part.meaning);citations(solution,part);
      content.append(draft,status,solution);
      const mark=button('',()=>{if(patch({done:{...record().done,[step.part]:!record().done?.[step.part]}}))sync();});
      function sync(){
        const done=record().done?.[step.part]===true;
        mark.textContent=done?'✓ Đã học · bỏ dấu':'Đánh dấu đã học';
        mark.setAttribute('aria-pressed',String(done));updateCount();
      }
      sync();content.append(mark);
      forward(steps[i+1].title);
    }
    function reply(){
      const g=stop.guide;
      content.append(el('h2','Đáp một câu của khách'),el('p','Nghe khách hỏi, tự đáp bằng một hoặc hai câu. Sau đó đối chiếu với gợi ý.'));
      speak(content,g.guest);
      const key=detail('Xem hai cách đáp');
      key.append(el('p',g.hint),el('b','Đáp ngắn'));speak(key,g.short);key.append(el('b','Giải thích thêm'));speak(key,g.full);
      content.append(key,el('h3','Nối lời dẫn'));speak(content,g.bridge);
      const supplement=detail('Ôn thêm từ vựng và chuyện kể ngắn');
      library.hidden=false;library.querySelector('h2').remove();supplement.append(library);content.append(supplement);
      forward('Tự dẫn 15 phút');
    }
    function rehearse(){
      content.append(el('h2',trial?'Từ câu ngắn đến 3 phút':'Nối 5 ý thành bài dẫn'));
      if(trial){
        content.append(el('p','Hãy thử từng phút. Nếu chưa nói liền được, dừng đồng hồ để xem gợi ý rồi tiếp tục.'),
          el('ol',null,'hn-prompts'));
        for(const cue of ['Chào khách, chỉ hai bia Hạ Mã và giải thích vì sao phải xuống ngựa.','Nhìn lên Tứ trụ rồi tìm ba lối của Văn Miếu Môn.','Giới thiệu đền thờ Khổng Tử năm 1070 và trường học năm 1076.']){
          content.lastChild.append(el('li',cue));
        }
      }else{
        content.append(el('p','Dành khoảng 3 phút cho mỗi ý. Bắt đầu từ chi tiết nhìn thấy, kể ý nghĩa rồi đặt câu hỏi cho khách.'));
      }
      route();
      const help=detail(trial?'Gợi ý từng phút bằng tiếng Ý':'Cần gợi ý để bắt đầu?');
      if(trial){
        const cues=[
          ['Bia Hạ Mã','Guardate le due stele Hạ Mã. Tutti dovevano scendere da cavallo per rispetto.','Mời nhìn hai bia Hạ Mã. Ai cũng phải xuống ngựa để tỏ lòng tôn kính.'],
          ['Tứ trụ và cổng chính','Oltre i quattro pilastri c’è la porta Văn Miếu Môn. Vedete i tre passaggi?','Qua Tứ trụ là Văn Miếu Môn. Quý vị thấy ba lối qua cổng chứ?'],
          ['Đền và trường','Il tempio fu fondato nel 1070 per onorare Confucio. L’accademia nacque nel 1076.','Đền được lập năm 1070 để thờ Khổng Tử. Trường ra đời năm 1076.']
        ];
        cues.forEach(([name,text,meaning],j)=>{
          help.append(el('b','Phút '+(j+1)+' · '+name));model(help,text,meaning);
        });
        help.append(el('p','Các câu trên giúp mở ý. Hãy kể thêm chi tiết từ bài nghe để nói đủ thời gian.'));
      }else{
        help.append(it('p',start[0]),it('p',start[2]));
        parts.forEach((p,j)=>help.append(el('b',(j+1)+'. '+p.place),it('p',p.lead),el('p',p.translation),it('p',p.anchor)));
      }
      content.append(help);
      box.append(practice);
      const btn=button('',()=>go(steps[i+1]));
      const refresh=()=>{
        btn.textContent=practiced()?'Sửa một câu →':'Tôi sẽ tập tiếp sau · Sang sửa câu →';
        btn.className=practiced()?'hn-next':'secondary';
      };
      refresh();page.addEventListener('tour-speaking-updated',refresh);
      actions.append(btn);
    }
    function repair(){
      const prompt=detail('Xem ví dụ sửa câu');
      prompt.append(el('p','Với khách đi theo đoàn, đổi lời mời dành cho một người thành lời mời cả nhóm.'),
        it('p','Guarda → Guardate'),el('p','Ví dụ khi mời cả đoàn nhìn một chi tiết.'),it('p','Guardate qui, per favore.'));
      const label=notes.querySelector('label');
      label.before(prompt);
      const attempts=Object.values(log().recall||{}).filter(t=>typeof t==='string'&&t.trim());
      if(attempts.length){
        const recallList=detail('Xem câu bạn đã tự nhớ');attempts.forEach(t=>recallList.append(it('p',t)));label.before(recallList);
      }
      box.append(notes);forward('Tự kiểm tra cuối buổi');
    }
    function wrap(){
      box.append(tasks);
      const finish=el('div',null,'hn-finish');
      function refresh(){
        finish.replaceChildren();
        if(!practiced())finish.append(button('Trở lại lượt nói '+(trial?3:15)+' phút',()=>go(find('noi')),'hn-next'));
        if(finished())finish.append(el('p','Bạn đã hoàn thành buổi '+day+'/12. Buổi kế tiếp học '+window.HanoiCalendar.title(day+1)+'.'));
        else finish.append(el('p','Chỉ đánh dấu những việc bạn đã làm. Bạn có thể dừng tại đây và quay lại sau.'));
        const a=link((finished()?'Học tiếp':'Xem trước')+' · '+(day+1)+'/12 →',path(day+1),finished()?'hn-next':'hn-more');
        finish.append(a);
        finish.append(link('Học lại từ '+all[0].place,path(day)+'/y-1','hn-more'));
      }
      tasks.addEventListener('change',refresh);refresh();box.append(finish);
    }
    if(step.key==='bat-dau')opening();
    else if(step.key.startsWith('y-'))fact();
    else if(step.key.startsWith('nghe-'))listenAlong();
    else if(step.key.startsWith('nho-'))recall();
    else if(step.key==='dap')reply();
    else if(step.key==='noi')rehearse();
    else if(step.key==='sua')repair();
    else wrap();
    const refs=box.querySelector(':scope > .hn-refs');
    const id=part?window.HanoiReread.chapter(stop.id,step.part):'day-'+day;
    const voice=window.ItalianAIGrader.pronunciation(id,part?part.place:stop.title,()=>{
      if(step.key.startsWith('nghe-'))return [part.paras[log().paragraphs?.[step.key]]||part.paras[0]];
      if(part)return part.spoken;
      return parts.map(p=>p.lead);
    });
    box.insertBefore(voice,box.querySelector('.hn-finish')||refs);
    box.insertBefore(actions,refs);
  };
})();
