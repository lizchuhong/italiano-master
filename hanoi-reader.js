// Knowledge, narration and recall are independent of the speaking timers.
(() => {
  'use strict';
  const words = p => p.paras.join(' ').split(/\s+/).filter(w=>/[\p{L}\p{N}]/u.test(w)).length;
  const duration = (n,pace) => {
    const s=Math.round(n*60/pace);
    return Math.floor(s/60)+' phút'+(s%60?' '+s%60+' giây':'');
  };
  window.HanoiReader = function(stop,api,trial){
    const {el,it,button,detail,link,read,writeStage,listen}=api;
    const parts=window.HanoiGuides[stop.id], counts=parts.map(words), total=counts.reduce((a,b)=>a+b,0);
    const extraIndex=parts.findIndex(p=>p.extra), extra=parts[extraIndex].extra;
    const extended=total+words(extra);
    const study=()=>read().study||{}, record=()=>study()[stop.id]||{};
    const patch=changes=>writeStage('study',{[stop.id]:{...record(),...changes}});
    let current=Number.isInteger(record().part)&&parts[record().part]?record().part:0;
    const box=el('section',null,'hn-learn');
    box.setAttribute('aria-label','Học trước khi nói');
    const top=el('div',null,'hn-learn-top'), count=el('span');
    count.setAttribute('role','status');
    top.append(el('h2','Học trước khi nói'),count);
    const select=el('select');
    select.setAttribute('aria-label','Chọn phần thuyết minh');
    parts.forEach((p,i)=>select.add(new Option('',String(i))));
    function update(){
      let n=0;
      parts.forEach((p,i)=>{
        const done=record().done?.[i]===true;
        if(done)n++;
        select.options[i].textContent=(done?'✓ ':'')+(i+1)+'. '+p.title;
      });
      select.value=String(current);
      count.textContent='Đã học '+n+'/'+parts.length;
    }
    const nav=el('div',null,'hn-modes'),content=el('div',null,'hn-content');
    const tabs=['Học ý','Lời dẫn Ý','Tự nhớ'].map((t,i)=>button((i+1)+'. '+t,()=>view(i)));
    nav.append(...tabs);
    const paceBar=el('div',null,'hn-pace'),pace=el('select'),estimate=el('strong'),hint=el('p');
    pace.setAttribute('aria-label','Tốc độ nói ước tính');
    for(let i=60;i<=160;i+=5)pace.add(new Option(i+' từ/phút',String(i)));
    pace.value=String(study().pace||100);
    if(!pace.value)pace.value='100';
    estimate.setAttribute('aria-live','polite');
    const longer=el('b'),amount=el('span');
    function openExtra(){
      move(extraIndex);
      const bonus=content.querySelector('.hn-bonus');
      bonus.open=true;
      bonus.querySelector('summary').focus({preventScroll:true});
      bonus.scrollIntoView({block:'start'});
    }
    const bonusLink=button('Học chuyện mở rộng · '+extra.title,openExtra);
    const fmt=n=>n.toLocaleString('vi-VN')+' từ ≈ '+duration(n,Number(pace.value));
    const calc=()=>{
      const rate=Number(pace.value),short=rate*15-total;
      estimate.textContent='Bài chính · '+fmt(total);
      longer.textContent='Khi kể thêm · '+fmt(extended);
      amount.textContent='Phần '+(current+1)+' có '+counts[current]+' từ, khoảng '+duration(counts[current],rate)+' trước khi kể thêm.';
      hint.textContent=short>0?'Bài chính còn thiếu khoảng '+short+' từ cho 15 phút. '+
        (extended>=rate*15?'Kể thêm chuyện ở phần '+(extraIndex+1)+' để đủ thời lượng ước tính.':
        'Sau chuyện mở rộng vẫn cần khoảng '+(rate*15-extended)+' từ. Tập triển khai thêm câu hỏi của khách rồi bấm giờ lại.'):
        'Chỉ tính lời dẫn tiếng Ý. Thử nói một phút, đếm số từ rồi chọn tốc độ gần nhất.';
    };
    pace.onchange=()=>{calc();writeStage('study',{pace:Number(pace.value)});};
    paceBar.append(estimate,pace,longer,amount,hint,bonusLink);
    box.append(top,select,nav,content,paceBar);
    function move(i){
      current=i;patch({part:i});update();view(0,true);
    }
    select.onchange=()=>move(Number(select.value));
    function spoken(node,text,tag='blockquote'){
      const msg=el('span',null,'hn-status');msg.setAttribute('role','status');
      node.append(it(tag,text),listen(text,msg),msg);
      if(tag==='p')node.append(button('Dừng nghe',()=>window.speechSynthesis?.cancel()));
    }
    function extraCard(p,withAudio,open=false){
      const card=detail('Kể thêm · '+p.extra.title);
      card.className='hn-bonus';card.open=open;
      card.append(el('p',p.extra.vi,'hn-bonus-fact'));
      if(withAudio){
        for(const text of p.extra.paras){
          const row=el('div',null,'hn-bonus-para');spoken(row,text,'p');card.append(row);
        }
      }else card.append(button('Nghe và đọc chuyện mở rộng',()=>{
        view(1);
        const expanded=content.querySelector('.hn-bonus');
        expanded.open=true;expanded.scrollIntoView({block:'start'});
      }));
      return card;
    }
    function lesson(node,p){
      node.append(el('p',p.vi,'hn-fact'));
      const sample=el('div',null,'hn-anchor');
      sample.append(el('b','Một câu dễ nhớ'));
      spoken(sample,p.anchor);
      sample.append(el('p',p.meaning));
      node.append(sample);
      if(p.extra)node.append(extraCard(p,false));
      const sources=detail('Nguồn đối chiếu · '+p.sources.length);
      for(const key of p.sources){
        const [name,fact,url]=window.HanoiWorkshopSources[key];
        const cite=link(name+' ↗',url,'hn-cite');cite.target='_blank';cite.rel='noopener noreferrer';
        sources.append(cite,el('p',fact));
      }
      node.append(sources);
    }
    function narrative(p,full=false){
      for(const text of p.paras){
        const row=el('div',null,'hn-para');
        spoken(row,text,'p');content.append(row);
      }
      if(p.extra)content.append(extraCard(p,true,full||Number(pace.value)*15>total));
    }
    function view(mode,focus=false){
      const p=parts[current];
      if(content.childElementCount)window.speechSynthesis?.cancel();
      tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',String(i===mode)));
      content.replaceChildren();
      const actions=el('div',null,'hn-turn');
      if(mode===0){
        lesson(content,p);
        actions.append(button('Đọc và nghe lời dẫn →',()=>view(1,true),'hn-next'));
      }else if(mode===1){
        const full=button('Đọc liền cả 5 phần',()=>{
          if(full.getAttribute('aria-pressed')==='true'){view(1,true);return;}
          full.setAttribute('aria-pressed','true');full.textContent='Chỉ đọc phần '+(current+1);
          content.replaceChildren(full);
          parts.forEach((chapter,i)=>{
            content.append(el('h3',(i+1)+'. '+chapter.title));narrative(chapter,true);
          });
          actions.prepend(button('Về đầu bài',()=>box.scrollIntoView({block:'start'})));
          content.append(actions);
        });
        full.setAttribute('aria-pressed','false');content.append(full);
        narrative(p);
        actions.append(button('Tự nhớ phần '+(current+1)+' →',()=>view(2,true),'hn-next'));
      }else{
        content.append(el('h3',p.question),el('p','Nhớ lại bằng tiếng Việt trước. Sau đó thử kể cho khách bằng một câu tiếng Ý.'));
        const key=detail('Xem lại kiến thức và câu mẫu');lesson(key,p);content.append(key);
        const mark=button('',()=>{
          const done={...record().done,[current]:record().done?.[current]!==true};
          if(patch({done})){update();label();}
        });
        function label(){
          const done=record().done?.[current]===true;
          mark.textContent=done?'✓ Đã học · bỏ dấu':'Đánh dấu đã học';
          mark.setAttribute('aria-pressed',String(done));
        }
        label();actions.append(mark);
        if(current<parts.length-1)actions.append(button('Học phần '+(current+2)+' →',()=>move(current+1),'hn-next'));
        if(trial||current===parts.length-1){
          actions.append(button(trial?'Luyện 3 phút':'Luyện 15 phút',()=>{
            const clock=box.closest('.hn-day').querySelector('.hanoi-clock');
            clock.tabIndex=-1;clock.focus({preventScroll:true});clock.scrollIntoView({block:'start'});
          },'hn-next'));
        }
      }
      content.append(actions);
      if(mode===2){
        const cues=detail('Dàn ý để tự dẫn cả bài');
        parts.forEach((item,i)=>cues.append(el('p',(i+1)+'. '+item.title)));
        content.append(cues);
      }
      calc();
      if(focus){tabs[mode].focus({preventScroll:true});box.scrollIntoView({block:'start'});}
    }
    update();view(0);
    return box;
  };
})();
