// One ID per stop chapter or arrival scene. Review dates are Vietnam calendar days.
// A review never grants credit for a speaking session, an answer or a graded task.
(() => {
  'use strict';
  const base='#tour-ha-noi-3012', path=base+'/doc-lai';
  const intervals=[1,3,7];
  const dateFormat=new Intl.DateTimeFormat('en-CA',{
    timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'
  });
  function today(){
    const d=Object.fromEntries(dateFormat.formatToParts(new Date()).map(p=>[p.type,p.value]));
    return Date.UTC(+d.year,+d.month-1,+d.day)/86400000;
  }
  function date(day){
    return new Date(day*86400000).toLocaleDateString('vi-VN',{timeZone:'UTC',day:'2-digit',month:'2-digit'});
  }
  // Display order may change. Numeric keys keep the original zero-based progress slots.
  const slot=p=>/^\d+$/.test(p.key)?Number(p.key)-1:p.key;
  const chapter=(id,j)=>id+'-'+window.HanoiGuides[id][j].key;
  const airport=id=>'airport-'+id;
  const url=id=>path+'/'+id;
  function lessons(){
    const parts=window.HanoiTalks.flatMap((s,i)=>window.HanoiGuides[s.id].map((p,j)=>({
      id:chapter(s.id,j),title:s.title+' · '+p.place,stop:s.id,index:slot(p),
      pairs:[p.vi,...p.more||[]].map((vi,k)=>[vi,p.spoken[k]]),
      source:base+'/lich/'+(14+i)+'/y-'+p.key
    })));
    return parts.concat(window.HanoiTransfer.scenes.map(s=>({
      id:airport(s.id),title:'Đón khách · '+s.name,scene:s.id,
      pairs:s.lines.map(([it,vi])=>[vi,it]),source:base+'/don-khach/'+s.id
    })));
  }
  // Old installations already know learned chapters and answered airport scenes.
  function queue(data){
    const day=today(), saved=data.reread||{};
    const all=lessons().map(l=>{
      const known=l.scene?(data.transfer?.opened?.[l.scene]||Number.isInteger(data.transfer?.answers?.[l.scene])):
        data.study?.[l.stop]?.done?.[l.index]===true;
      const due=saved[l.id]?.due??(known?day:null);
      return {...l,due,ready:due!==null&&due<=day};
    });
    const due=all.filter(l=>l.ready).sort((a,b)=>a.due-b.due);
    const future=all.filter(l=>l.due>day).sort((a,b)=>a.due-b.due);
    return {all,due,future};
  }
  function track(id,{read,writeStage}){
    if(!read().reread?.[id])writeStage('reread',{[id]:{due:today(),level:0}});
  }
  function shortcuts(data,mode=''){
    const nav=document.createElement('nav');
    nav.className='hn-quick';nav.setAttribute('aria-label','Bài tập tour Hà Nội');
    function add(title,href,cls){
      const a=document.createElement('a');
      a.href=href;a.textContent=title;a.className=cls;nav.append(a);
    }
    if(mode==='airport')add('Tạm dừng',base+'/don-khach/nghi','hn-pause');
    else add(window.HanoiTransfer.resumeLabel(data.transfer),base+'/don-khach','hn-transfer-link');
    const count=queue(data).due.length;
    add('Nhắc đọc lại'+(count?' · '+count:''),path,'hn-review-link');
    return nav;
  }
  function stop(){window.speechSynthesis?.cancel();}
  // The same text is spoken, hidden and shown again. No mic or server is required.
  function pair(api,vi,text,label,kind='hn-fact',audience='Nói với khách'){
    const {el,it,button,listen}=api;
    const section=el('section',null,'hn-pair');
    const viLabel=el('small',label,'hn-pair-label');
    const vietnamese=el('p',vi,kind);vietnamese.lang='vi';
    const spoken=it('p',text);spoken.className='hn-spoken';
    const controls=el('div',null,'hn-pair-controls'),status=el('small',null,'hn-status');
    status.setAttribute('role','status');
    const play=listen(text,status);play.textContent='Nghe mẫu';
    const pause=button('Dừng',()=>{stop();status.textContent='';});
    const hide=button('Che tiếng Ý',()=>{
      stop();spoken.hidden=!spoken.hidden;
      if(spoken.hidden)section.closest('.hn-learn').querySelector('.voice-sample')?.removeAttribute('open');
      hide.setAttribute('aria-expanded',String(!spoken.hidden));
      if(section.getBoundingClientRect().top<0)section.scrollIntoView({block:'start'});
      hide.textContent=spoken.hidden?'Xem tiếng Ý':'Che tiếng Ý';
      status.textContent=spoken.hidden?'Nhìn phần tiếng Việt và nói lại. Mở tiếng Ý để đối chiếu.':'';
    });
    hide.setAttribute('aria-expanded','true');
    const record=button('Thu đoạn này',()=>{
      section.closest('.hn-learn').querySelector('.lesson-voice').readLine(text,!spoken.hidden);
    });
    controls.append(play,pause,record,hide);
    section.append(viLabel,vietnamese,el('small','Tiếng Ý · '+audience,'hn-pair-label'),spoken,controls,status);
    return section;
  }
  // Keep a number such as 1.304 intact when practising a sentence at a time.
  function echo(api,text){
    const lines=text.split(/(?<=[.!?])\s+(?=\p{Lu}|«)/u);
    if(lines.length<2)return null;
    const {el,it,button,listen}=api;
    const box=el('details',null,'hn-echo'),panel=el('div');
    box.append(el('summary','Tập nhắc lại từng câu'),panel);
    let n=0;
    function line(){
      const msg=el('small',null,'hn-status');msg.setAttribute('role','status');
      const play=listen(lines[n],msg);play.textContent='Nghe câu này';
      const next=button(n+1===lines.length?'Tập lại':'Câu sau →',()=>{
        stop();n=(n+1)%lines.length;line();panel.querySelector('button').focus({preventScroll:true});
      });
      panel.replaceChildren(el('small','Câu '+(n+1)+'/'+lines.length+' · Nghe rồi đọc to hai lần.'),it('p',lines[n]),play,next,msg);
    }
    box.ontoggle=()=>{if(box.open)line();else stop();};
    return box;
  }
  function render(root,arg,api){
    const {el,link,button,read,writeStage}=api;
    const {all,due,future}=queue(read());
    const lesson=all.find(l=>l.id===arg)||due[0]||future[0]||all[0];
    const page=el('article',null,'hn-day hn-review');page.dataset.review=lesson.id;
    const header=el('header',null,'hn-hero');
    header.append(el('span','Luyện nói · '+due.length+' bài đến lượt'),el('h1','Nhắc đọc lại'));
    const choose=el('select');choose.setAttribute('aria-label','Chọn bài đọc lại');
    for(const l of all){
      const title=(l.ready?'Đến lượt · ':l.due?'Hẹn '+date(l.due)+' · ':'')+l.title;
      choose.add(new Option(title,l.id,false,l.id===lesson.id));
    }
    choose.onchange=()=>{location.hash=url(choose.value);};
    const body=el('section',null,'hn-learn'),stage=el('div',null,'hn-content');
    const intro=due.length?'Đọc to theo mẫu, che tiếng Ý rồi nói lại bằng lời của bạn.':
      future.length?'Đã ôn hết lượt hôm nay. Lần tới vào '+date(future[0].due)+'. Bạn vẫn có thể tập thêm.':
      'Bắt đầu với bia Hạ Mã hoặc chọn một bài. Các chặng bạn mở sẽ được nhắc tại đây.';
    const voice=window.ItalianAIGrader.pronunciation(lesson.id,lesson.title,lesson.pairs.map(p=>p[1]));
    const controls=el('div',null,'hn-turn');
    function leaveParagraph(){
      stop();voice.open=false;
      voice.querySelector('[data-ai-task]')?.dispatchEvent(new Event('tour-leave-task'));
    }
    body.append(el('p',intro),choose,stage,voice,controls);
    const footer=el('div',null,'hn-review-footer');
    footer.append(link('Về bài học này',lesson.source),link('Đón khách sân bay',base+'/don-khach'));
    body.append(footer,el('small','Lịch nhắc trên máy này dùng giờ Việt Nam. Sau mỗi lần ôn đúng hạn, bài sẽ trở lại sau 1, 3, rồi 7 ngày. Đọc sớm không đổi lịch.'));
    page.append(header,body);root.replaceChildren(page);
    let pos=0;
    function show(){
      leaveParagraph();controls.replaceChildren();
      const [vi,text]=lesson.pairs[pos];
      const feedback=el('p',null,'hn-status');
      feedback.setAttribute('role','status');
      stage.replaceChildren(el('h2',lesson.title),pair(api,vi,text,'Đoạn '+(pos+1)+'/'+lesson.pairs.length+' · Tiếng Việt','hn-fact',
        lesson.scene==='le-tan'&&pos===0?'Nói với lễ tân':undefined),feedback);
      const practice=echo(api,text);
      if(practice){
        feedback.before(practice);
        const hide=stage.querySelector('.hn-pair-controls button:last-child');
        hide.addEventListener('click',()=>{
          practice.hidden=stage.querySelector('.hn-spoken').hidden;
          if(practice.hidden)practice.open=false;
        });
      }
      if(pos)controls.append(button('‹ Đoạn trước',()=>{pos--;show();focus();}));
      if(pos+1<lesson.pairs.length)controls.append(button('Đã đọc · Đoạn sau →',()=>{pos++;show();focus();},'hn-next'));
      else controls.append(button('Đã đọc xong',()=>finish(true),'hn-next'));
      controls.append(button('Cần ôn lại hôm nay',()=>finish(false),'hn-retry'));
      function finish(ok){
        leaveParagraph();
        const now=today(),prev=read().reread?.[lesson.id],level=prev?.level||0;
        const next=ok?(prev?.due>now?prev:{due:now+intervals[Math.min(level,2)],level:Math.min(level+1,2)}):{due:now,level:0};
        if(!writeStage('reread',{[lesson.id]:next})){
          feedback.textContent='Chưa lưu được lịch nhắc trên máy này. Bạn vẫn có thể đọc tiếp.';return;
        }
        const remaining=queue(read()).due;
        const adjacent=all[all.indexOf(lesson)+1];
        const following=lesson.stop&&adjacent?.stop===lesson.stop?adjacent:null;
        const nextLesson=remaining.find(l=>l.id!==lesson.id&&l.id!==following?.id);
        header.querySelector('span').textContent='Luyện nói · '+remaining.length+' bài đến lượt';
        const result=el('p',ok?'Đã đọc xong. Hẹn bạn đọc lại ngày '+date(next.due)+'.':'Bài này vẫn ở danh sách cần ôn hôm nay.','hn-tip');
        result.setAttribute('role','status');
        const option=choose.selectedOptions[0];
        option.textContent=(ok?'Hẹn '+date(next.due):'Đến lượt')+' · '+lesson.title;
        controls.replaceChildren(button('Đọc lại từ đầu',()=>{pos=0;show();focus();}));
        if(following)controls.append(link('Mốc kế · '+following.title,url(following.id),'hn-next'));
        if(nextLesson)controls.append(link('Bài đến lượt tiếp theo →',url(nextLesson.id),following?'hn-more':'hn-next'));
        else if(ok&&!following)controls.append(link('Về sổ học →','#studio','hn-next'));
        stage.replaceChildren(el('h2',lesson.title),result);focus();
      }
    }
    function focus(){
      const heading=stage.querySelector('h2');heading.tabIndex=-1;
      heading.focus({preventScroll:true});stage.scrollIntoView({block:'start'});
    }
    show();
  }
  window.HanoiReread={slot,render,shortcuts,pair,chapter,airport,url,track};
})();
